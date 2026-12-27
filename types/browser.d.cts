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
import { CGI as CGIClass } from './cgi.js';
import { URI as URIClass } from './uri.js';
import { IPAddr as IPAddrClass } from './ipaddr.js';
import { StringIO as StringIOClass } from './stringio.js';
import { Benchmark as BenchmarkClass } from './benchmark.js';
import { Logger as LoggerClass } from './logger.js';
import { StringScanner as StringScannerClass } from './string-scanner.js';

declare class RubyNiceBrowserRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Math: typeof MathClass;
    static Regexp: typeof RegexpClass;
    static SecureRandom: typeof SecureRandomClass;
    static Shellwords: typeof ShellwordsClass;
    static Base64: typeof Base64Class;
    static Range: typeof RangeClass;
    static CSV: typeof CSVClass;
    static CGI: typeof CGIClass;
    static URI: typeof URIClass;
    static IPAddr: typeof IPAddrClass;
    static StringIO: typeof StringIOClass;
    static Benchmark: typeof BenchmarkClass;
    static Logger: typeof LoggerClass;
    static StringScanner: typeof StringScannerClass;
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
    export type CGI = CGIClass;
    export type URI = URIClass;
    export type IPAddr = IPAddrClass;
    export type StringIO = StringIOClass;
    export type Benchmark = BenchmarkClass;
    export type Logger = LoggerClass;
    export type StringScanner = StringScannerClass;
}

export = RubyNiceBrowserRoot;
