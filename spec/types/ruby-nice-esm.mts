import RubyNiceDefault, {
    RubyNice,
    Dir,
    Env,
    File,
    FileUtils,
    Math as RMath,
    System,
} from 'ruby-nice';
import RubyNiceClassSub from 'ruby-nice/ruby-nice-class';
import DirSub from 'ruby-nice/dir';
import EnvSub from 'ruby-nice/env';
import FileSub from 'ruby-nice/file';
import FileUtilsSub from 'ruby-nice/file-utils';
import MathSub from 'ruby-nice/math';
import SystemSub from 'ruby-nice/system';
import ObjectPatch from 'ruby-nice/object';
import ArrayPatch from 'ruby-nice/array';
import StringPatch from 'ruby-nice/string';
import NumberPatch from 'ruby-nice/number';

// Root & subpath World 2 checks
const version: string = RubyNiceDefault.getVersion();
const is_node: boolean = RubyNice.isRunningInNodeJs();
const is_browser: boolean = RubyNiceClassSub.isRunningInBrowser();
const rb_name: string = RubyNice.toRubyMethodName('empty?');

const children: string[] = Dir.getChildren('.');
const dir_entries: string[] = DirSub.getEntries('.');
const dir_pwd: string = Dir.getwd();
const dir_rm: number = Dir.rmdir('/tmp/x');
const dir_ul: number = Dir.unlink('/tmp/x');
Dir.foreach('.', (entry) => entry !== 'stop');

const env_val: string = Env.fetch('PATH', '/usr/bin');
const env_has: boolean = EnvSub.hasKey('PATH');
const env_h: Record<string, string> = Env.toH();
const env_a: [string, string][] = Env.toA();
const env_sel: Record<string, string> = Env.select((k) => k.startsWith('A'));
const env_up = Env.update({ A: '1' });

const file_exists: boolean = File.isExisting('package.json');
const file_bin: Uint8Array | null = FileSub.binread('package.json', 10, 0);
const file_written: number = File.binwrite('out.bin', 'abc', 0);
const file_fnm: boolean = File.fnmatch('*.ts', 'a.ts', File.FNM_CASEFOLD);
const file_stat = File.stat('package.json');
const file_is_file: boolean = file_stat.isFile();
const file_real: string = File.getRealDirpath('a.txt', '.');
const file_ftype = File.ftype('package.json');
File.foreach('package.json', { chomp: true }, (line) => line.length > 0);

const fu_pwd: string = FileUtils.pwd();
const fu_cd_num: number = FileUtilsSub.cd('.');
const fu_cd_res: string = FileUtils.cd('.', (d) => d);
const fu_up: boolean = FileUtils.isUptodate('a', ['b']);
const fu_cmp: boolean = FileUtils.cmp('a', 'b');
const fu_cmp_stream: boolean = FileUtils.compareStream(new Uint8Array([97]), new Uint8Array([97]));
const fu_copy_stream: number = FileUtils.copyStream(new Uint8Array([97]), { write: () => undefined });
const fu_touch: string[] | null = FileUtils.touch(['a.txt'], { nocreate: true });
const fu_lns: number | null = FileUtils.lnS('a', 'b');
const fu_lns_arr: string[] | null = FileUtils.lnS(['a', 'b'], 'dir');

const m_log: number = RMath.log(8, 2);
const m_erf: number = MathSub.erf(1);
const m_frexp: [number, number] = RMath.frexp(1024);
const m_lgamma: [number, number] = RMath.lgamma(1);
const m_pi: number = RMath.PI;

const sys_out: string = System.run('echo hi');
const sys_code: number = SystemSub.system('true');
const sys_exec = System.exec('echo hi');
const sys_user: string = System.getUserName();

// Patch module export names
const patch_names: ['Object', 'Array', 'String', 'Number'] = [
    ObjectPatch,
    ArrayPatch,
    StringPatch,
    NumberPatch,
];

// World 2 has zero rb_* mirrors
// @ts-expect-error World 2 Dir has no rb_glob
Dir.rb_glob('*');
// @ts-expect-error World 2 Env has no rb_get
Env.rb_get('PATH');
// @ts-expect-error World 2 File has no rb_read
File.rb_read('x');
// @ts-expect-error World 2 FileUtils has no rb_pwd
FileUtils.rb_pwd();
// @ts-expect-error World 2 RubyNice.Math has no rb_log
RMath.rb_log(8, 2);
// @ts-expect-error World 2 System has no rb_system
System.rb_system('true');

// World 1 Object shallow semantics & methods
const obj_with_fn = { fn: () => 1, label: 'ok', empty: null as null | string };
const mapped_fn_results: number[] = obj_with_fn.mapObject((_k, v) =>
    typeof v === 'function' ? v() : 0
);
const mapped_rb: number[] = obj_with_fn.rb_map((_k, v) =>
    typeof v === 'function' ? v() : 0
);
const filtered_obj = obj_with_fn.filterObject((_k, v) => v !== null);
const filtered_rb = obj_with_fn.rb_filter((_k, v) => typeof v === 'function');
const selected_rb = obj_with_fn.rb_select((_k, v) => v !== null);
const rejected_obj = obj_with_fn.rejectObject((_k, v) => v === null);
const compacted_obj = obj_with_fn.compactObject();
const is_empty_obj: boolean = obj_with_fn.isEmptyObject();
const sliced_obj = obj_with_fn.sliceObject('fn', 'missing');
const excepted_obj = obj_with_fn.exceptObject('empty');
const inverted_obj: Record<string, string> = { a: 1, b: 2 }.invertObject();
const dug_val: any = { a: { b: [10, 20] } }.digObject('a', 'b', -1);
const tk_obj = { a: 1, b: 2 }.transformKeysObject((k) => k.toUpperCase());
const tv_obj: { a: string; b: string } = { a: 1, b: 2 }.transformValuesObject((v) => String(v));
const fetched_fn: () => number = obj_with_fn.fetchObject('fn');
const fetched_fb: number | string = obj_with_fn.fetchObject('missing', 'fallback');
const obj_has_any: boolean = { a: 1 }.hasAnyObject((_k, v) => v > 0);
const obj_assoc: [string | symbol, any] | null = { a: 1 }.assocObject('a');
const obj_rassoc: [string, any] | null = { a: 1 }.rassocObject(1);
const obj_clear = { a: 1 }.clearObject();
const obj_compact_b = { a: 1, b: null as number | null }.compactBangObject();
const obj_del_if = { a: 1, b: 2 }.deleteIfObject((_k, v) => v > 1);
const obj_keep_if = { a: 1, b: 2 }.keepIfObject((_k, v) => v > 1);
const obj_filter_b = { a: 1, b: 2 }.filterBangObject((_k, v) => v > 1);
const obj_reject_b = { a: 1, b: 2 }.rejectBangObject((_k, v) => v > 1);
const obj_each = { a: 1 }.eachObject((_k, v) => v > 0);
const obj_each_pair = { a: 1 }.eachPairObject((_k, v) => v > 0);
const obj_each_key = { a: 1 }.eachKeyObject((k) => k.length > 0);
const obj_each_val = { a: 1 }.eachValueObject((v) => v > 0);
const obj_fetch_vals: any[] = { a: 1 }.fetchValuesObject('a', 'b', () => 0);
const obj_flat: any[] = { a: [1, [2]] }.flattenObject(2);
const obj_has_val: boolean = { a: 1 }.hasValueObject(1);
const obj_val_q: boolean = { a: 1 }.rb_value__q(1);
const obj_key: string | null = { a: 1 }.keyObject(1);
const obj_size: number = { a: 1 }.sizeObject();
const obj_len: number = { a: 1 }.rb_length();
const obj_rep = { a: 1 }.replaceObject({ b: 2 });
const obj_shift: [string, any] | null = { a: 1 }.shiftObject();
const obj_store: number = ({} as Record<string, number>).storeObject('a', 42);
const obj_to_h: Record<string, any> = { a: 1 }.toHObject((k, v) => [k.toUpperCase(), v]);
const obj_to_s: string = { a: 1 }.toSObject();
const obj_tk_b = { a: 1 }.transformKeysBangObject((k) => k.toUpperCase());
const obj_tv_b = { a: 1 }.transformValuesBangObject((v) => v * 2);
const obj_vals_at: any[] = { a: 1, b: 2 }.valuesAtObject('a', 'z');

// World 1 Array + inherited Object overrides
const nums: number[] = [1, 2, 3, 4];
const arr_first: number | undefined = nums.getFirst();
const arr_rb_first: number | undefined = nums.rb_first();
const arr_last: number | undefined = nums.getLast();
const arr_rb_last: number | undefined = nums.rb_last();
const arr_sample: number | undefined = nums.getSample();
const arr_rb_sample: number | undefined = nums.rb_sample();
const arr_each_ret: number[] = nums.eachWithIndex((el, idx) => el + idx > 0);
const arr_rb_each_ret: number[] = nums.rb_each_with_index((el, idx) => el + idx > 0);
const arr_compact: number[] = [1, null, 2, undefined].compact();
const arr_rb_compact: number[] = [1, null, 2, undefined].rb_compact();
const arr_reject: number[] = nums.reject((n) => n % 2 === 0);
const arr_rb_reject: number[] = nums.rb_reject((n) => n % 2 === 0);
const arr_empty: boolean = nums.isEmpty();
const arr_rb_empty: boolean = nums.rb_empty__q();
const arr_dig: any = [[10, 20]].dig(0, -1);
const arr_rb_dig: any = [[10, 20]].rb_dig(0, -1);
const arr_fetch: number = nums.fetch(-1);
const arr_fetch_fb: number | string = nums.fetch(9, 'x');
const arr_rb_fetch: number = nums.rb_fetch(0);
const arr_minmax: [number | null, number | null] = nums.minmax();
const arr_maxby: number | null = nums.maxBy((n) => n);
const arr_maxby_n: number[] = nums.maxBy(2, (n) => n);
const arr_max: number | null = nums.getMax();
const arr_max_n: number[] = nums.getMax(2);
const arr_max_cmp: number | null = nums.getMax((a, b) => a - b);
const arr_max_n_cmp: number[] = nums.rb_max(2, (a, b) => a - b);
const arr_min: number | null = nums.getMin();
const arr_min_n: number[] = nums.getMin(2);
const arr_min_cmp: number | null = nums.getMin((a, b) => a - b);
const arr_min_n_cmp: number[] = nums.rb_min(2, (a, b) => a - b);
const arr_fm: number[] = nums.filterMap((n) => (n > 2 ? n * 10 : null));
const arr_bsearch: number | null = nums.bsearch((n) => n >= 3);
const arr_bsearch_idx: number | null = nums.bsearchIndex((n) => 3 - n);
const arr_rev: number[] = nums.rb_reverse();
const arr_sort: number[] = nums.rb_sort((a, b) => a - b);
const arr_flat_bang: number[] | null = nums.flattenBang();
const arr_rot_bang: number[] = nums.rotateBang(1);
const arr_shuf_bang: number[] = nums.shuffleBang();
const arr_combos: number[][] = nums.combination(2);
const arr_perms: number[][] = nums.permutation(2);
const arr_prod: any[][] = [1, 2].product(['a', 'b']);
const arr_reduce: number = nums.rb_reduce(0, (acc, n) => acc + n);
const arr_slice: number | null = nums.rb_slice(1);
const arr_slice_len: number[] | null = nums.rb_slice(1, 2);

// World 1 String + inherited Object overrides
const str_first: string | undefined = 'Hello'.getFirst();
const str_last: string | undefined = 'Hello'.getLast();
const str_sample: string | undefined = 'Hello'.getSample();
// @ts-expect-error ''.getFirst() returns undefined at runtime
const str_first_strict: string = ''.getFirst();
// @ts-expect-error ''.getLast() returns undefined at runtime
const str_last_strict: string = ''.getLast();
// @ts-expect-error ''.getSample() returns undefined at runtime
const str_sample_strict: string = ''.getSample();
void [str_first_strict, str_last_strict, str_sample_strict];
const str_cap: string = 'hELLO'.capitalize();
const str_rb_cap: string = 'hELLO'.rb_capitalize();
const str_gsub: string = 'hello'.gsub(/[aeiou]/, '*');
const str_rb_sub: string = 'hello'.rb_sub(/[aeiou]/, '*');
const str_part: [string, string, string] = 'hello'.partition('l');
const str_rpart: [string, string, string] = 'hello'.rpartition('l');
const str_cnt: number = 'hello'.count('l');
const str_del: string = 'hello'.delete('l');
const str_trs: string = 'hello'.trS('l', 'r');
const str_cmp: -1 | 0 | 1 | null = 'Abc'.casecmp('abc');
const str_cmp_q: boolean | null = 'Abc'.isCasecmp('abc');
const str_ord: number = 'A'.ord();
const str_chr: string = 'Abc'.chr();
const str_cps: number[] = 'abc'.codepoints();
const str_cps_cb: string = 'abc'.codepoints((cp) => cp > 0);
const str_gc: string[] = 'a🇺🇸b'.graphemeClusters();
const str_toi: number = '42'.toI(10);
const str_tof: number = '42.5'.toF();
const str_hex: number = '0xff'.hex();
const str_oct: number = '077'.oct();
const str_ins: string = 'abcd'.insert(-1, 'X');
const str_pre: string = 'world'.prepend('hello ');
const str_succ: string = 'a'.succ();
const str_upto: string[] = 'a'.upto('d');
const str_rb_split: string[] = ' a  b '.rb_split();
const str_rb_slice: string | null = 'hello'.rb_slice(1, 3);
const str_rb_inc: boolean = 'hello'.rb_include__q('ell');
const str_rb_len: number = 'a🚀b'.rb_length();

// World 1 Number
const num_times: number = (3).timesWithIndex((i) => i < 2);
const num_rb_times: number = (3).rb_times((i) => i < 2);
const num_even: boolean = (4).isEven();
const num_inf: 1 | -1 | null = (Infinity).isInfinite();
const num_divmod: [number, number] = (13).divmod(4);
const num_mod: number = (13).modulo(4);
const num_tof: number = (5).toF();
const num_toi: number = (5.9).toI();
const num_div: number = (13).div(4);
const num_cdiv: number = (13).ceildiv(4);
const num_rem: number = (13).remainder(-4);
const num_gcd: number = (12).gcd(18);
const num_lcm: number = (12).lcm(18);
const num_gcdlcm: [number, number] = (12).gcdlcm(18);
const num_chr: string = (65).chr('UTF-8');
const num_ord: number = (65).ord();
const num_next: number = (1).next();
const num_succ: number = (1).succ();
const num_pred: number = (1).pred();
const num_rb_pred: number = (1).rb_pred();

// World 1 globalThis.Math
const g_erf: number = Math.erf(1);
const g_erfc: number = Math.erfc(1);
const g_frexp: [number, number] = Math.frexp(8);
const g_gamma: number = Math.gamma(5);
const g_ldexp: number = Math.ldexp(0.5, 4);
const g_lgamma: [number, number] = Math.lgamma(5);
const g_rb_log: number = Math.rb_log(8, 2);
const g_rb_sqrt: number = Math.rb_sqrt(9);

void [
    version,
    is_node,
    is_browser,
    rb_name,
    children,
    dir_entries,
    dir_pwd,
    dir_rm,
    dir_ul,
    env_val,
    env_has,
    env_h,
    env_a,
    env_sel,
    env_up,
    file_exists,
    file_bin,
    file_written,
    file_fnm,
    file_is_file,
    file_real,
    file_ftype,
    fu_pwd,
    fu_cd_num,
    fu_cd_res,
    fu_up,
    fu_cmp,
    fu_cmp_stream,
    fu_copy_stream,
    fu_touch,
    fu_lns,
    fu_lns_arr,
    m_log,
    m_erf,
    m_frexp,
    m_lgamma,
    m_pi,
    sys_out,
    sys_code,
    sys_exec,
    sys_user,
    patch_names,
    mapped_fn_results,
    mapped_rb,
    filtered_obj,
    filtered_rb,
    selected_rb,
    rejected_obj,
    compacted_obj,
    is_empty_obj,
    sliced_obj,
    excepted_obj,
    inverted_obj,
    dug_val,
    tk_obj,
    tv_obj,
    fetched_fn,
    fetched_fb,
    obj_has_any,
    obj_assoc,
    obj_rassoc,
    obj_clear,
    obj_compact_b,
    obj_del_if,
    obj_keep_if,
    obj_filter_b,
    obj_reject_b,
    obj_each,
    obj_each_pair,
    obj_each_key,
    obj_each_val,
    obj_fetch_vals,
    obj_flat,
    obj_has_val,
    obj_val_q,
    obj_key,
    obj_size,
    obj_len,
    obj_rep,
    obj_shift,
    obj_store,
    obj_to_h,
    obj_to_s,
    obj_tk_b,
    obj_tv_b,
    obj_vals_at,
    arr_first,
    arr_rb_first,
    arr_last,
    arr_rb_last,
    arr_sample,
    arr_rb_sample,
    arr_each_ret,
    arr_rb_each_ret,
    arr_compact,
    arr_rb_compact,
    arr_reject,
    arr_rb_reject,
    arr_empty,
    arr_rb_empty,
    arr_dig,
    arr_rb_dig,
    arr_fetch,
    arr_fetch_fb,
    arr_rb_fetch,
    arr_minmax,
    arr_maxby,
    arr_maxby_n,
    arr_max,
    arr_max_n,
    arr_max_cmp,
    arr_max_n_cmp,
    arr_min,
    arr_min_n,
    arr_min_cmp,
    arr_min_n_cmp,
    arr_fm,
    arr_bsearch,
    arr_bsearch_idx,
    arr_rev,
    arr_sort,
    arr_flat_bang,
    arr_rot_bang,
    arr_shuf_bang,
    arr_combos,
    arr_perms,
    arr_prod,
    arr_reduce,
    arr_slice,
    arr_slice_len,
    str_first,
    str_last,
    str_sample,
    str_cap,
    str_rb_cap,
    str_gsub,
    str_rb_sub,
    str_part,
    str_rpart,
    str_cnt,
    str_del,
    str_trs,
    str_cmp,
    str_cmp_q,
    str_ord,
    str_chr,
    str_cps,
    str_cps_cb,
    str_gc,
    str_toi,
    str_tof,
    str_hex,
    str_oct,
    str_ins,
    str_pre,
    str_succ,
    str_upto,
    str_rb_split,
    str_rb_slice,
    str_rb_inc,
    str_rb_len,
    num_times,
    num_rb_times,
    num_even,
    num_inf,
    num_divmod,
    num_mod,
    num_tof,
    num_toi,
    num_div,
    num_cdiv,
    num_rem,
    num_gcd,
    num_lcm,
    num_gcdlcm,
    num_chr,
    num_ord,
    num_next,
    num_succ,
    num_pred,
    num_rb_pred,
    g_erf,
    g_erfc,
    g_frexp,
    g_gamma,
    g_ldexp,
    g_lgamma,
    g_rb_log,
    g_rb_sqrt,
];
