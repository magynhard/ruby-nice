//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    // include all monkey patches
    require('./array');
    require('./object');
    require('./string');
    require('./number');
    require('./date');
    require('./set');
    module.exports = RubyNice;
    // reassign workaround for default require (backward compatibility)
    exports = module.exports;
    exports.RubyNice = RubyNice;
    exports.Dir = require('./dir');
    exports.Env = require('./env');
    exports.File = require('./file');
    exports.FileUtils = require('./file-utils');
    exports.Math = require('./math');
    exports.System = require('./system');
    exports.SecureRandom = require('./secure-random');
    exports.Regexp = require('./regexp');
    exports.Shellwords = require('./shellwords');
    exports.Base64 = require('./base64');
    exports.Digest = require('./digest');
    exports.Range = require('./range');
    exports.Pathname = require('./pathname');
    exports.CSV = require('./csv');
    exports.Tempfile = require('./tempfile');
    exports.Process = require('./process');
    exports.CGI = require('./cgi');
    exports.URI = require('./uri');
    exports.IPAddr = require('./ipaddr');
    exports.Zlib = require('./zlib');
    exports.StringIO = require('./stringio');
    exports.Benchmark = require('./benchmark');
    exports.Logger = require('./logger');
    exports.StringScanner = require('./string-scanner');
}
//<!-- /MODULE -->//
