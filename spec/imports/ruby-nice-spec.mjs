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
import DatePatch from 'ruby-nice/date';
import SetPatch from 'ruby-nice/set';
import RegexpDefault from 'ruby-nice/regexp';
import RangeDefault from 'ruby-nice/range';
import CSVDefault from 'ruby-nice/csv';
import BrowserBundle, {
    Math as BrowserMath,
    Regexp as BrowserRegexp,
    SecureRandom as BrowserSecureRandom,
    Shellwords as BrowserShellwords,
    Base64 as BrowserBase64,
    Range as BrowserRange,
    CSV as BrowserCSV,
    CGI as BrowserCGI,
    URI as BrowserURI,
    IPAddr as BrowserIPAddr,
    StringIO as BrowserStringIO,
    Benchmark as BrowserBenchmark,
    Logger as BrowserLogger,
    StringScanner as BrowserStringScanner,
} from '../../dist/ruby-nice.bundle.mjs';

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

describe('Date, Set, Regexp, Range, CSV subpaths and browser ESM bundle', function () {
    it('resolves subpath ESM imports', function () {
        assert.equal(DatePatch, 'Date');
        assert.equal(SetPatch, 'Set');
        assert.equal(RubyNice.Regexp, RegexpDefault);
        assert.equal(RubyNice.Range, RangeDefault);
        assert.equal(RubyNice.CSV, CSVDefault);
        assert.equal(new Date(0).utc().isThursday(), true);
        assert.equal(new Set([1, 2]).isSuperset(new Set([1])), true);
        assert.equal(/(?<a>\d+)/.isMatch('123'), true);
    });

    it('exports browser-safe classes from dist/ruby-nice.bundle.mjs and excludes Node-only classes', function () {
        assert.equal(typeof BrowserBundle.getVersion, 'function');
        assert.equal(BrowserMath.log(8, 2), 3);
        assert.equal(BrowserRegexp.escape('a.b'), 'a\\.b');
        assert.equal(BrowserSecureRandom.uuid().length, 36);
        assert.equal(BrowserShellwords.escape('a b'), 'a\\ b');
        assert.equal(BrowserBase64.strictEncode64('hi'), 'aGk=');
        assert.deepEqual(BrowserRange.new(1, 3).toA(), [1, 2, 3]);
        assert.deepEqual(BrowserCSV.parse('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
        assert.equal(BrowserCGI.escapeHTML('<b>'), '&lt;b&gt;');
        assert.equal(BrowserURI.join('https://example.com/a', 'b').toS(), 'https://example.com/b');
        assert.equal(BrowserIPAddr.new('10.0.0.0/8').isInclude('10.2.3.4'), true);
        assert.equal(BrowserStringIO.new('hi').read(), 'hi');
        assert.equal(typeof BrowserBenchmark.realtime(() => 1), 'number');
        assert.equal(BrowserLogger.new(null).getLevel(), 0);
        assert.equal(BrowserStringScanner.new('abc').scan(/\w+/), 'abc');
        assert.equal(BrowserBundle.Digest, undefined);
        assert.equal(BrowserBundle.Zlib, undefined);
        assert.equal(BrowserBundle.Pathname, undefined);
        assert.equal(BrowserBundle.Tempfile, undefined);
        assert.equal(BrowserBundle.Process, undefined);
        assert.equal(BrowserBundle.File, undefined);
    });
});
