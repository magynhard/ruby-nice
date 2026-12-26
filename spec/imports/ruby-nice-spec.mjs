/**
 * Test isolated module import dependencies (mjs)
 */

//
// This import test can not be run on windows or windows subsystem for linux (wsl), but on linux
//

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import 'ruby-nice';

describe('Array', function () {
    it('ensures that Array is available', function () {
        assert.equal(typeof [1, 2, 3].eachWithIndex, 'function');
    });
});
