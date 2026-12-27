//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    // include browser-safe monkey patches
    require('./array');
    require('./object');
    require('./string');
    require('./number');
    var RubyNiceMath = require('./math');
    module.exports = RubyNice;
    // reassign workaround for default require (backward compatibility)
    exports = module.exports;
    exports.RubyNice = RubyNice;
    exports.Math = RubyNiceMath;
}
//<!-- /MODULE -->//
