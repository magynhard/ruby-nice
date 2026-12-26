/**
 * Test isolated module import dependencies (mjs)
 */

//
// This import test can not be run on windows or windows subsystem for linux (wsl), but on linux
//

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import RubyNiceDefault, { RubyNice, Dir, Env, File, FileUtils, System } from 'ruby-nice';
import FileDefault from 'ruby-nice/file';

describe('RubyNice', function () {
    it('runs this test in node', function () {
        assert.equal(RubyNice.isRunningInNodeJs(), true);
        assert.equal(RubyNiceDefault.isRunningInNodeJs(), true);
    });
});

describe('Ported classes', function () {
    it('exports Dir, Env, File, FileUtils, and System', function () {
        assert.equal(typeof Dir.glob, 'function');
        assert.equal(typeof Env.get, 'function');
        assert.equal(typeof File.read, 'function');
        assert.equal(typeof FileDefault.read, 'function');
        assert.equal(typeof FileUtils.cpR, 'function');
        assert.equal(typeof System.getUserName, 'function');
    });
});

describe('Array', function () {
    it('ensures that Array is available', function () {
        assert.equal(typeof [1, 2, 3].eachWithIndex, 'function');
    });
});
