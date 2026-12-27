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
const RangeByFile = require('ruby-nice/range');
const RubyNiceDefault = require('ruby-nice');
const FileByFile = require('ruby-nice/file');
const {
    RubyNice,
    Dir,
    Env,
    File,
    FileUtils,
    Math: RMath,
    System,
    SecureRandom,
    Regexp: RRegexp,
    Shellwords,
    Base64,
    Digest,
    Range: RRange,
    Pathname,
    CSV,
    Tempfile,
    Process: RProcess,
    CGI,
    URI,
    IPAddr,
    Zlib,
    StringIO,
    Benchmark,
    Logger,
    StringScanner,
} = require('ruby-nice');

describe('RubyNice', function () {
    it('runs this test in node', function () {
        assert.equal(RubyNice.isRunningInNodeJs(), true);
        assert.equal(RubyNiceDefault.isRunningInNodeJs(), true);
    });

    it('keeps Dir, Math, and Range intact when required before ruby-nice', function () {
        assert.equal(RubyNiceDefault.Dir, DirByFile);
        assert.equal(Dir, DirByFile);
        assert.equal(typeof Dir.glob, 'function');
        assert.equal(RubyNiceDefault.Math, MathByFile);
        assert.equal(RMath, MathByFile);
        assert.equal(RubyNiceDefault.Range, RangeByFile);
        assert.equal(RRange, RangeByFile);
    });
});

describe('Ported classes', function () {
    it('exports all World 2 classes and World 1 patches', function () {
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
        assert.equal(SecureRandom.uuid().length, 36);
        assert.equal(RRegexp.escape('a.b'), 'a\\.b');
        assert.equal(globalThis.RegExp.rb_escape('a.b'), 'a\\.b');
        assert.equal(Shellwords.escape('a b'), 'a\\ b');
        assert.equal(Base64.strictEncode64('hi'), 'aGk=');
        assert.equal(Digest.sha256('abc').length, 64);
        assert.deepEqual(RRange.new(1, 3).toA(), [1, 2, 3]);
        assert.equal(Pathname.new('a/b').dirname().toS(), 'a');
        assert.deepEqual(CSV.parse('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
        assert.equal(typeof Tempfile.new, 'function');
        assert.equal(RProcess.pid(), process.pid);
        assert.equal(CGI.escapeHTML('<b>'), '&lt;b&gt;');
        assert.equal(URI.join('https://example.com/a', 'b').toS(), 'https://example.com/b');
        assert.equal(IPAddr.new('192.168.1.0/24').isInclude('192.168.1.9'), true);
        assert.equal(Zlib.crc32('hello'), 907060870);
        assert.equal(StringIO.new('hi').read(), 'hi');
        assert.equal(typeof Benchmark.realtime(() => 1), 'number');
        assert.equal(Logger.new(null).getLevel(), Logger.DEBUG);
        assert.equal(StringScanner.new('abc').scan(/\w+/), 'abc');
        assert.equal(new Date(0).utc().isThursday(), true);
        assert.equal(new Set([1, 2]).isSuperset(new Set([1])), true);
        assert.equal(/abc/.isMatch('abc'), true);
    });

    it('resolves all explicit package.json subpath exports', function () {
        assert.equal(typeof require('ruby-nice/ruby-nice-class').getVersion, 'function');
        assert.equal(typeof require('ruby-nice/env').fetch, 'function');
        assert.equal(typeof require('ruby-nice/file-utils').pwd, 'function');
        assert.equal(typeof require('ruby-nice/system').getUserName, 'function');
        assert.equal(typeof require('ruby-nice/secure-random').uuid, 'function');
        assert.equal(typeof require('ruby-nice/regexp').escape, 'function');
        assert.equal(typeof require('ruby-nice/shellwords').escape, 'function');
        assert.equal(typeof require('ruby-nice/base64').encode64, 'function');
        assert.equal(typeof require('ruby-nice/digest').sha256, 'function');
        assert.equal(typeof require('ruby-nice/range').new, 'function');
        assert.equal(typeof require('ruby-nice/pathname').pwd, 'function');
        assert.equal(typeof require('ruby-nice/csv').parse, 'function');
        assert.equal(typeof require('ruby-nice/tempfile').new, 'function');
        assert.equal(typeof require('ruby-nice/process').pid, 'function');
        assert.equal(typeof require('ruby-nice/cgi').escapeHTML, 'function');
        assert.equal(typeof require('ruby-nice/uri').parse, 'function');
        assert.equal(typeof require('ruby-nice/ipaddr').new, 'function');
        assert.equal(typeof require('ruby-nice/zlib').gzip, 'function');
        assert.equal(typeof require('ruby-nice/stringio').new, 'function');
        assert.equal(typeof require('ruby-nice/benchmark').realtime, 'function');
        assert.equal(typeof require('ruby-nice/logger').new, 'function');
        assert.equal(typeof require('ruby-nice/string-scanner').new, 'function');
        assert.equal(require('ruby-nice/object'), 'Object');
        assert.equal(require('ruby-nice/array'), 'Array');
        assert.equal(require('ruby-nice/string'), 'String');
        assert.equal(require('ruby-nice/number'), 'Number');
        assert.equal(require('ruby-nice/date'), 'Date');
        assert.equal(require('ruby-nice/set'), 'Set');
    });

    it('verifies browser bundle excludes Node-only classes and includes browser-safe classes', function () {
        const browser_bundle = require('../../dist/ruby-nice.bundle.cjs');
        assert.equal(typeof browser_bundle.Math.erf, 'function');
        assert.equal(typeof browser_bundle.Regexp.escape, 'function');
        assert.equal(typeof browser_bundle.SecureRandom.uuid, 'function');
        assert.equal(typeof browser_bundle.Shellwords.escape, 'function');
        assert.equal(typeof browser_bundle.Base64.encode64, 'function');
        assert.deepEqual(browser_bundle.Range.new(1, 3).toA(), [1, 2, 3]);
        assert.deepEqual(browser_bundle.CSV.parse('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
        assert.equal(browser_bundle.CGI.escapeHTML('<b>'), '&lt;b&gt;');
        assert.equal(browser_bundle.URI.join('https://example.com/a', 'b').toS(), 'https://example.com/b');
        assert.equal(browser_bundle.IPAddr.new('192.168.1.0/24').isInclude('192.168.1.9'), true);
        assert.equal(browser_bundle.StringIO.new('hi').read(), 'hi');
        assert.equal(typeof browser_bundle.Benchmark.realtime(() => 1), 'number');
        assert.equal(browser_bundle.Logger.new(null).getLevel(), 0);
        assert.equal(browser_bundle.StringScanner.new('abc').scan(/\w+/), 'abc');
        assert.equal(browser_bundle.Digest, undefined);
        assert.equal(browser_bundle.Zlib, undefined);
        assert.equal(browser_bundle.Pathname, undefined);
        assert.equal(browser_bundle.Tempfile, undefined);
        assert.equal(browser_bundle.Process, undefined);
        assert.equal(browser_bundle.File, undefined);
    });
});
