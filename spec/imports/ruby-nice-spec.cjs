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
const MathByFile = require('ruby-nice/math');
const RubyNiceDefault = require('ruby-nice');
const FileByFile = require('ruby-nice/file');
const { RubyNice, Dir, Env, File, FileUtils, Math: RMath, System } = require('ruby-nice');

describe('RubyNice', function () {
    it('runs this test in node', function () {
        assert.equal(RubyNice.isRunningInNodeJs(), true);
        assert.equal(RubyNiceDefault.isRunningInNodeJs(), true);
    });

    it('keeps Dir and Math intact when required before ruby-nice', function () {
        assert.equal(RubyNiceDefault.Dir, DirByFile);
        assert.equal(Dir, DirByFile);
        assert.equal(typeof Dir.glob, 'function');
        assert.equal(RubyNiceDefault.Math, MathByFile);
        assert.equal(RMath, MathByFile);
    });
});

describe('Ported classes', function () {
    it('exports Dir, Env, File, FileUtils, Math, and System', function () {
        assert.equal(typeof Dir.glob, 'function');
        assert.equal(typeof Env.get, 'function');
        assert.equal(typeof File.read, 'function');
        assert.equal(typeof FileByFile.read, 'function');
        assert.equal(typeof FileUtils.cpR, 'function');
        assert.equal(typeof RMath.erf, 'function');
        assert.equal(RMath.log(8, 2), 3);
        assert.equal(globalThis.Math.rb_log(8, 2), 3);
        assert.equal(typeof globalThis.Math.erf, 'function');
        assert.equal(typeof System.getUserName, 'function');
    });

    it('resolves all explicit package.json subpath exports', function () {
        assert.equal(typeof require('ruby-nice/ruby-nice-class').getVersion, 'function');
        assert.equal(typeof require('ruby-nice/env').fetch, 'function');
        assert.equal(typeof require('ruby-nice/file-utils').pwd, 'function');
        assert.equal(typeof require('ruby-nice/system').getUserName, 'function');
        assert.equal(require('ruby-nice/object'), 'Object');
        assert.equal(require('ruby-nice/array'), 'Array');
        assert.equal(require('ruby-nice/string'), 'String');
        assert.equal(require('ruby-nice/number'), 'Number');
    });
});
