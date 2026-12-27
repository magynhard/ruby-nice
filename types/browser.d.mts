import './array.js';
import './object.js';
import './string.js';
import './number.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { RubyNiceMath as Math } from './math.js';

declare class RubyNiceBrowserRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Math: typeof Math;
}

export default RubyNiceBrowserRoot;
export { RubyNiceBrowserRoot as RubyNice, Math };
