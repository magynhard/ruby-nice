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
import FileSub from 'ruby-nice/file';
import MathSub from 'ruby-nice/math';
import ArrayPatch from 'ruby-nice/array';
import DatePatch from 'ruby-nice/date';
import SetPatch from 'ruby-nice/set';
import SecureRandomSub from 'ruby-nice/secure-random';
import RegexpSub from 'ruby-nice/regexp';
import ShellwordsSub from 'ruby-nice/shellwords';
import Base64Sub from 'ruby-nice/base64';
import DigestSub from 'ruby-nice/digest';
import RangeSub from 'ruby-nice/range';
import PathnameSub from 'ruby-nice/pathname';
import CSVSub from 'ruby-nice/csv';
import TempfileSub from 'ruby-nice/tempfile';
import ProcessSub from 'ruby-nice/process';
import CGISub from 'ruby-nice/cgi';
import URISub from 'ruby-nice/uri';
import IPAddrSub from 'ruby-nice/ipaddr';
import ZlibSub from 'ruby-nice/zlib';
import StringIOSub from 'ruby-nice/stringio';
import BenchmarkSub from 'ruby-nice/benchmark';
import LoggerSub from 'ruby-nice/logger';
import StringScannerSub from 'ruby-nice/string-scanner';

const version: string = RubyNiceDefault.getVersion();
const version2: string = RubyNice.getVersion();
const dir_entries: string[] = Dir.getEntries('.');
const env_has: boolean = Env.hasKey('PATH');
const file_exists: boolean = File.isExisting('package.json');
const file_read: string = FileSub.read('package.json');
const fu_pwd: string = FileUtils.pwd();
const math_log: number = RMath.log(8, 2);
const math_erf: number = MathSub.erf(0.5);
const sys_user: string = System.getUserName();
const patch_names: ['Array', 'Date', 'Set'] = [ArrayPatch, DatePatch, SetPatch];

const sr_uuid: string = SecureRandom.uuid();
const sr_hex: string = SecureRandomSub.hex(8);
const re_esc: string = RRegexp.escape('a.b');
const re_union: RegExp = RegexpSub.union('a', /b/);
const sw_esc: string = Shellwords.escape('a b');
const sw_join: string = ShellwordsSub.join(['a', 'b']);
const b64_enc: string = Base64.encode64('hi');
const b64_dec: string = Base64Sub.decode64('aGk=\n');
const dig_sha: string = Digest.sha256('abc');
const dig_hex: string = DigestSub.SHA256.hexdigest('abc');
const rng_arr: number[] = RRange.new(1, 3).toA();
const rng_arr2: number[] = RangeSub.new(1, 3).toA();
const pn_str: string = Pathname.new('a/b').dirname().toS();
const pn_pwd: string = PathnameSub.pwd().toS();
const csv_rows = CSV.parse('a,b\n1,2');
const csv_line: string = CSVSub.generateLine([1, 2]);
const tf_path: string | null = Tempfile.new('pre').getPath();
const tf_path2: string | null = TempfileSub.new('pre').getPath();
const proc_pid: number = RProcess.pid();
const proc_ppid: number = ProcessSub.ppid();
const cgi_esc: string = CGI.escapeHTML('<b>');
const cgi_esc2: string = CGISub.h('<b>');
const uri_s: string = URI.join('https://example.com/a', 'b').toS();
const uri_s2: string = URISub.encodeWwwForm({ a: 1 });
const ip_s: string = IPAddr.new('127.0.0.1').toS();
const ip_s2: string = IPAddrSub.ntop(new Uint8Array([127, 0, 0, 1]));
const zlib_crc: number = Zlib.crc32('hello');
const zlib_adler: number = ZlibSub.adler32('hello');
const sio_s: string = StringIO.new('hi').getString();
const sio_len: number = StringIOSub.new('hi').getSize();
const bm_sec: number = Benchmark.realtime(() => 1);
const bm_ms: number = BenchmarkSub.ms(() => 1);
const log_lvl: number = Logger.new(null).getLevel();
const log_const: 0 = LoggerSub.DEBUG;
const sc_tok: string | null = StringScanner.new('hi').scan(/\w+/);
const sc_rest: string = StringScannerSub.new('hi').getRest();

const shallow_mapped: number[] = { fn: () => 7 }.mapObject((_k, v) => v());
const shallow_filtered = { fn: () => 7, n: null as null | number }.filterObject(
    (_k, v) => typeof v === 'function'
);
const arr_first: number | undefined = [10, 20].getFirst();
const arr_rb_reverse: number[] = [1, 2, 3].rb_reverse();
const str_first: string | undefined = 'abc'.getFirst();
const num_divmod: [number, number] = (10).divmod(3);
const g_rb_gamma: number = Math.rb_gamma(5);
const d_leap: boolean = new Date('2024-01-01T00:00:00Z').utc().isLeap();
const s_disjoint: boolean = new Set([1]).isDisjoint(new Set([2]));
const re_names: string[] = /(?<x>a)/.getNames();

void [
    version,
    version2,
    dir_entries,
    env_has,
    file_exists,
    file_read,
    fu_pwd,
    math_log,
    math_erf,
    sys_user,
    patch_names,
    sr_uuid,
    sr_hex,
    re_esc,
    re_union,
    sw_esc,
    sw_join,
    b64_enc,
    b64_dec,
    dig_sha,
    dig_hex,
    rng_arr,
    rng_arr2,
    pn_str,
    pn_pwd,
    csv_rows,
    csv_line,
    tf_path,
    tf_path2,
    proc_pid,
    proc_ppid,
    shallow_mapped,
    shallow_filtered,
    arr_first,
    arr_rb_reverse,
    str_first,
    num_divmod,
    g_rb_gamma,
    d_leap,
    s_disjoint,
    re_names,
    cgi_esc,
    cgi_esc2,
    uri_s,
    uri_s2,
    ip_s,
    ip_s2,
    zlib_crc,
    zlib_adler,
    sio_s,
    sio_len,
    bm_sec,
    bm_ms,
    log_lvl,
    log_const,
    sc_tok,
    sc_rest,
];
