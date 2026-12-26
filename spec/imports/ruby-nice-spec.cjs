/**
 * Test isolated common js import dependencies (cjs)
 */

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const Os = require('os');

if (Os.type().toLowerCase().includes('windows') || Os.release().toLowerCase().includes('microsoft') || Os.release().toLowerCase().includes('wsl')) {
    const message = 'This import test and the other import tests can not be run on windows or windows subsystem for linux (wsl), but on linux. Skipping ...';
    throw new Error(message);
}

// Require a ported class BEFORE the entry point to guard against circular dependency regressions
const DirByFile = require('ruby-nice/dir');
const RubyNiceDefault = require('ruby-nice');
const FileByFile = require('ruby-nice/file');
const { RubyNice, Dir, Env, File, FileUtils, System } = require('ruby-nice');

describe('RubyNice', function () {
    it('runs this test in node', function () {
        assert.equal(RubyNice.isRunningInNodeJs(), true);
        assert.equal(RubyNiceDefault.isRunningInNodeJs(), true);
    });

    it('keeps Dir intact when ruby-nice/dir is required before ruby-nice', function () {
        assert.equal(RubyNiceDefault.Dir, DirByFile);
        assert.equal(Dir, DirByFile);
        assert.equal(typeof Dir.glob, 'function');
    });
});

describe('Ported classes', function () {
    it('exports Dir, Env, File, FileUtils, and System', function () {
        assert.equal(typeof Dir.glob, 'function');
        assert.equal(typeof Env.get, 'function');
        assert.equal(typeof File.read, 'function');
        assert.equal(typeof FileByFile.read, 'function');
        assert.equal(typeof FileUtils.cpR, 'function');
        assert.equal(typeof System.getUserName, 'function');
    });
});
