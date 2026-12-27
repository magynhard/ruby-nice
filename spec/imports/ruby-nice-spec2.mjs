/**
 * Test isolated module import dependencies (mjs)
 */

//
// This import test can not be run on windows or windows subsystem for linux (wsl), but on linux
//

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import RubyNiceDefault, { RubyNice, Dir, Env, File, FileUtils, Math as RMath, System } from 'ruby-nice';
import FileDefault from 'ruby-nice/file';
import MathDefault from 'ruby-nice/math';

describe('RubyNice', function () {
    it('runs this test in node', function () {
        assert.equal(RubyNice.isRunningInNodeJs(), true);
        assert.equal(RubyNiceDefault.isRunningInNodeJs(), true);
    });
});

describe('Ported classes', function () {
    it('exports Dir, Env, File, FileUtils, Math, and System', function () {
        assert.equal(typeof Dir.glob, 'function');
        assert.equal(typeof Env.get, 'function');
        assert.equal(typeof File.read, 'function');
        assert.equal(typeof FileDefault.read, 'function');
        assert.equal(typeof FileUtils.cpR, 'function');
        assert.equal(RMath, MathDefault);
        assert.equal(RubyNice.Math, MathDefault);
        assert.equal(typeof RMath.erf, 'function');
        assert.equal(RMath.log(8, 2), 3);
        assert.equal(globalThis.Math.rb_log(8, 2), 3);
        assert.equal(typeof globalThis.Math.erf, 'function');
        assert.equal(typeof System.getUserName, 'function');
    });
});

describe('Array', function () {
    it('ensures that Array is available', function () {
        assert.equal(typeof [1, 2, 3].eachWithIndex, 'function');
        assert.deepEqual([1, 2, 1].rb_uniq(), [1, 2]);
    });
});
