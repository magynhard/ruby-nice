import './array.js';
import './object.js';
import './string.js';
import './number.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { Dir } from './dir.js';
import { Env } from './env.js';
import { File } from './file.js';
import { FileUtils } from './file-utils.js';
import { RubyNiceMath as Math } from './math.js';
import { System } from './system.js';

declare class RubyNiceRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Dir: typeof Dir;
    static Env: typeof Env;
    static File: typeof File;
    static FileUtils: typeof FileUtils;
    static Math: typeof Math;
    static System: typeof System;
}

export default RubyNiceRoot;
export { RubyNiceRoot as RubyNice, Dir, Env, File, FileUtils, Math, System };
