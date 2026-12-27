<a name="RubyNice"></a>

## RubyNice
RubyNice

Rubynize Javascript - add ruby methods and functions to Javascript!

* [RubyNice](#RubyNice)
    * [.ensureRunningInNodeJs()](#RubyNice.ensureRunningInNodeJs)
    * [.getVersion()](#RubyNice.getVersion) &rarr; <code>string</code>
    * [.isRunningInNodeJs()](#RubyNice.isRunningInNodeJs) &rarr; <code>boolean</code>
    * [.isRunningInBrowser()](#RubyNice.isRunningInBrowser) &rarr; <code>boolean</code>
    * [.toRubyMethodName(ruby_name)](#RubyNice.toRubyMethodName) &rarr; <code>string</code>
    * [.definePatchMethod(target, js_name, ruby_names, fn)](#RubyNice.definePatchMethod) &rarr; <code>function</code>

<a name="RubyNice.ensureRunningInNodeJs"></a>

### RubyNice.ensureRunningInNodeJs()
Prevent using a method inside the browser
<a name="RubyNice.getVersion"></a>

### RubyNice.getVersion() &rarr; <code>string</code>
Get the current version of ruby-nice

**Returns**: <code>string</code> - current ruby-nice version  

**Example**
```js
RubyNice.getVersion() // => "0.4.0"
```
<a name="RubyNice.isRunningInNodeJs"></a>

### RubyNice.isRunningInNodeJs() &rarr; <code>boolean</code>
Check if this javascript is running in node js

**Returns**: <code>boolean</code> - true if running inside node js (not browser)  
<a name="RubyNice.isRunningInBrowser"></a>

### RubyNice.isRunningInBrowser() &rarr; <code>boolean</code>
Check if this javascript is running in a browser

**Returns**: <code>boolean</code> - true if running inside browser  
<a name="RubyNice.toRubyMethodName"></a>

### RubyNice.toRubyMethodName(ruby_name) &rarr; <code>string</code>
Convert a Ruby method name to its JavaScript `rb_<snake_case>` mirror name.

Trailing `?` is mapped to `__q` and trailing `!` is mapped to `__b`.

| Param | Type |
| --- | --- |
| ruby_name | <code>string</code> | 


**Example**
```js
RubyNice.toRubyMethodName('each_with_index') // => 'rb_each_with_index'
     RubyNice.toRubyMethodName('empty?') // => 'rb_empty__q'
     RubyNice.toRubyMethodName('compact!') // => 'rb_compact__b'
```
<a name="RubyNice.definePatchMethod"></a>

### RubyNice.definePatchMethod(target, js_name, ruby_names, fn) &rarr; <code>function</code>
Register a Ruby-nice patch method on a built-in prototype or global object.

Direct `camelCase` registration (`js_name`) is guarded by `!Object.prototype.hasOwnProperty.call(target, js_name)`
so native JS methods and pre-existing own properties are never overridden.
Ruby mirror registration (`ruby_names`) registers `rb_<snake_case>` unconditionally with the exact same function reference.

| Param | Type |
| --- | --- |
| target | <code>Object</code> \| <code>function</code> | 
| js_name | <code>string</code> \| <code>null</code> \| <code>undefined</code> | 
| ruby_names | <code>string</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code> \| <code>undefined</code> | 
| fn | <code>function</code> | 


**Example**
```js
RubyNice.definePatchMethod(Array.prototype, 'isEmpty', 'empty?', function isEmpty() {
         return this.length === 0;
     });
```
