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

declare class RubyNiceBrowserRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Math: typeof Math;
    static Regexp: typeof Regexp;
    static SecureRandom: typeof SecureRandom;
    static Shellwords: typeof Shellwords;
    static Base64: typeof Base64;
    static Range: typeof Range;
    static CSV: typeof CSV;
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
};
