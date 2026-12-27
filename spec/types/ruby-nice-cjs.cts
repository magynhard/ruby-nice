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

const { Dir, Env, File, FileUtils, Math: RMath, System } = RubyNice;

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

const patches: ['Object', 'Array', 'String', 'Number'] = [
    ObjectPatch,
    ArrayPatch,
    StringPatch,
    NumberPatch,
];

const arr_compact: number[] = [1, null, 2].compact();
const arr_rb_sort: number[] = [3, 1, 2].rb_sort();
const obj_mapped: number[] = { fn: () => 42 }.mapObject((_k, v) => v());
const str_split: string[] = 'a b'.rb_split();
const num_gcd: number = (12).gcd(8);
const g_erf: number = Math.erf(1);
const g_rb_log: number = Math.rb_log(8, 2);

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
    patches,
    arr_compact,
    arr_rb_sort,
    obj_mapped,
    str_split,
    num_gcd,
    g_erf,
    g_rb_log,
];
