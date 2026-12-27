import RubyNice = require('ruby-nice');
import DirSub = require('ruby-nice/dir');
import EnvSub = require('ruby-nice/env');
import FileSub = require('ruby-nice/file');
import FileUtilsSub = require('ruby-nice/file-utils');
import MathSub = require('ruby-nice/math');
import SystemSub = require('ruby-nice/system');
import RubyNiceClassSub = require('ruby-nice/ruby-nice-class');
import ObjectPatch = require('ruby-nice/object');
import ArrayPatch = require('ruby-nice/array');
import StringPatch = require('ruby-nice/string');
import NumberPatch = require('ruby-nice/number');
import DatePatch = require('ruby-nice/date');
import SetPatch = require('ruby-nice/set');
import SecureRandomSub = require('ruby-nice/secure-random');
import RegexpSub = require('ruby-nice/regexp');
import ShellwordsSub = require('ruby-nice/shellwords');
import Base64Sub = require('ruby-nice/base64');
import DigestSub = require('ruby-nice/digest');
import RangeSub = require('ruby-nice/range');
import PathnameSub = require('ruby-nice/pathname');
import CSVSub = require('ruby-nice/csv');
import TempfileSub = require('ruby-nice/tempfile');
import ProcessSub = require('ruby-nice/process');
import CGISub = require('ruby-nice/cgi');
import URISub = require('ruby-nice/uri');
import IPAddrSub = require('ruby-nice/ipaddr');
import ZlibSub = require('ruby-nice/zlib');
import StringIOSub = require('ruby-nice/stringio');
import BenchmarkSub = require('ruby-nice/benchmark');
import LoggerSub = require('ruby-nice/logger');
import StringScannerSub = require('ruby-nice/string-scanner');
import type BrowserRootType = require('../../types/browser.cjs');

const {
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
} = RubyNice;

const ver: string = RubyNice.getVersion();
const ver2: string = RubyNiceClassSub.getVersion();
const pwd: string = Dir.pwd();
const pwd2: string = DirSub.getwd();
const env_keys: string[] = Env.getKeys();
const env_val: string | undefined = EnvSub.get('PATH');
const file_size: number | null = File.getSizeOrNull('package.json');
const file_read_str: string = FileSub.read('package.json');
const fu_up: boolean = FileUtils.isUptodate('a', ['b']);
const fu_cmp: boolean = FileUtilsSub.compareFile('a', 'b');
const math_log: number = RMath.log(8, 2);
const math_gamma: number = MathSub.gamma(5);
const sys_user: string = System.getUserName();
const sys_code: number = SystemSub.system('true');

const sr_uuid: string = SecureRandom.uuid();
const sr_hex: string = SecureRandomSub.hex(8);
const re_esc: string = RRegexp.escape('a.b');
const re_union: RegExp = RegexpSub.union('a', /b/i);
const sw_esc: string = Shellwords.escape('a b');
const sw_split: string[] = ShellwordsSub.split('a "b c"');
const b64_enc: string = Base64.strictEncode64('hi');
const b64_dec: string = Base64Sub.strictDecode64('aGk=');
const dig_sha: string = Digest.sha256('abc');
const dig_inst = DigestSub.SHA256.new().update('abc');
const dig_hex: string = dig_inst.hexdigest();
const rng = RRange.new(1, 5);
const rng_arr: number[] = new RangeSub(1, 3).toA();
const pn = new Pathname('package.json');
const pn_sub = PathnameSub.pwd();
const csv_rows = CSV.parse('a,b\n1,2');
const csv_inst = new CSVSub('a,b\n1,2');
const tf = new Tempfile('pre');
const tf_path: string | null = TempfileSub.new('pre').getPath();
const proc_pid: number = RProcess.pid();
const proc_ppid: number = ProcessSub.ppid();
const cgi_esc: string = CGI.escapeHTML('<b>');
const cgi_parse: Record<string, string[]> = CGISub.parse('a=1');
const uri_s: string = URI.join('https://example.com/a', 'b').toS();
const uri_h: string | null = URISub.parse('https://example.com').getHost();
const ip_inc: boolean = IPAddr.new('10.0.0.0/8').isInclude('10.1.2.3');
const ip_cidr: string = IPAddrSub.new('192.168.1.0/24').cidr();
const zlib_crc: number = Zlib.crc32('hello');
const zlib_ver: string = ZlibSub.zlibVersion();
const sio_s: string = StringIO.new('hi').getString();
const sio_len: number = StringIOSub.new('hi').getLength();
const bm_sec: number = Benchmark.realtime(() => 1);
const bm_tms = BenchmarkSub.Tms.new(0, 0, 0, 0, 1);
const log_lvl: number = Logger.new(null).getLevel();
const log_const: 1 = LoggerSub.INFO;
const sc_tok: string | null = StringScanner.new('hi').scan(/\w+/);
const sc_eos: boolean = StringScannerSub.new('').isEos();

const patches: ['Object', 'Array', 'String', 'Number', 'Date', 'Set'] = [
    ObjectPatch,
    ArrayPatch,
    StringPatch,
    NumberPatch,
    DatePatch,
    SetPatch,
];

const arr_compact: number[] = [1, null, 2].compact();
const arr_rb_sort: number[] = [3, 1, 2].rb_sort();
const obj_mapped: number[] = { fn: () => 42 }.mapObject((_k, v) => v());
const str_split: string[] = 'a b'.rb_split();
const num_gcd: number = (12).gcd(8);
const g_erf: number = Math.erf(1);
const g_rb_log: number = Math.rb_log(8, 2);
const date_iso: string = new Date().utc().iso8601();
const date_rb_year: number = new Date().rb_year();
const set_sub: boolean = new Set([1]).isSubset(new Set([1, 2]));
const set_rb_union: Set<number> = new Set([1]).rb_union([2]);
const re_match: boolean = /abc/.isMatch('abc');
const re_rb_names: string[] = /(?<a>x)/.rb_names();
const g_re_rb_escape: string = RegExp.rb_escape('a.b');

// Browser types check
const browser_has_csv: typeof BrowserRootType.CSV = CSV;
// @ts-expect-error BrowserRootType excludes Digest
type BadBrowserDigest = typeof BrowserRootType.Digest;
// @ts-expect-error BrowserRootType excludes Pathname
type BadBrowserPathname = typeof BrowserRootType.Pathname;
// @ts-expect-error BrowserRootType excludes Tempfile
type BadBrowserTempfile = typeof BrowserRootType.Tempfile;
// @ts-expect-error BrowserRootType excludes Process
type BadBrowserProcess = typeof BrowserRootType.Process;
// @ts-expect-error BrowserRootType excludes Zlib
type BadBrowserZlib = typeof BrowserRootType.Zlib;
const browser_has_cgi: typeof BrowserRootType.CGI = CGI;

void [
    ver,
    ver2,
    pwd,
    pwd2,
    env_keys,
    env_val,
    file_size,
    file_read_str,
    fu_up,
    fu_cmp,
    math_log,
    math_gamma,
    sys_user,
    sys_code,
    sr_uuid,
    sr_hex,
    re_esc,
    re_union,
    sw_esc,
    sw_split,
    b64_enc,
    b64_dec,
    dig_sha,
    dig_hex,
    rng,
    rng_arr,
    pn,
    pn_sub,
    csv_rows,
    csv_inst,
    tf,
    tf_path,
    proc_pid,
    proc_ppid,
    patches,
    arr_compact,
    arr_rb_sort,
    obj_mapped,
    str_split,
    num_gcd,
    g_erf,
    g_rb_log,
    date_iso,
    date_rb_year,
    set_sub,
    set_rb_union,
    re_match,
    re_rb_names,
    g_re_rb_escape,
    browser_has_csv,
    cgi_esc,
    cgi_parse,
    uri_s,
    uri_h,
    ip_inc,
    ip_cidr,
    zlib_crc,
    zlib_ver,
    sio_s,
    sio_len,
    bm_sec,
    bm_tms,
    log_lvl,
    log_const,
    sc_tok,
    sc_eos,
    browser_has_cgi,
];
