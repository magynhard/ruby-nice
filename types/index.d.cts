import './array.js';
import './object.js';
import './string.js';
import './number.js';
import { RubyNiceClass } from './ruby-nice-class.js';
import { Dir as DirClass } from './dir.js';
import { Env as EnvClass } from './env.js';
import { File as FileClass } from './file.js';
import { FileUtils as FileUtilsClass } from './file-utils.js';
import { RubyNiceMath as MathClass } from './math.js';
import { System as SystemClass } from './system.js';

declare class RubyNiceRoot extends RubyNiceClass {
    static RubyNice: typeof RubyNiceClass;
    static Dir: typeof DirClass;
    static Env: typeof EnvClass;
    static File: typeof FileClass;
    static FileUtils: typeof FileUtilsClass;
    static Math: typeof MathClass;
    static System: typeof SystemClass;
}

declare namespace RubyNiceRoot {
    export type RubyNice = RubyNiceClass;
    export type Dir = DirClass;
    export type Env = EnvClass;
    export type File = FileClass;
    export type FileUtils = FileUtilsClass;
    export type Math = MathClass;
    export type System = SystemClass;
}

export = RubyNiceRoot;
