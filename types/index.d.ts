import './array.js';
import './object.js';
import './string.js';
import './number.js';
import './date.js';
import './set.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { Dir } from './dir.js';
import { Env } from './env.js';
import { File } from './file.js';
import { FileUtils } from './file-utils.js';
import { RubyNiceMath as Math } from './math.js';
import { System } from './system.js';
import { SecureRandom } from './secure-random.js';
import { RubyNiceRegexp as Regexp } from './regexp.js';
import { Shellwords } from './shellwords.js';
import { Base64 } from './base64.js';
import { Digest } from './digest.js';
import { RubyNiceRange as Range } from './range.js';
import { Pathname } from './pathname.js';
import { CSV } from './csv.js';
import { Tempfile } from './tempfile.js';
import { Process } from './process.js';
import { CGI } from './cgi.js';
import { URI } from './uri.js';
import { IPAddr } from './ipaddr.js';
import { Zlib } from './zlib.js';
import { StringIO } from './stringio.js';
import { Benchmark } from './benchmark.js';
import { Logger } from './logger.js';
import { StringScanner } from './string-scanner.js';

declare class RubyNiceRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Dir: typeof Dir;
    static Env: typeof Env;
    static File: typeof File;
    static FileUtils: typeof FileUtils;
    static Math: typeof Math;
    static System: typeof System;
    static SecureRandom: typeof SecureRandom;
    static Regexp: typeof Regexp;
    static Shellwords: typeof Shellwords;
    static Base64: typeof Base64;
    static Digest: typeof Digest;
    static Range: typeof Range;
    static Pathname: typeof Pathname;
    static CSV: typeof CSV;
    static Tempfile: typeof Tempfile;
    static Process: typeof Process;
    static CGI: typeof CGI;
    static URI: typeof URI;
    static IPAddr: typeof IPAddr;
    static Zlib: typeof Zlib;
    static StringIO: typeof StringIO;
    static Benchmark: typeof Benchmark;
    static Logger: typeof Logger;
    static StringScanner: typeof StringScanner;
}

export default RubyNiceRoot;
export {
    RubyNiceRoot as RubyNice,
    Dir,
    Env,
    File,
    FileUtils,
    Math,
    System,
    SecureRandom,
    Regexp,
    Shellwords,
    Base64,
    Digest,
    Range,
    Pathname,
    CSV,
    Tempfile,
    Process,
    CGI,
    URI,
    IPAddr,
    Zlib,
    StringIO,
    Benchmark,
    Logger,
    StringScanner,
};
