import './array.js';
import './object.js';
import './string.js';
import './number.js';
import './date.js';
import './set.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { RubyNiceMath as MathClass } from './math.js';
import { RubyNiceRegexp as RegexpClass } from './regexp.js';
import { SecureRandom as SecureRandomClass } from './secure-random.js';
import { Shellwords as ShellwordsClass } from './shellwords.js';
import { Base64 as Base64Class } from './base64.js';
import { RubyNiceRange as RangeClass, RangeBound } from './range.js';
import { CSV as CSVClass } from './csv.js';

declare class RubyNiceBrowserRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Math: typeof MathClass;
    static Regexp: typeof RegexpClass;
    static SecureRandom: typeof SecureRandomClass;
    static Shellwords: typeof ShellwordsClass;
    static Base64: typeof Base64Class;
    static Range: typeof RangeClass;
    static CSV: typeof CSVClass;
}

declare namespace RubyNiceBrowserRoot {
    export type RubyNice = RubyNiceClass;
    export type Math = MathClass;
    export type Regexp = RegexpClass;
    export type SecureRandom = SecureRandomClass;
    export type Shellwords = ShellwordsClass;
    export type Base64 = Base64Class;
    export type Range<T extends RangeBound = RangeBound> = RangeClass<T>;
    export type CSV = CSVClass;
}

export = RubyNiceBrowserRoot;
