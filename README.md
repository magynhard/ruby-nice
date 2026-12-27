# ruby-nice

[![npm package](https://img.shields.io/npm/v/ruby-nice?color=default&style=plastic&logo=npm&logoColor=red)](https://www.npmjs.com/package/ruby-nice)
[![GitHub release (latest by date)](https://img.shields.io/github/v/release/magynhard/ruby-nice?color=default&label=browser&logo=javascript&style=plastic)](https://github.com/magynhard/ruby-nice/releases)
![downloads](https://img.shields.io/npm/dt/ruby-nice?color=blue&style=plastic)
[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg?style=plastic&logo=mit)](LICENSE)

> The nice javascript library to rubynize your javascript to be a happy programmer again.

This library is mainly intended for those who are familiar with programming 
with Ruby and miss some convenience features in Javascript. It's time to be happy again!

On the one hand it contains extensions and patches for core classes (e.g. String), 
on the other hand it provides (extended) wrapper classes in Ruby style, 
e.g. `File` with `File.write()`.

It is available for the browser as well as for NodeJS.

Browser version might be behind npm version, if there were only node related updates, e.g. file system access.

Search terms:

```
ruby for javascript, ruby methods for javascript, ruby functions for javascript
```

# Table of contents

* [Usage](#usage)
* [Installation](#installation)
    * [NodeJS](#installation_node_js)
    * [Browser](#installation_browser)
* [Documentation](#documentation)
* [Contributing](#contributing)

<a name="usage"></a>

## Usage

### JavaScript method naming of the Ruby ports

The javascript method names are ported to a javascript equivalent by the following rules and always written
in `camelCase`:

| Description                                                                                                                                                                                            | Ruby code                                     | JavaScript code                                 |
|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------|-------------------------------------------------|
| Question mark methods are ported to `isMethod`                                                                                                                                                         | `File.exist?`<br>`File.directory?`            | `File.isExisting()`<br>`File.isDirectory()`     | 
| Getters are ported to getMethod `getMethod`                                                                                                                                                            | `File.basename`                               | `File.getBasename()`                            | 
| Verbs and transformation methods starting with 'to' are only ported to `camelCase`                                                                                                                     | `MyClass.destroy_object`<br>`MyClass.to_hash` | `MyClass.destroyObject()`<br>`MyClass.toHash()` | 
| Loops should start with `for`, but they would collide with java script methods, e.g. forEach()<br>In cases of collissions, the orignal ruby name remains if possible. Some other cases have new names. | `[].each` / `[].each_with_index`              | `[1,2,3].eachWithIndex()`                       | 
| Bang methods mutating in place (`Array` and plain `Object` only) | `[1, nil].compact!` | `[1, null].compactBang()` |

In addition to idiomatic `camelCase` methods, patched JS built-ins (`Array.prototype`, `Object.prototype`, `String.prototype`, `Number.prototype`, `Date.prototype`, `Set.prototype`, `RegExp.prototype`, and hybrid `globalThis.Math` / `globalThis.RegExp`) always register a 1:1 Ruby mirror prefixed with `rb_<snake_case>` (`?` &rarr; `__q`, `!` &rarr; `__b`), e.g. `rb_each_with_index()`, `rb_empty__q()`, `rb_compact__b()`, `Math.rb_log()`, and `RegExp.rb_escape()`. Native JS methods are never overwritten; colliding Ruby methods (such as `Array#rb_reverse`, `Array#rb_sort`, `String#rb_split`, `Date#rb_year`, `Set#rb_union`) are exposed via their `rb_*` mirrors, while `RubyNice.*` classes (`File`, `Dir`, `FileUtils`, `Env`, `System`, `RubyNice.Math`, `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `Digest`, `RubyNice.Range`, `Pathname`, `CSV`, `Tempfile`, `Process`) expose pure `camelCase` methods only (zero `rb_` aliases, with instantiable classes supporting both `new ClassName(...)` and `ClassName.new(...)`).

### TypeScript support

Full TypeScript declarations (`.d.ts` / `.d.mts` / `.d.cts`) are included for both root (`ruby-nice`) and subpath (`ruby-nice/file`, `ruby-nice/math`, `ruby-nice/array`, etc.) imports across ESM, CommonJS, and bundler resolutions, including global prototype augmentations for World 1 patches (direct `camelCase` and `rb_*` mirrors) and all World 2 `RubyNice.*` static classes.

### Usage example

```js
// -- node js CommonJS --
require('ruby-nice/array'); // only monkey patch arrays
require('ruby-nice/string'); // only monkey patch strings
require('ruby-nice'); // requiring from 'ruby-nice' will implicitely load all monkey patches at once
const File = require('ruby-nice/file'); // load this ported ruby class only
// or named import (will also implicitely load all monkey patches)
const { File } = require('ruby-nice'); // load ported ruby class

// -- node js ESM modules --
import { RubyNice } from  'ruby-nice'; // requiring from 'ruby-nice' will implicitely load all monkey patches at once
import { File } from 'ruby-nice'; // load ported ruby class (will also implicitely load all monkey patches)
import File from 'ruby-nice/file'; // load this ported ruby class only


// -- browser --
<script type="text/javascript" src="js/lib/ruby-nice.bundle.js"></script>



// -- code samples --
        
"hELLO".capitalize() // capitalize a string
// => "Hello"

"a1b2".scan(/\d/) // match pattern in a string
// => ['1', '2']

"  hello  ".strip() // strip ASCII whitespace
// => "hello"
        
    
[1,2,3].getSample() // get random element of an Array
// => 3

[1, null, 2, 1].compact().uniq() // remove null/undefined and deduplicate
// => [1, 2]

{ a: 1, b: null, c: 3 }.compactObject().sliceObject('a', 'c') // compact and slice plain object
// => { a: 1, c: 3 }

        
// iterate array       
['dog','house','mouse'].eachWithIndex((val, i) => {
   console.log(i + ':' + val); 
});
// => 0:dog
// => 1:house
// => 2:mouse


// iterate object
{ peter: { role: "admin" }, sam: { role: "dev" } }.eachWithIndex((key, val, i) => {
   console.log(key + " has the role: " + val.role); 
});
// => peter has the role admin
// => sam has the role dev


// use map() on object
{ a: 1, b: 2}.mapObject((key, value, index) => {
    return value;
})
// => [1,2]
    

// times loop
(5).timesWithIndex((i) => {
   console.log("iteration " + i); 
});


// read text file
const content = File.read("/home/user/document.txt");

// write text file
File.write("/home/user/document.txt", "some content");




```

<a name="installation"></a>

## Installation

### NodeJS

Requires Node.js ≥ 22.

You can either use npm or yarn to install ruby-nice.

#### yarn

In your project root directory execute the following command:

```bash
yarn add ruby-nice
```

### npm

In your project root directory execute the following command:

```bash
npm install ruby-nice
```

### Browser

The browser build contains the core prototype patches (`Array`, `Object`, `String`, `Number`, `Date`, `Set`, `RegExp`, and hybrid-patched `Math` / `RegExp`) plus the browser-safe `RubyNice.*` classes (`RubyNice.Math`, `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `RubyNice.Range`, and in-memory `CSV`) and `RubyNice` environment helpers. `File`, `Dir`, `FileUtils`, `Env`, `System`, `Digest`, `Pathname`, `Tempfile`, and `Process` (as well as `CSV` file-I/O methods) are Node.js-only. Minified builds target ES2020 (no ES5 transpilation).

When using a bundler (e.g. Vite, webpack, esbuild, Rollup) with browser conditions enabled, `import 'ruby-nice'` automatically resolves via the `"browser"` export condition to the browser-safe entry point (`RubyNice` + browser-safe `RubyNice.*` classes + core prototype patches, without Node built-ins).

For direct `<script>` usage, download the latest [release on Github](https://github.com/magynhard/ruby-nice/releases) or use the files in `dist/` (`ruby-nice.js`, `ruby-nice.min.js`, `ruby-nice.bundle.js`, `ruby-nice.bundle.min.js`):

```html

<script type="text/javascript" src="js/lib/ruby-nice.bundle.js"></script>
```

#### Bundle releases
As `ruby-nice` depends on [Typifier](https://github.com/magynhard/typifier), there is also a bundle release called `ruby-nice.bundle.js` where the latter is included. If you already use [Typifier](https://github.com/magynhard/typifier) separately, use the default version `ruby-nice.js` without included dependencies. If you don't know what you should use, use the bundled release!

#### Minified releases
If you prefer minified builds, use the `*.min.js` version. Be aware that they do not contain any javascript documentation that may be very useful when working with a powerful IDE.

<a name="documentation"></a>

## Documentation

### Feature set

* Core prototype patches & `rb_<snake_case>` mirrors (`Array`, `Object` with shallow `mapObject`/`filterObject`, `String`, `Number` with 100% portable `Float`/`Integer`, `Date` (`Time`/`Date`), `Set`, hybrid `Math`, hybrid `RegExp`)
* Browser-safe `RubyNice.*` classes (`RubyNice.Math`, `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `RubyNice.Range`, in-memory `CSV`)
* Node.js-only `RubyNice.*` static and instantiable classes (`Dir`, `Env`, `File`, `FileUtils`, `System`, `Digest`, `Pathname`, `Tempfile`, `Process`, plus `CSV` file-I/O methods)
* TypeScript `.d.ts` / `.d.mts` / `.d.cts` definitions and browser bundler `"browser"` export condition
* Classes
    * [Array](doc/array.jsdoc.md)
    * [Base64](doc/base64.jsdoc.md)
    * [CSV](doc/csv.jsdoc.md)
    * [Date](doc/date.jsdoc.md)
    * [Digest](doc/digest.jsdoc.md)
    * [Dir](doc/dir.jsdoc.md)
    * [Env](doc/env.jsdoc.md)
    * [File](doc/file.jsdoc.md)
    * [FileUtils](doc/file-utils.jsdoc.md)
    * [Math](doc/math.jsdoc.md)
    * [Number](doc/number.jsdoc.md)
    * [Object](doc/object.jsdoc.md)
    * [Pathname](doc/pathname.jsdoc.md)
    * [Process](doc/process.jsdoc.md)
    * [Range](doc/range.jsdoc.md)
    * [Regexp](doc/regexp.jsdoc.md)
    * [RubyNice](doc/ruby-nice.jsdoc.md)
    * [SecureRandom](doc/secure-random.jsdoc.md)
    * [Set](doc/set.jsdoc.md)
    * [Shellwords](doc/shellwords.jsdoc.md)
    * [String](doc/string.jsdoc.md)
    * [System](doc/system.jsdoc.md)
    * [Tempfile](doc/tempfile.jsdoc.md)
* [Ruby 4.0 Coverage Matrix](doc/coverage/README.md)
* [Changelog](CHANGELOG.md)

<a name="contributing"></a>

## Contributing

Bug reports and pull requests are welcome on GitHub at https://github.com/magynhard/ruby-nice. This project is intended
to be a safe, welcoming space for collaboration, and contributors are expected to adhere to
the [Contributor Covenant](http://contributor-covenant.org) code of conduct.

