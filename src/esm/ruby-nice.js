/**
 * ESM (ECMA Script Module) wrapper for CJS (Common JS)
 */
import cRubyNice from '../ruby-nice/ruby-nice-class.js';

import '../ruby-nice/array.js';
import '../ruby-nice/object.js';
import '../ruby-nice/string.js';
import '../ruby-nice/number.js';
import '../ruby-nice/date.js';
import '../ruby-nice/set.js';

import cDir from '../ruby-nice/dir.js';
import cEnv from '../ruby-nice/env.js';
import cFile from '../ruby-nice/file.js';
import cFileUtils from '../ruby-nice/file-utils.js';
import cMath from '../ruby-nice/math.js';
import cSystem from '../ruby-nice/system.js';
import cSecureRandom from '../ruby-nice/secure-random.js';
import cRegexp from '../ruby-nice/regexp.js';
import cShellwords from '../ruby-nice/shellwords.js';
import cBase64 from '../ruby-nice/base64.js';
import cDigest from '../ruby-nice/digest.js';
import cRange from '../ruby-nice/range.js';
import cPathname from '../ruby-nice/pathname.js';
import cCSV from '../ruby-nice/csv.js';
import cTempfile from '../ruby-nice/tempfile.js';
import cProcess from '../ruby-nice/process.js';
import cCGI from '../ruby-nice/cgi.js';
import cURI from '../ruby-nice/uri.js';
import cIPAddr from '../ruby-nice/ipaddr.js';
import cZlib from '../ruby-nice/zlib.js';
import cStringIO from '../ruby-nice/stringio.js';
import cBenchmark from '../ruby-nice/benchmark.js';
import cLogger from '../ruby-nice/logger.js';
import cStringScanner from '../ruby-nice/string-scanner.js';

export default cRubyNice;
export const RubyNice = cRubyNice;

export const Dir = cDir;
export const Env = cEnv;
export const File = cFile;
export const FileUtils = cFileUtils;
export const Math = cMath;
export const System = cSystem;
export const SecureRandom = cSecureRandom;
export const Regexp = cRegexp;
export const Shellwords = cShellwords;
export const Base64 = cBase64;
export const Digest = cDigest;
export const Range = cRange;
export const Pathname = cPathname;
export const CSV = cCSV;
export const Tempfile = cTempfile;
export const Process = cProcess;
export const CGI = cCGI;
export const URI = cURI;
export const IPAddr = cIPAddr;
export const Zlib = cZlib;
export const StringIO = cStringIO;
export const Benchmark = cBenchmark;
export const Logger = cLogger;
export const StringScanner = cStringScanner;
