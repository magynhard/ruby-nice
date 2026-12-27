import './array.js';
import './object.js';
import './string.js';
import './number.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { RubyNiceMath as MathClass } from './math.js';

declare class RubyNiceBrowserRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Math: typeof MathClass;
}

declare namespace RubyNiceBrowserRoot {
    export type RubyNice = RubyNiceClass;
    export type Math = MathClass;
}

export = RubyNiceBrowserRoot;
