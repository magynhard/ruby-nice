import './array.js';
import './object.js';
import './string.js';
import './number.js';
import './date.js';
import './set.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { Dir as DirClass } from './dir.js';
import { Env as EnvClass } from './env.js';
import { File as FileClass } from './file.js';
import { FileUtils as FileUtilsClass } from './file-utils.js';
import { RubyNiceMath as MathClass } from './math.js';
import { System as SystemClass } from './system.js';
import { SecureRandom as SecureRandomClass } from './secure-random.js';
import { RubyNiceRegexp as RegexpClass } from './regexp.js';
import { Shellwords as ShellwordsClass } from './shellwords.js';
import { Base64 as Base64Class } from './base64.js';
import { Digest as DigestClass } from './digest.js';
import { RubyNiceRange as RangeClass, RangeBound } from './range.js';
import { Pathname as PathnameClass } from './pathname.js';
import { CSV as CSVClass } from './csv.js';
import { Tempfile as TempfileClass } from './tempfile.js';
import { Process as ProcessClass } from './process.js';

declare class RubyNiceRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Dir: typeof DirClass;
    static Env: typeof EnvClass;
    static File: typeof FileClass;
    static FileUtils: typeof FileUtilsClass;
    static Math: typeof MathClass;
    static System: typeof SystemClass;
    static SecureRandom: typeof SecureRandomClass;
    static Regexp: typeof RegexpClass;
    static Shellwords: typeof ShellwordsClass;
    static Base64: typeof Base64Class;
    static Digest: typeof DigestClass;
    static Range: typeof RangeClass;
    static Pathname: typeof PathnameClass;
    static CSV: typeof CSVClass;
    static Tempfile: typeof TempfileClass;
    static Process: typeof ProcessClass;
}

declare namespace RubyNiceRoot {
    export type RubyNice = RubyNiceClass;
    export type Dir = DirClass;
    export type Env = EnvClass;
    export type File = FileClass;
    export type FileUtils = FileUtilsClass;
    export type Math = MathClass;
    export type System = SystemClass;
    export type SecureRandom = SecureRandomClass;
    export type Regexp = RegexpClass;
    export type Shellwords = ShellwordsClass;
    export type Base64 = Base64Class;
    export type Digest = DigestClass;
    export type Range<T extends RangeBound = RangeBound> = RangeClass<T>;
    export type Pathname = PathnameClass;
    export type CSV = CSVClass;
    export type Tempfile = TempfileClass;
    export type Process = ProcessClass;
}

export = RubyNiceRoot;
