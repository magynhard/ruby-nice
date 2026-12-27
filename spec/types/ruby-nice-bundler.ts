import RubyNiceDefault, {
    RubyNice,
    Dir,
    Env,
    File,
    FileUtils,
    Math as RMath,
    System,
} from 'ruby-nice';
import FileSub from 'ruby-nice/file';
import MathSub from 'ruby-nice/math';
import ArrayPatch from 'ruby-nice/array';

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
const patch_name: 'Array' = ArrayPatch;

const shallow_mapped: number[] = { fn: () => 7 }.mapObject((_k, v) => v());
const shallow_filtered = { fn: () => 7, n: null as null | number }.filterObject(
    (_k, v) => typeof v === 'function'
);
const arr_first: number | undefined = [10, 20].getFirst();
const arr_rb_reverse: number[] = [1, 2, 3].rb_reverse();
const str_first: string | undefined = 'abc'.getFirst();
const num_divmod: [number, number] = (10).divmod(3);
const g_rb_gamma: number = Math.rb_gamma(5);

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
    patch_name,
    shallow_mapped,
    shallow_filtered,
    arr_first,
    arr_rb_reverse,
    str_first,
    num_divmod,
    g_rb_gamma,
];
