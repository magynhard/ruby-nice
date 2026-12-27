const Fs = require('fs');
const Path = require('path');
const Pathname = require('../src/ruby-nice/pathname.js');
const File = require('../src/ruby-nice/file.js');
const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('Pathname', function () {
    const tmp = useTmpDir();

    describe('constructor and factory', function () {
        it('creates a Pathname via new and Pathname.new', function () {
            const p1 = new Pathname('/a/b/c');
            const p2 = Pathname.new(p1);
            expect(p1).toBeInstanceOf(Pathname);
            expect(p2).toBeInstanceOf(Pathname);
            expect(p1.toS()).toEqual('/a/b/c');
            expect(p2.toPath()).toEqual('/a/b/c');
            expect(p1.isEqual(p2)).toEqual(true);
        });

        it('accepts objects implementing toPath()', function () {
            const p = new Pathname({ toPath: () => '/x/y' });
            expect(p.toS()).toEqual('/x/y');
        });

        it('throws TypeError for non-string / invalid arguments and ArgumentError for null bytes or wrong arity', function () {
            expect(() => new Pathname()).toThrow(/ArgumentError/);
            expect(() => Pathname.new()).toThrow(/ArgumentError/);
            expect(() => new Pathname(123)).toThrow(/TypeError/);
            expect(() => new Pathname(null)).toThrow(/TypeError/);
            expect(() => new Pathname('a\0b')).toThrow(/ArgumentError.*null byte/);
        });

        it('has zero rb_ aliases on class or prototype', function () {
            const static_rb = Object.getOwnPropertyNames(Pathname).filter((n) => n.startsWith('rb_'));
            const proto_rb = Object.getOwnPropertyNames(Pathname.prototype).filter((n) => n.startsWith('rb_'));
            expect(static_rb).toEqual([]);
            expect(proto_rb).toEqual([]);
        });

        it('guards against browser usage via RubyNice.ensureRunningInNodeJs', function () {
            const spy = vi.spyOn(RubyNice, 'isRunningInNodeJs').mockReturnValue(false);
            try {
                expect(() => new Pathname('/a')).toThrow(/node js/i);
                expect(() => Pathname.pwd()).toThrow(/node js/i);
                expect(() => Pathname.getwd()).toThrow(/node js/i);
                expect(() => Pathname.glob('*')).toThrow(/node js/i);
            } finally {
                spy.mockRestore();
            }
        });
    });

    describe('static pwd, getwd, glob, mktmpdir', function () {
        it('returns current working directory for pwd and getwd', function () {
            process.chdir(tmp.path);
            expect(Pathname.pwd().toS()).toEqual(tmp.path);
            expect(Pathname.getwd().toS()).toEqual(tmp.path);
        });

        it('Pathname.glob returns Pathname instances relative to base', function () {
            Fs.writeFileSync(Path.join(tmp.path, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(tmp.path, '.hidden.txt'), 'h');
            Fs.mkdirSync(Path.join(tmp.path, 'sub'));
            Fs.writeFileSync(Path.join(tmp.path, 'sub', 'b.txt'), 'b');

            const matches = Pathname.glob('*.txt', null, tmp.path);
            expect(matches.every((m) => m instanceof Pathname)).toEqual(true);
            expect(matches.map((m) => m.toS())).toEqual(['a.txt']);

            const dot_matches = Pathname.glob('*.txt', File.FNM_DOTMATCH, new Pathname(tmp.path));
            expect(dot_matches.map((m) => m.toS()).sort()).toEqual(['.hidden.txt', 'a.txt']);

            const opt_matches = Pathname.glob(['*.txt', 'sub/*.txt'], { base: tmp.path });
            expect(opt_matches.map((m) => m.toS()).sort()).toEqual(['a.txt', 'sub/b.txt']);

            const nocase_matches = Pathname.glob('*.TXT', File.FNM_CASEFOLD, tmp.path);
            expect(nocase_matches.map((m) => m.toS())).toEqual(['a.txt']);

            expect(() => Pathname.glob()).toThrow(/ArgumentError/);
            expect(() => Pathname.glob('a', null, tmp.path, 'extra')).toThrow(/ArgumentError/);
            expect(() => Pathname.glob('*.txt', 'bad')).toThrow(/TypeError/);
        });

        it('Pathname.mktmpdir creates and optionally auto-removes temp directory', function () {
            const direct = Pathname.mktmpdir('pn-dir-', tmp.path);
            expect(direct).toBeInstanceOf(Pathname);
            expect(direct.isDirectory()).toEqual(true);
            expect(direct.basename().toS().startsWith('pn-dir-')).toEqual(true);
            direct.rmtree();
            expect(direct.isExisting()).toEqual(false);

            let captured = null;
            const res = Pathname.mktmpdir(['pre-', '-suf'], tmp.path, (dir) => {
                captured = dir;
                expect(dir.isDirectory()).toEqual(true);
                expect(dir.basename().toS().startsWith('pre-')).toEqual(true);
                expect(dir.basename().toS().endsWith('-suf')).toEqual(true);
                dir.join('f.txt').write('ok');
                return dir.join('f.txt').read();
            });
            expect(res).toEqual('ok');
            expect(captured.isExisting()).toEqual(false);

            const res2 = Pathname.mktmpdir((dir) => {
                expect(dir.isDirectory()).toEqual(true);
                return 42;
            });
            expect(res2).toEqual(42);

            const res3 = Pathname.mktmpdir('only-pre-', (dir) => {
                expect(dir.isDirectory()).toEqual(true);
                return dir.basename().toS().startsWith('only-pre-');
            });
            expect(res3).toEqual(true);

            expect(() => Pathname.mktmpdir([], tmp.path)).toThrow(/ArgumentError/);
            expect(() => Pathname.mktmpdir(123, tmp.path)).toThrow(/ArgumentError/);
            expect(() => Pathname.mktmpdir('p', tmp.path, 'not-fn')).toThrow(/TypeError/);
            expect(() => Pathname.mktmpdir('p', Path.join(tmp.path, 'no_such_parent'))).toThrow(/ENOENT/);
        });
    });

    describe('pure path operations', function () {
        it('join matches Ruby 4.0 Pathname#join semantics', function () {
            expect(new Pathname('/a/b').join('c', 'd').toS()).toEqual('/a/b/c/d');
            expect(new Pathname('/a/b').join('/c', 'd').toS()).toEqual('/c/d');
            expect(new Pathname('a').join('').toS()).toEqual('a');
            expect(new Pathname('').join('a').toS()).toEqual('a');
            expect(new Pathname('/a/').join(new Pathname('b')).toS()).toEqual('/a/b');
        });

        it('dirname, basename, extname, sub, subExt', function () {
            const p = new Pathname('/a/b/file.tar.gz');
            expect(p.dirname().toS()).toEqual('/a/b');
            expect(p.basename().toS()).toEqual('file.tar.gz');
            expect(p.basename('.gz').toS()).toEqual('file.tar');
            expect(p.extname()).toEqual('.gz');
            expect(new Pathname('.profile').extname()).toEqual('');

            expect(new Pathname('a/b/c.txt').sub(/\.txt$/, '.md').toS()).toEqual('a/b/c.md');
            expect(new Pathname('a/b/c.txt').sub('b', 'X').toS()).toEqual('a/X/c.txt');
            expect(() => new Pathname('a').sub('a')).toThrow(/ArgumentError/);

            expect(new Pathname('a.rb').subExt('.js').toS()).toEqual('a.js');
            expect(new Pathname('a').subExt('.js').toS()).toEqual('a.js');
            expect(new Pathname('.profile').subExt('.js').toS()).toEqual('.profile.js');
            expect(new Pathname('a.tar.gz').subExt('.bz2').toS()).toEqual('a.tar.bz2');
            expect(new Pathname('a.rb').subExt('').toS()).toEqual('a');
            expect(new Pathname('/').subExt('.txt').toS()).toEqual('/.txt');
            expect(() => new Pathname('a').subExt()).toThrow(/ArgumentError/);
            expect(() => new Pathname('a').subExt(1)).toThrow(/TypeError/);
        });

        it('cleanpath, parent, split', function () {
            expect(new Pathname('a/./b/../c//d/').cleanpath().toS()).toEqual('a/c/d');
            expect(new Pathname('/a/b/../../..').cleanpath().toS()).toEqual('/');
            expect(new Pathname('../../a').cleanpath().toS()).toEqual('../../a');
            expect(new Pathname('.').cleanpath().toS()).toEqual('.');
            expect(new Pathname('').cleanpath().toS()).toEqual('.');
            expect(new Pathname('a/b/').cleanpath().toS()).toEqual('a/b');
            expect(new Pathname('C:\\a\\..\\b').cleanpath().toS()).toEqual('C:/b');

            expect(new Pathname('/').parent().toS()).toEqual('/');
            expect(new Pathname('/a').parent().toS()).toEqual('/');
            expect(new Pathname('/a/b').parent().toS()).toEqual('/a');
            expect(new Pathname('a/b').parent().toS()).toEqual('a');
            expect(new Pathname('a').parent().toS()).toEqual('.');
            expect(new Pathname('.').parent().toS()).toEqual('..');
            expect(new Pathname('..').parent().toS()).toEqual('../..');

            const [d, b] = new Pathname('/a/b').split();
            expect(d).toBeInstanceOf(Pathname);
            expect(b).toBeInstanceOf(Pathname);
            expect(d.toS()).toEqual('/a');
            expect(b.toS()).toEqual('b');
        });

        it('cleanpath(true) resolves symlinked parent before ..', function () {
            const real_dir = new Pathname(tmp.path).join('real_sub');
            real_dir.mkdir();
            const link_dir = new Pathname(tmp.path).join('link_sub');
            link_dir.makeSymlink(real_dir);

            expect(link_dir.join('..').cleanpath(true).toS()).toEqual(tmp.path);

            const nested_parent = new Pathname(tmp.path).join('nested');
            const nested_target = nested_parent.join('leaf');
            nested_target.mkpath();
            const nested_link = new Pathname(tmp.path).join('nested_link');
            nested_link.makeSymlink(nested_target);
            expect(nested_link.join('..').cleanpath(true).toS()).toEqual(nested_parent.realpath().toS());
            expect(new Pathname('nonexistent/a/../b').cleanpath(true).toS()).toEqual('nonexistent/b');
            expect(new Pathname('./a/..').cleanpath(true).toS()).toEqual('.');
            expect(new Pathname('/../a/..').cleanpath(true).toS()).toEqual('/');
            expect(new Pathname('../../a').cleanpath(true).toS()).toEqual('../../a');
            expect(new Pathname('').isExisting()).toEqual(false);
            const empty_asc = [];
            new Pathname('').ascend((p) => { empty_asc.push(p.toS()); });
            expect(empty_asc).toEqual(['']);
        });

        it('relativePathFrom handles relative and absolute paths and rejects mismatches', function () {
            expect(new Pathname('/a/b/c').relativePathFrom(new Pathname('/a')).toS()).toEqual('b/c');
            expect(new Pathname('/a').relativePathFrom('/a/b/c').toS()).toEqual('../..');
            expect(new Pathname('a/b').relativePathFrom('a/c').toS()).toEqual('../b');
            expect(new Pathname('/a').relativePathFrom('/a').toS()).toEqual('.');
            expect(() => new Pathname('/a').relativePathFrom('b')).toThrow(/ArgumentError/);
            expect(() => new Pathname('a').relativePathFrom('..')).toThrow(/ArgumentError/);
            expect(() => new Pathname('/a').relativePathFrom()).toThrow(/ArgumentError/);
        });

        it('ascend, descend, eachFilename iterate and support early break via false', function () {
            const asc = [];
            expect(new Pathname('/a/b/c').ascend((p) => { asc.push(p.toS()); })).toBeNull();
            expect(asc).toEqual(['/a/b/c', '/a/b', '/a', '/']);

            const asc_rel = [];
            new Pathname('a/b/c').ascend((p) => { asc_rel.push(p.toS()); });
            expect(asc_rel).toEqual(['a/b/c', 'a/b', 'a']);

            const asc_break = [];
            new Pathname('/a/b/c').ascend((p) => {
                asc_break.push(p.toS());
                if (p.toS() === '/a/b') return false;
            });
            expect(asc_break).toEqual(['/a/b/c', '/a/b']);

            const desc = [];
            expect(new Pathname('/a/b/c').descend((p) => { desc.push(p.toS()); })).toBeNull();
            expect(desc).toEqual(['/', '/a', '/a/b', '/a/b/c']);

            const desc_break = [];
            new Pathname('a/b/c').descend((p) => {
                desc_break.push(p.toS());
                if (p.toS() === 'a/b') return false;
            });
            expect(desc_break).toEqual(['a', 'a/b']);

            const fns = [];
            expect(new Pathname('/a/./b/../c/').eachFilename((n) => { fns.push(n); })).toBeNull();
            expect(fns).toEqual(['a', '.', 'b', '..', 'c']);

            const fns_break = [];
            new Pathname('/a/b/c').eachFilename((n) => {
                fns_break.push(n);
                return false;
            });
            expect(fns_break).toEqual(['a']);

            expect(() => new Pathname('/a').ascend(123)).toThrow(/TypeError/);
            expect(() => new Pathname('/a').descend(123)).toThrow(/TypeError/);
            expect(() => new Pathname('/a').eachFilename(123)).toThrow(/TypeError/);
        });

        it('isAbsolute, isRelative, isRoot, isEqual, isFnmatch, fnmatch', function () {
            expect(new Pathname('/a/b').isAbsolute()).toEqual(true);
            expect(new Pathname('C:/a/b').isAbsolute()).toEqual(true);
            expect(new Pathname('a/b').isAbsolute()).toEqual(false);
            expect(new Pathname('a/b').isRelative()).toEqual(true);
            expect(new Pathname('/a/b').isRelative()).toEqual(false);

            expect(new Pathname('/').isRoot()).toEqual(true);
            expect(new Pathname('//').isRoot()).toEqual(true);
            expect(new Pathname('C:/').isRoot()).toEqual(true);
            expect(new Pathname('/a').isRoot()).toEqual(false);
            expect(new Pathname('/..').isRoot()).toEqual(false);
            expect(new Pathname('.').isRoot()).toEqual(false);

            expect(new Pathname('/a/b').isEqual(new Pathname('/a/b'))).toEqual(true);
            expect(new Pathname('/a/b/').isEqual(new Pathname('/a/b'))).toEqual(false);
            expect(new Pathname('/a/b').isEqual('/a/b')).toEqual(false);

            expect(new Pathname('notes.txt').isFnmatch('*.txt')).toEqual(true);
            expect(new Pathname('NOTES.TXT').fnmatch('*.txt', File.FNM_CASEFOLD)).toEqual(true);
            expect(new Pathname('notes.txt').fnmatch('*.md')).toEqual(false);
        });
    });

    describe('filesystem, I/O, traversal, and stat methods', function () {
        it('expandPath, realpath, realdirpath', function () {
            const root = new Pathname(tmp.path);
            const target = root.join('target.txt');
            target.write('hi');
            const link = root.join('link.txt');
            link.makeSymlink(target);

            expect(new Pathname('foo/bar').expandPath(root).toS()).toEqual(`${tmp.path}/foo/bar`);
            expect(link.realpath().toS()).toEqual(target.toS());
            expect(root.join('future.txt').realdirpath().toS()).toEqual(`${tmp.path}/future.txt`);
            expect(new Pathname('future.txt').realdirpath(root).toS()).toEqual(`${tmp.path}/future.txt`);
        });

        it('read, binread, write, binwrite, readlines, eachLine, getSize, getSizeOrNull, isEmpty, isZero', function () {
            const root = new Pathname(tmp.path);
            const f = root.join('data.txt');
            expect(f.isExisting()).toEqual(false);
            expect(f.isEmpty()).toEqual(false);
            expect(f.isZero()).toEqual(false);
            expect(f.getSizeOrNull()).toBeNull();

            expect(f.write('hello\nworld\n')).toEqual(12);
            expect(f.isExisting()).toEqual(true);
            expect(f.isFile()).toEqual(true);
            expect(f.isDirectory()).toEqual(false);
            expect(f.isEmpty()).toEqual(false);
            expect(f.isZero()).toEqual(false);
            expect(f.getSize()).toEqual(12);
            expect(f.getSizeOrNull()).toEqual(12);
            expect(f.read()).toEqual('hello\nworld\n');
            expect(f.read(5, 6)).toEqual('world');
            expect(f.readlines()).toEqual(['hello\n', 'world\n']);
            expect(f.readlines({ chomp: true })).toEqual(['hello', 'world']);
            expect(f.readlines('\n', { chomp: true })).toEqual(['hello', 'world']);

            const lines = [];
            expect(f.eachLine({ chomp: true }, (l) => {
                lines.push(l);
                return false;
            })).toBeNull();
            expect(lines).toEqual(['hello']);

            const lines2 = [];
            f.eachLine((l) => { lines2.push(l); });
            expect(lines2).toEqual(['hello\n', 'world\n']);

            const lines3 = [];
            f.eachLine('\n', { chomp: true }, (l) => { lines3.push(l); });
            expect(lines3).toEqual(['hello', 'world']);

            const bin = root.join('data.bin');
            expect(bin.binwrite(Buffer.from([1, 2, 3, 4]))).toEqual(4);
            expect(bin.binread(2, 1)).toEqual(Buffer.from([2, 3]));
            expect(bin.write('XY', 1)).toEqual(2);
            expect(bin.read()).toEqual('\x01XY\x04');
            expect(root.join('enc.txt').write('ok', { encoding: 'utf8' })).toEqual(2);

            const empty_f = root.join('empty.txt');
            empty_f.write('');
            expect(empty_f.isEmpty()).toEqual(true);
            expect(empty_f.isZero()).toEqual(true);
            expect(empty_f.getSizeOrNull()).toBeNull();
        });

        it('stat, lstat, ftype, timestamps, chmod, chown, utime, lutime, truncate, rename, unlink, delete', function () {
            const root = new Pathname(tmp.path);
            const f = root.join('meta.txt');
            f.write('abcdef');

            expect(f.stat().isFile()).toEqual(true);
            expect(f.lstat().isFile()).toEqual(true);
            expect(f.ftype()).toEqual('file');
            expect(f.atime()).toBeInstanceOf(Date);
            expect(f.mtime()).toBeInstanceOf(Date);
            expect(f.ctime()).toBeInstanceOf(Date);
            expect(f.birthtime()).toBeInstanceOf(Date);

            expect(f.chmod(0o644)).toEqual(1);
            expect(f.chown(null, null)).toEqual(1);
            const t1 = new Date(1700000000000);
            expect(f.utime(t1, t1)).toEqual(1);
            expect(Math.floor(f.mtime().getTime() / 1000)).toEqual(1700000000);

            expect(f.truncate(3)).toEqual(0);
            expect(f.read()).toEqual('abc');

            const link = root.join('meta.link');
            expect(link.makeSymlink(f)).toEqual(0);
            expect(link.isSymlink()).toEqual(true);
            expect(link.readlink().toS()).toEqual(f.toS());
            expect(link.lutime(t1, t1)).toEqual(1);

            const hlink = root.join('meta.hard');
            expect(hlink.makeLink(f)).toEqual(0);
            expect(hlink.read()).toEqual('abc');

            const renamed = root.join('renamed.txt');
            expect(hlink.rename(renamed)).toEqual(0);
            expect(renamed.isExisting()).toEqual(true);
            expect(hlink.isExisting()).toEqual(false);

            expect(renamed.unlink()).toEqual(1);
            expect(renamed.isExisting()).toEqual(false);
            expect(link.delete()).toEqual(1);
            expect(link.isSymlink()).toEqual(false);
        });

        it('mkdir, mkpath, rmdir, rmtree, unlink on dir, children, entries, eachChild, eachEntry, glob, find', function () {
            const root = new Pathname(tmp.path);
            const sub = root.join('sub');
            expect(sub.mkdir()).toEqual(0);
            expect(sub.isDirectory()).toEqual(true);
            expect(sub.isEmpty()).toEqual(true);
            expect(sub.rmdir()).toEqual(0);
            expect(sub.isExisting()).toEqual(false);

            const empty_dir = root.join('empty_d');
            empty_dir.mkdir();
            expect(empty_dir.unlink()).toEqual(0);
            expect(empty_dir.isExisting()).toEqual(false);
            expect(() => root.join('no_such_file.txt').unlink()).toThrow(/ENOENT/);

            const deep = root.join('a/b/c');
            expect(deep.mkpath()).toBe(deep);
            expect(deep.isDirectory()).toEqual(true);
            root.join('a/one.txt').write('1');
            deep.join('two.txt').write('2');

            const kids = root.join('a').children().map((p) => p.toS()).sort();
            expect(kids).toEqual([`${tmp.path}/a/b`, `${tmp.path}/a/one.txt`]);

            const kids_rel = root.join('a').children(false).map((p) => p.toS()).sort();
            expect(kids_rel).toEqual(['b', 'one.txt']);

            const ents = root.join('a').entries().map((p) => p.toS()).sort();
            expect(ents).toEqual(['.', '..', 'b', 'one.txt']);

            const ec = [];
            expect(root.join('a').eachChild(false, (c) => {
                ec.push(c.toS());
                return false;
            })).toBeNull();
            expect(ec.length).toEqual(1);

            const ec_default = [];
            root.join('a').eachChild((c) => { ec_default.push(c.toS()); });
            expect(ec_default.sort()).toEqual([`${tmp.path}/a/b`, `${tmp.path}/a/one.txt`]);

            const ee = [];
            expect(root.join('a').eachEntry((e) => {
                ee.push(e.toS());
                if (ee.length === 2) return false;
            })).toBeNull();
            expect(ee.length).toEqual(2);

            const g = root.join('a').glob('**/*.txt').map((p) => p.toS()).sort();
            expect(g).toEqual([`${tmp.path}/a/b/c/two.txt`, `${tmp.path}/a/one.txt`]);

            const found = [];
            expect(root.join('a').find((p) => { found.push(p.toS()); })).toBeNull();
            expect(found.sort()).toEqual([
                `${tmp.path}/a`,
                `${tmp.path}/a/b`,
                `${tmp.path}/a/b/c`,
                `${tmp.path}/a/b/c/two.txt`,
                `${tmp.path}/a/one.txt`,
            ]);

            const found_break = [];
            root.join('a').find((p) => {
                found_break.push(p.toS());
                return false;
            });
            expect(found_break).toEqual([`${tmp.path}/a`]);

            const found_child_break = [];
            root.join('a').find((p) => {
                found_child_break.push(p.toS());
                if (p.basename().toS() !== 'a') return false;
            });
            expect(found_child_break.length).toEqual(2);

            const missing_found = [];
            root.join('missing_find_target').find((p) => { missing_found.push(p.toS()); });
            expect(missing_found).toEqual([`${tmp.path}/missing_find_target`]);

            // relative '.' behavior
            process.chdir(root.join('a').toS());
            const dot = new Pathname('.');
            expect(dot.children().map((p) => p.toS()).sort()).toEqual(['b', 'one.txt']);
            expect(dot.glob('*.txt').map((p) => p.toS())).toEqual(['one.txt']);
            const dot_found = [];
            dot.find((p) => { dot_found.push(p.toS()); });
            expect(dot_found.sort()).toEqual(['.', 'b', 'b/c', 'b/c/two.txt', 'one.txt']);
            process.chdir(tmp.path);

            expect(root.join('a').rmtree()).toEqual(root.join('a'));
            expect(root.join('a').isExisting()).toEqual(false);

            expect(() => root.eachChild('bad')).toThrow(/TypeError/);
            expect(() => root.eachEntry('bad')).toThrow(/TypeError/);
            expect(() => root.find('bad')).toThrow(/TypeError/);
        });

        it('isMountpoint and Stats-backed POSIX predicates', function () {
            const root = new Pathname(tmp.path);
            const f = root.join('perm.txt');
            f.write('x');
            f.chmod(0o644);

            expect(new Pathname('/').isMountpoint()).toEqual(true);
            expect(root.isMountpoint()).toEqual(false);
            expect(root.join('missing').isMountpoint()).toEqual(false);

            expect(f.isReadable()).toEqual(true);
            expect(f.isReadableReal()).toEqual(true);
            expect(f.isWritable()).toEqual(true);
            expect(f.isWritableReal()).toEqual(true);
            expect(f.isExecutable()).toEqual(false);
            expect(f.isExecutableReal()).toEqual(false);

            expect(f.isBlockdev()).toEqual(false);
            expect(f.isChardev()).toEqual(false);
            expect(f.isPipe()).toEqual(false);
            expect(f.isSocket()).toEqual(false);
            expect(f.isOwned()).toEqual(true);
            expect(f.isGrpowned()).toEqual(true);
            expect(f.isSetuid()).toEqual(false);
            expect(f.isSetgid()).toEqual(false);
            expect(f.isSticky()).toEqual(false);
            expect(f.isWorldReadable()).toEqual(4);
            expect(f.isWorldWritable()).toBeNull();

            f.chmod(0o600);
            expect(f.isWorldReadable()).toBeNull();

            const missing = root.join('does_not_exist');
            expect(missing.isBlockdev()).toEqual(false);
            expect(missing.isChardev()).toEqual(false);
            expect(missing.isPipe()).toEqual(false);
            expect(missing.isSocket()).toEqual(false);
            expect(missing.isOwned()).toEqual(false);
            expect(missing.isGrpowned()).toEqual(false);
            expect(missing.isSetuid()).toEqual(false);
            expect(missing.isSetgid()).toEqual(false);
            expect(missing.isSticky()).toEqual(false);
            expect(missing.isWorldReadable()).toBeNull();
            expect(missing.isWorldWritable()).toBeNull();
        });
    });
});
