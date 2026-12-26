const Fs = require('fs');
const Path = require('path');
const Dir = require('../src/ruby-nice/dir.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('Dir', function () {
    const tmp = useTmpDir();

    describe('delete()', function () {
        it('deletes an empty directory and returns 0', function () {
            const empty_dir = Path.join(tmp.path, 'empty');
            Fs.mkdirSync(empty_dir);
            expect(Dir.delete(empty_dir)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('throws ENOTEMPTY when deleting a non-empty directory without recursive option', function () {
            const non_empty = Path.join(tmp.path, 'non_empty');
            Fs.mkdirSync(non_empty);
            Fs.writeFileSync(Path.join(non_empty, 'file.txt'), 'content');
            let caught = null;
            try {
                Dir.delete(non_empty);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTEMPTY');
            expect(Fs.existsSync(non_empty)).toEqual(true);
        });

        it('deletes a non-empty directory when opts.recursive is true', function () {
            const non_empty = Path.join(tmp.path, 'non_empty_recursive');
            Fs.mkdirSync(Path.join(non_empty, 'nested'), { recursive: true });
            Fs.writeFileSync(Path.join(non_empty, 'nested', 'file.txt'), 'content');
            expect(Dir.delete(non_empty, { recursive: true })).toEqual(0);
            expect(Fs.existsSync(non_empty)).toEqual(false);
        });
    });
});
