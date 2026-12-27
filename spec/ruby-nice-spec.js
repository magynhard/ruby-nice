const Fs = require('node:fs');
const Os = require('node:os');
const Path = require('node:path');
const Vm = require('node:vm');
const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const package_json = require('../package.json');

//----------------------------------------------------------------------------------------------------

describe('RubyNice', function () {
    beforeEach(function () {
    });
    it('can return a version', function () {
        expect(RubyNice.getVersion()).toContain('.');
    });
    it('matches package.json version', function () {
        expect(RubyNice.getVersion()).toEqual(package_json.version);
    });
    it('detects Node.js runtime', function () {
        expect(RubyNice.isRunningInNodeJs()).toEqual(true);
        expect(RubyNice.isRunningInBrowser()).toEqual(false);
    });
    it('loads ported classes before entry point without circular dependency issues', function () {
        const cases = [
            { path: '../src/ruby-nice/dir.js', key: 'Dir', method: 'glob' },
            { path: '../src/ruby-nice/env.js', key: 'Env', method: 'get' },
            { path: '../src/ruby-nice/math.js', key: 'Math', method: 'erf' },
            { path: '../src/ruby-nice/system.js', key: 'System', method: 'getUserName' },
        ];
        const entry_path = require.resolve('../src/ruby-nice/ruby-nice.js');
        for (const test_case of cases) {
            const mod_path = require.resolve(test_case.path);
            delete require.cache[mod_path];
            delete require.cache[entry_path];
            const ported = require(mod_path);
            const entry = require(entry_path);
            expect(entry[test_case.key]).toBe(ported);
            expect(typeof entry[test_case.key][test_case.method]).toEqual('function');
        }
    });

    describe('toRubyMethodName()', function () {
        it('maps standard, predicate (?), and bang (!) Ruby names', function () {
            expect(RubyNice.toRubyMethodName('each_with_index')).toEqual('rb_each_with_index');
            expect(RubyNice.toRubyMethodName('log10')).toEqual('rb_log10');
            expect(RubyNice.toRubyMethodName('empty?')).toEqual('rb_empty__q');
            expect(RubyNice.toRubyMethodName('compact!')).toEqual('rb_compact__b');
        });
        it('throws ArgumentError for empty or non-string ruby_name', function () {
            const invalid = ['', null, undefined, 123, false, {}];
            for (const value of invalid) {
                expect(() => RubyNice.toRubyMethodName(value)).toThrow(
                    new Error('ArgumentError (ruby_name must be a non-empty string)')
                );
            }
        });
    });

    describe('definePatchMethod()', function () {
        it('registers direct and rb_* methods with exact function identity and non-enumerable descriptor', function () {
            const target = {};
            const impl = function sampleFn() { return 42; };
            const ret = RubyNice.definePatchMethod(target, 'sampleFn', ['sample_fn', 'empty?', 'compact!'], impl);
            expect(ret).toBe(impl);

            for (const prop of ['sampleFn', 'rb_sample_fn', 'rb_empty__q', 'rb_compact__b']) {
                const desc = Object.getOwnPropertyDescriptor(target, prop);
                expect(desc).toBeDefined();
                expect(desc.value).toBe(impl);
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
                expect(desc.enumerable).toBe(false);
            }
        });

        it('never overwrites a pre-existing own property on target while still registering rb_*', function () {
            const existing = function existingFn() { return 'native'; };
            const target = { sampleFn: existing };
            const impl = function newFn() { return 'ruby'; };

            RubyNice.definePatchMethod(target, 'sampleFn', 'sample_fn', impl);

            expect(target.sampleFn).toBe(existing);
            expect(target.sampleFn()).toEqual('native');
            expect(target.rb_sample_fn).toBe(impl);
            expect(target.rb_sample_fn()).toEqual('ruby');
        });

        it('uses own-property check so child prototypes can override inherited properties', function () {
            const parent_fn = function parentFn() { return 'parent'; };
            const parent = { compact: parent_fn };
            const child = Object.create(parent);
            const child_fn = function childFn() { return 'child'; };

            RubyNice.definePatchMethod(child, 'compact', 'compact', child_fn);

            expect(Object.hasOwn(child, 'compact')).toBe(true);
            expect(child.compact).toBe(child_fn);
            expect(child.rb_compact).toBe(child_fn);
            expect(parent.compact).toBe(parent_fn);
        });

        it('supports js_name = null (rb_* only) and ruby_names = null (direct only)', function () {
            const target = {};
            const rb_only_fn = function () { return 'rb'; };
            const js_only_fn = function () { return 'js'; };

            RubyNice.definePatchMethod(target, null, 'last', rb_only_fn);
            RubyNice.definePatchMethod(target, 'getFirst', null, js_only_fn);

            expect(Object.getOwnPropertyNames(target).sort()).toEqual(['getFirst', 'rb_last']);
            expect(target.rb_last).toBe(rb_only_fn);
            expect(target.getFirst).toBe(js_only_fn);
        });

        it('throws ArgumentError for falsy invalid ruby_names and TypeError for invalid target or fn', function () {
            const target = {};
            const fn = function () {};

            for (const bad_ruby of ['', false, 0, ['']]) {
                expect(() => RubyNice.definePatchMethod(target, 'ok', bad_ruby, fn)).toThrow(
                    new Error('ArgumentError (ruby_name must be a non-empty string)')
                );
            }
            for (const bad_target of [null, undefined, 'str', 123, true]) {
                expect(() => RubyNice.definePatchMethod(bad_target, 'ok', 'ok', fn)).toThrow(
                    new Error('TypeError (target must be an object)')
                );
            }
            for (const bad_fn of [null, undefined, 'fn', 123, {}]) {
                expect(() => RubyNice.definePatchMethod(target, 'ok', 'ok', bad_fn)).toThrow(
                    new Error('TypeError (fn must be a function)')
                );
            }
        });
    });

    describe('World 2 static classes and globalThis.File', function () {
        it('World 2 classes expose zero rb_ methods and globalThis.File is untouched', function () {
            const native_file = globalThis.File;
            const entry = require('../src/ruby-nice/ruby-nice.js');
            expect(globalThis.File).toBe(native_file);
            expect(globalThis.File).not.toBe(entry.File);

            const world2_classes = [entry.Dir, entry.Env, entry.File, entry.FileUtils, entry.Math, entry.System];
            for (const klass of world2_classes) {
                const rb_keys = Object.getOwnPropertyNames(klass).filter((k) => k.startsWith('rb_'));
                expect(rb_keys).toEqual([]);
            }
        });
    });

    describe('Browser entry point (ruby-nice.browser.js)', function () {
        it('exports RubyNice, Math, and World 1 patches without Node-only classes', function () {
            const browser_entry_path = require.resolve('../src/ruby-nice/ruby-nice.browser.js');
            const class_path = require.resolve('../src/ruby-nice/ruby-nice-class.js');
            const math_path = require.resolve('../src/ruby-nice/math.js');
            delete require.cache[browser_entry_path];
            delete require.cache[class_path];
            delete require.cache[math_path];

            const browser_entry = require(browser_entry_path);
            expect(browser_entry.RubyNice).toBe(browser_entry);
            expect(typeof browser_entry.getVersion).toEqual('function');
            expect(typeof browser_entry.Math.erf).toEqual('function');
            expect(browser_entry.Math.log(8, 2)).toEqual(3);
            expect(browser_entry.Dir).toBeUndefined();
            expect(browser_entry.Env).toBeUndefined();
            expect(browser_entry.File).toBeUndefined();
            expect(browser_entry.FileUtils).toBeUndefined();
            expect(browser_entry.System).toBeUndefined();
            expect([1, null, 2].rb_compact()).toEqual([1, 2]);
            expect({ a: 1, b: 2 }.mapObject((k, v) => `${k}:${v}`)).toEqual(['a:1', 'b:2']);
            expect('hello'.rb_include__q('ell')).toEqual(true);
            expect((4).isEven()).toEqual(true);
            expect(globalThis.Math.rb_log(8, 2)).toEqual(3);
        });

        it('bundles cleanly via Vite under browser condition and executes without require/process', async function () {
            const { build } = await import('vite');
            const tmp_dir = Fs.realpathSync(Fs.mkdtempSync(Path.join(Os.tmpdir(), 'ruby-nice-vite-')));
            try {
                Fs.mkdirSync(Path.join(tmp_dir, 'node_modules'), { recursive: true });
                Fs.symlinkSync(Path.resolve(__dirname, '..'), Path.join(tmp_dir, 'node_modules', 'ruby-nice'));
                const entry_file = Path.join(tmp_dir, 'entry.js');
                Fs.writeFileSync(entry_file, [
                    "import RubyNice, { Math as RMath } from 'ruby-nice';",
                    'export function verify() {',
                    '  return {',
                    '    version: RubyNice.getVersion(),',
                    '    gamma5: RMath.gamma(5),',
                    '    rev: [1, 2, 3].rb_reverse(),',
                    "    split: ' a  b '.rb_split(),",
                    '    divmod: (10).divmod(3),',
                    '  };',
                    '}',
                ].join('\n'));
                const out_dir = Path.join(tmp_dir, 'dist');
                await build({
                    root: tmp_dir,
                    logLevel: 'silent',
                    resolve: { conditions: ['browser'] },
                    build: {
                        outDir: out_dir,
                        emptyOutDir: true,
                        minify: false,
                        lib: {
                            entry: entry_file,
                            formats: ['iife'],
                            name: 'ViteProbe',
                            fileName: () => 'bundle.js',
                        },
                    },
                });
                const bundled = Fs.readFileSync(Path.join(out_dir, 'bundle.js'), 'utf8');
                const sandbox = { console, Intl };
                sandbox.globalThis = sandbox;
                sandbox.window = sandbox;
                sandbox.self = sandbox;
                const ctx = Vm.createContext(sandbox);
                Vm.runInContext(bundled, ctx);
                const result = Vm.runInContext('ViteProbe.verify()', ctx);
                expect(result.version).toEqual(package_json.version);
                expect(result.gamma5).toBeCloseTo(24, 12);
                expect([...result.rev]).toEqual([3, 2, 1]);
                expect([...result.split]).toEqual(['a', 'b']);
                expect([...result.divmod]).toEqual([3, 1]);
            } finally {
                Fs.rmSync(tmp_dir, { recursive: true, force: true });
            }
        });
    });
});

//----------------------------------------------------------------------------------------------------