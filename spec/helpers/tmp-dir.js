const Fs = require('fs');
const Os = require('os');
const Path = require('path');

/**
 * Registers beforeEach/afterEach hooks that give each test its own empty temp directory
 * (ctx.path, real path, forward slashes) and restore process.cwd() afterwards.
 */
function useTmpDir() {
    const ctx = { path: null };
    let original_cwd = null;
    beforeEach(() => {
        original_cwd = process.cwd();
        ctx.path = Fs.realpathSync(Fs.mkdtempSync(Path.join(Os.tmpdir(), 'ruby-nice-'))).replace(/\\/g, '/');
    });
    afterEach(() => {
        process.chdir(original_cwd);
        Fs.rmSync(ctx.path, { recursive: true, force: true });
    });
    return ctx;
}

module.exports = { useTmpDir };
