//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    // include browser-safe monkey patches
    require('./array');
    require('./object');
    require('./string');
    require('./number');
    require('./date');
    require('./set');
    var RubyNiceMath = require('./math');
    var RubyNiceRegexp = require('./regexp');
    var SecureRandom = require('./secure-random');
    var Shellwords = require('./shellwords');
    var Base64 = require('./base64');
    var RubyNiceRange = require('./range');
    var CSV = require('./csv');
    var CGI = require('./cgi');
    var URI = require('./uri');
    var IPAddr = require('./ipaddr');
    var StringIO = require('./stringio');
    var Benchmark = require('./benchmark');
    var Logger = require('./logger');
    var StringScanner = require('./string-scanner');
    module.exports = RubyNice;
    // reassign workaround for default require (backward compatibility)
    exports = module.exports;
    exports.RubyNice = RubyNice;
    exports.Math = RubyNiceMath;
    exports.Regexp = RubyNiceRegexp;
    exports.SecureRandom = SecureRandom;
    exports.Shellwords = Shellwords;
    exports.Base64 = Base64;
    exports.Range = RubyNiceRange;
    exports.CSV = CSV;
    exports.CGI = CGI;
    exports.URI = URI;
    exports.IPAddr = IPAddr;
    exports.StringIO = StringIO;
    exports.Benchmark = Benchmark;
    exports.Logger = Logger;
    exports.StringScanner = StringScanner;
}
//<!-- /MODULE -->//
