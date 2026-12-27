/**
 * Browser-safe ESM (ECMA Script Module) wrapper
 */
import RubyNice, {
    Math as _RubyNiceMath,
    Regexp as _RubyNiceRegexp,
    SecureRandom as _RubyNiceSecureRandom,
    Shellwords as _RubyNiceShellwords,
    Base64 as _RubyNiceBase64,
    Range as _RubyNiceRange,
    CSV as _RubyNiceCSV,
    CGI as _RubyNiceCGI,
    URI as _RubyNiceURI,
    IPAddr as _RubyNiceIPAddr,
    StringIO as _RubyNiceStringIO,
    Benchmark as _RubyNiceBenchmark,
    Logger as _RubyNiceLogger,
    StringScanner as _RubyNiceStringScanner,
} from '../../dist/ruby-nice.bundle.mjs';

export default RubyNice;
export {
    RubyNice,
    _RubyNiceMath as Math,
    _RubyNiceRegexp as Regexp,
    _RubyNiceSecureRandom as SecureRandom,
    _RubyNiceShellwords as Shellwords,
    _RubyNiceBase64 as Base64,
    _RubyNiceRange as Range,
    _RubyNiceCSV as CSV,
    _RubyNiceCGI as CGI,
    _RubyNiceURI as URI,
    _RubyNiceIPAddr as IPAddr,
    _RubyNiceStringIO as StringIO,
    _RubyNiceBenchmark as Benchmark,
    _RubyNiceLogger as Logger,
    _RubyNiceStringScanner as StringScanner,
};
