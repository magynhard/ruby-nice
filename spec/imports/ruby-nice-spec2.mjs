/**
 * Test isolated module import dependencies (mjs)
 */

//
// This import test can not be run on windows or windows subsystem for linux (wsl), but on linux
//

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import RubyNiceDefault, {
    RubyNice,
    Dir,
    Env,
    File,
    FileUtils,
    Math as RMath,
    System,
    SecureRandom,
    Regexp as RRegexp,
    Shellwords,
    Base64,
    Digest,
    Range as RRange,
    Pathname,
    CSV,
    Tempfile,
    Process as RProcess,
    CGI,
    URI,
    IPAddr,
    Zlib,
    StringIO,
    Benchmark,
    Logger,
    StringScanner,
} from 'ruby-nice';
import FileDefault from 'ruby-nice/file';
import MathDefault from 'ruby-nice/math';
import SecureRandomDefault from 'ruby-nice/secure-random';
import RegexpDefault from 'ruby-nice/regexp';
import ShellwordsDefault from 'ruby-nice/shellwords';
import Base64Default from 'ruby-nice/base64';
import DigestDefault from 'ruby-nice/digest';
import RangeDefault from 'ruby-nice/range';
import PathnameDefault from 'ruby-nice/pathname';
import CSVDefault from 'ruby-nice/csv';
import TempfileDefault from 'ruby-nice/tempfile';
import ProcessDefault from 'ruby-nice/process';
import CGIDefault from 'ruby-nice/cgi';
import URIDefault from 'ruby-nice/uri';
import IPAddrDefault from 'ruby-nice/ipaddr';
import ZlibDefault from 'ruby-nice/zlib';
import StringIODefault from 'ruby-nice/stringio';
import BenchmarkDefault from 'ruby-nice/benchmark';
import LoggerDefault from 'ruby-nice/logger';
import StringScannerDefault from 'ruby-nice/string-scanner';

describe('RubyNice', function () {
    it('runs this test in node', function () {
        assert.equal(RubyNice.isRunningInNodeJs(), true);
        assert.equal(RubyNiceDefault.isRunningInNodeJs(), true);
    });

    it('attaches RubyNice and all World 2 classes on the ESM default export', function () {
        assert.equal(RubyNiceDefault, RubyNice);
        assert.equal(RubyNiceDefault.RubyNice, RubyNice);
        assert.equal(RubyNiceDefault.Dir, Dir);
        assert.equal(RubyNiceDefault.Env, Env);
        assert.equal(RubyNiceDefault.File, File);
        assert.equal(RubyNiceDefault.FileUtils, FileUtils);
        assert.equal(RubyNiceDefault.Math, RMath);
        assert.equal(RubyNiceDefault.System, System);
        assert.equal(RubyNiceDefault.SecureRandom, SecureRandom);
        assert.equal(RubyNiceDefault.Regexp, RRegexp);
        assert.equal(RubyNiceDefault.Shellwords, Shellwords);
        assert.equal(RubyNiceDefault.Base64, Base64);
        assert.equal(RubyNiceDefault.Digest, Digest);
        assert.equal(RubyNiceDefault.Range, RRange);
        assert.equal(RubyNiceDefault.Pathname, Pathname);
        assert.equal(RubyNiceDefault.CSV, CSV);
        assert.equal(RubyNiceDefault.Tempfile, Tempfile);
        assert.equal(RubyNiceDefault.Process, RProcess);
        assert.equal(RubyNiceDefault.CGI, CGI);
        assert.equal(RubyNiceDefault.URI, URI);
        assert.equal(RubyNiceDefault.IPAddr, IPAddr);
        assert.equal(RubyNiceDefault.Zlib, Zlib);
        assert.equal(RubyNiceDefault.StringIO, StringIO);
        assert.equal(RubyNiceDefault.Benchmark, Benchmark);
        assert.equal(RubyNiceDefault.Logger, Logger);
        assert.equal(RubyNiceDefault.StringScanner, StringScanner);
    });
});

describe('Ported classes', function () {
    it('exports all World 2 classes cleanly', function () {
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
        assert.equal(SecureRandom, SecureRandomDefault);
        assert.equal(SecureRandom.uuid().length, 36);
        assert.equal(RRegexp, RegexpDefault);
        assert.equal(RRegexp.escape('a.b'), 'a\\.b');
        assert.equal(globalThis.RegExp.rb_escape('a.b'), 'a\\.b');
        assert.equal(Shellwords, ShellwordsDefault);
        assert.equal(Shellwords.escape('a b'), 'a\\ b');
        assert.equal(Base64, Base64Default);
        assert.equal(Base64.strictEncode64('hi'), 'aGk=');
        assert.equal(Digest, DigestDefault);
        assert.equal(Digest.sha256('abc').length, 64);
        assert.equal(RRange, RangeDefault);
        assert.deepEqual(RRange.new(1, 3).toA(), [1, 2, 3]);
        assert.equal(Pathname, PathnameDefault);
        assert.equal(Pathname.new('a/b').dirname().toS(), 'a');
        assert.equal(CSV, CSVDefault);
        assert.deepEqual(CSV.parse('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
        assert.equal(Tempfile, TempfileDefault);
        assert.equal(typeof Tempfile.new, 'function');
        assert.equal(RProcess, ProcessDefault);
        assert.equal(RProcess.pid(), process.pid);
        assert.equal(CGI, CGIDefault);
        assert.equal(CGI.escapeHTML('<b>'), '&lt;b&gt;');
        assert.equal(URI, URIDefault);
        assert.equal(URI.join('https://example.com/a', 'b').toS(), 'https://example.com/b');
        assert.equal(IPAddr, IPAddrDefault);
        assert.equal(IPAddr.new('10.0.0.0/8').includes('10.1.2.3'), true);
        assert.equal(Zlib, ZlibDefault);
        assert.equal(Zlib.crc32('hello'), 907060870);
        assert.equal(StringIO, StringIODefault);
        assert.equal(StringIO.new('hi').read(), 'hi');
        assert.equal(Benchmark, BenchmarkDefault);
        assert.equal(typeof Benchmark.realtime(() => 1), 'number');
        assert.equal(Logger, LoggerDefault);
        assert.equal(Logger.new(null).getLevel(), Logger.DEBUG);
        assert.equal(StringScanner, StringScannerDefault);
        assert.equal(StringScanner.new('abc').scan(/\w+/), 'abc');
    });
});

describe('World 1 patches', function () {
    it('ensures Array, Date, Set, and RegExp patches are available', function () {
        assert.equal(typeof [1, 2, 3].eachWithIndex, 'function');
        assert.deepEqual([1, 2, 1].rb_uniq(), [1, 2]);
        assert.equal(new Date(0).utc().isThursday(), true);
        assert.equal(new Set([1, 2]).isSuperset(new Set([1])), true);
        assert.equal(/abc/.matches('abc'), true);
    });
});
