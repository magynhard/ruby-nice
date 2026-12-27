import './array.js';
import './object.js';
import './string.js';
import './number.js';
import './date.js';
import './set.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { RubyNiceMath as Math } from './math.js';
import { RubyNiceRegexp as Regexp } from './regexp.js';
import { SecureRandom } from './secure-random.js';
import { Shellwords } from './shellwords.js';
import { Base64 } from './base64.js';
import { RubyNiceRange as Range } from './range.js';
import { CSV } from './csv.js';
import { CGI } from './cgi.js';
import { URI } from './uri.js';
import { IPAddr } from './ipaddr.js';
import { StringIO } from './stringio.js';
import { Benchmark } from './benchmark.js';
import { Logger } from './logger.js';
import { StringScanner } from './string-scanner.js';

declare class RubyNiceBrowserRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Math: typeof Math;
    static Regexp: typeof Regexp;
    static SecureRandom: typeof SecureRandom;
    static Shellwords: typeof Shellwords;
    static Base64: typeof Base64;
    static Range: typeof Range;
    static CSV: typeof CSV;
    static CGI: typeof CGI;
    static URI: typeof URI;
    static IPAddr: typeof IPAddr;
    static StringIO: typeof StringIO;
    static Benchmark: typeof Benchmark;
    static Logger: typeof Logger;
    static StringScanner: typeof StringScanner;
}

export default RubyNiceBrowserRoot;
export {
    RubyNiceBrowserRoot as RubyNice,
    Math,
    Regexp,
    SecureRandom,
    Shellwords,
    Base64,
    Range,
    CSV,
    CGI,
    URI,
    IPAddr,
    StringIO,
    Benchmark,
    Logger,
    StringScanner,
};
