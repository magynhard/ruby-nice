<a name="Logger"></a>

## Logger
Simple logging utility mirroring Ruby 4.0 `Logger`.

Works in both Node.js and browser environments for console, `{ write(str) }` streams
(including `RubyNice.StringIO`), or `null` (silent). File-path destinations require Node.js
and guard via `RubyNice.ensureRunningInNodeJs()`.
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-c-new  

* [Logger](#Logger)
    * [new Logger([logdev], [options])](#new_Logger_new)
    * _instance_
        * [.getLevel()](#Logger+getLevel) &rarr; <code>number</code>
        * [.setLevel(level)](#Logger+setLevel)
        * [.getSevThreshold()](#Logger+getSevThreshold) &rarr; <code>number</code>
        * [.setSevThreshold(level)](#Logger+setSevThreshold)
        * [.getProgname()](#Logger+getProgname) &rarr; <code>string</code> \| <code>null</code>
        * [.setProgname(name)](#Logger+setProgname)
        * [.getDatetimeFormat()](#Logger+getDatetimeFormat) &rarr; <code>string</code> \| <code>null</code>
        * [.setDatetimeFormat(fmt)](#Logger+setDatetimeFormat)
        * [.getFormatter()](#Logger+getFormatter) &rarr; <code>function</code> \| <code>null</code>
        * [.setFormatter(fn)](#Logger+setFormatter)
        * [.isDebug()](#Logger+isDebug) &rarr; <code>boolean</code>
        * [.isInfo()](#Logger+isInfo) &rarr; <code>boolean</code>
        * [.isWarn()](#Logger+isWarn) &rarr; <code>boolean</code>
        * [.isError()](#Logger+isError) &rarr; <code>boolean</code>
        * [.isFatal()](#Logger+isFatal) &rarr; <code>boolean</code>
        * [.debugBang()](#Logger+debugBang) &rarr; <code>number</code>
        * [.infoBang()](#Logger+infoBang) &rarr; <code>number</code>
        * [.warnBang()](#Logger+warnBang) &rarr; <code>number</code>
        * [.errorBang()](#Logger+errorBang) &rarr; <code>number</code>
        * [.fatalBang()](#Logger+fatalBang) &rarr; <code>number</code>
        * [.add(severity, [message], [progname], [fn])](#Logger+add) &rarr; <code>boolean</code>
        * [.log()](#Logger+log)
        * [.append(msg)](#Logger+append) &rarr; <code>number</code> \| <code>null</code>
        * [.debug()](#Logger+debug)
        * [.info()](#Logger+info)
        * [.warn()](#Logger+warn)
        * [.error()](#Logger+error)
        * [.fatal()](#Logger+fatal)
        * [.unknown()](#Logger+unknown)
        * [.withLevel(temp_level, fn)](#Logger+withLevel) &rarr; <code>any</code>
        * [.reopen([logdev])](#Logger+reopen) &rarr; [<code>Logger</code>](#Logger)
        * [.close()](#Logger+close) &rarr; <code>null</code>
    * _static_
        * [.new([logdev], [options])](#Logger.new) &rarr; [<code>Logger</code>](#Logger)

<a name="new_Logger_new"></a>

### new Logger([logdev], [options])
Creates a new `Logger` writing to `logdev`.


| Param | Type | Default |
| --- | --- | --- |
| [logdev] | <code>string</code> \| <code>null</code> \| <code>Object</code> | <code>&quot;&#x27;stdout&#x27;&quot;</code> | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.level] | <code>number</code> \| <code>string</code> | <code>Logger.DEBUG</code> | 
| [options.progname] | <code>string</code> \| <code>null</code> | <code>null</code> | 
| [options.datetime_format] | <code>string</code> \| <code>null</code> | <code>null</code> | 
| [options.formatter] | <code>function</code> \| <code>null</code> | <code></code> | 


**Example**
```js
const log = RubyNice.Logger.new({ write: (s) => console.log(s) }, { level: 'INFO', progname: 'app' });
log.info('started');
```
<a name="Logger+getLevel"></a>

### logger.getLevel() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-level  
<a name="Logger+setLevel"></a>

### logger.setLevel(level)
**Kind**: instance method of [<code>Logger</code>](#Logger)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>number</code> \| <code>string</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-level-3D |

<a name="Logger+getSevThreshold"></a>

### logger.getSevThreshold() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-sev_threshold  
<a name="Logger+setSevThreshold"></a>

### logger.setSevThreshold(level)
**Kind**: instance method of [<code>Logger</code>](#Logger)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>number</code> \| <code>string</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-sev_threshold-3D |

<a name="Logger+getProgname"></a>

### logger.getProgname() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>string</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-progname  
<a name="Logger+setProgname"></a>

### logger.setProgname(name)
**Kind**: instance method of [<code>Logger</code>](#Logger)  

| Param | Type | Description |
| --- | --- | --- |
| name | <code>string</code> \| <code>null</code> | @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-progname-3D |

<a name="Logger+getDatetimeFormat"></a>

### logger.getDatetimeFormat() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>string</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-datetime_format  
<a name="Logger+setDatetimeFormat"></a>

### logger.setDatetimeFormat(fmt)
**Kind**: instance method of [<code>Logger</code>](#Logger)  

| Param | Type | Description |
| --- | --- | --- |
| fmt | <code>string</code> \| <code>null</code> | @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-datetime_format-3D |

<a name="Logger+getFormatter"></a>

### logger.getFormatter() &rarr; <code>function</code> \| <code>null</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>function</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-formatter  
<a name="Logger+setFormatter"></a>

### logger.setFormatter(fn)
**Kind**: instance method of [<code>Logger</code>](#Logger)  

| Param | Type | Description |
| --- | --- | --- |
| fn | <code>function</code> \| <code>null</code> | @returns {Function|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-formatter-3D |

<a name="Logger+isDebug"></a>

### logger.isDebug() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug-3F  
<a name="Logger+isInfo"></a>

### logger.isInfo() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info-3F  
<a name="Logger+isWarn"></a>

### logger.isWarn() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn-3F  
<a name="Logger+isError"></a>

### logger.isError() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error-3F  
<a name="Logger+isFatal"></a>

### logger.isFatal() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal-3F  
<a name="Logger+debugBang"></a>

### logger.debugBang() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug-21  
<a name="Logger+infoBang"></a>

### logger.infoBang() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info-21  
<a name="Logger+warnBang"></a>

### logger.warnBang() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn-21  
<a name="Logger+errorBang"></a>

### logger.errorBang() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error-21  
<a name="Logger+fatalBang"></a>

### logger.fatalBang() &rarr; <code>number</code>
**Kind**: instance method of [<code>Logger</code>](#Logger)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal-21  
<a name="Logger+add"></a>

### logger.add(severity, [message], [progname], [fn]) &rarr; <code>boolean</code>
Logs a message if `severity` meets the current threshold.
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-add  

| Param | Type |
| --- | --- |
| severity | <code>number</code> \| <code>string</code> \| <code>null</code> | 
| [message] | <code>any</code> | 
| [progname] | <code>string</code> \| <code>null</code> | 
| [fn] | <code>function</code> | 

<a name="Logger+log"></a>

### logger.log()
Alias for `add()`.
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-log  
<a name="Logger+append"></a>

### logger.append(msg) &rarr; <code>number</code> \| <code>null</code>
Writes a raw message directly to the log device (mirrors `Logger#<<`).

| Param | Type |
| --- | --- |
| msg | <code>string</code> | 

<a name="Logger+debug"></a>

### logger.debug()
**Kind**: instance method of [<code>Logger</code>](#Logger)  
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug  
<a name="Logger+info"></a>

### logger.info()
**Kind**: instance method of [<code>Logger</code>](#Logger)  
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info  
<a name="Logger+warn"></a>

### logger.warn()
**Kind**: instance method of [<code>Logger</code>](#Logger)  
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn  
<a name="Logger+error"></a>

### logger.error()
**Kind**: instance method of [<code>Logger</code>](#Logger)  
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error  
<a name="Logger+fatal"></a>

### logger.fatal()
**Kind**: instance method of [<code>Logger</code>](#Logger)  
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal  
<a name="Logger+unknown"></a>

### logger.unknown()
**Kind**: instance method of [<code>Logger</code>](#Logger)  
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-unknown  
<a name="Logger+withLevel"></a>

### logger.withLevel(temp_level, fn) &rarr; <code>any</code>
Temporarily changes the log level for the duration of `fn()`, restoring it in `finally`.
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-with_level  

| Param | Type |
| --- | --- |
| temp_level | <code>number</code> \| <code>string</code> | 
| fn | <code>function</code> | 

<a name="Logger+reopen"></a>

### logger.reopen([logdev]) &rarr; [<code>Logger</code>](#Logger)
Reopens the logger against a new or existing log device.
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-reopen  

| Param | Type |
| --- | --- |
| [logdev] | <code>string</code> \| <code>null</code> \| <code>Object</code> | 

<a name="Logger+close"></a>

### logger.close() &rarr; <code>null</code>
Closes the logger so subsequent writes are ignored.
**See**: https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-close  
<a name="Logger.new"></a>

### Logger.new([logdev], [options]) &rarr; [<code>Logger</code>](#Logger)
Ruby-idiomatic factory alias for `new RubyNice.Logger(...)`.

| Param | Type | Default |
| --- | --- | --- |
| [logdev] | <code>string</code> \| <code>null</code> \| <code>Object</code> | <code>&quot;&#x27;stdout&#x27;&quot;</code> | 
| [options] | <code>Object</code> | <code>{}</code> | 

