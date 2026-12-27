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
};
