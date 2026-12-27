/**
 * Test isolated module import dependencies (mjs)
 */

//
// This import test can not be run on windows or windows subsystem for linux (wsl), but on linux
//

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import RubyNice from 'ruby-nice';
import MathDefault from 'ruby-nice/math';

describe('Array', function () {
    it('ensures that Array and rb_* mirrors are available', function () {
        assert.equal(typeof [1, 2, 3].eachWithIndex, 'function');
        assert.deepEqual([1, null, 2].rb_compact(), [1, 2]);
    });
});

describe('Math', function () {
    it('ensures that RubyNice.Math, ruby-nice/math, and globalThis.Math patches are available', function () {
        assert.equal(RubyNice.Math, MathDefault);
        assert.equal(MathDefault.log(8, 2), 3);
        assert.equal(globalThis.Math.rb_log(8, 2), 3);
        assert.equal(typeof globalThis.Math.erf, 'function');
    });
});
