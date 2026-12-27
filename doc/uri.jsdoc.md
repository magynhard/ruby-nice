<a name="URI"></a>

## URI
URI parsing, manipulation, and encoding utilities mirroring Ruby 4.0 `URI` and `URI::Generic`.

Works in both Node.js and browser environments with zero runtime dependencies.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-c-new  

* [URI](#URI)
    * [new URI(components)](#new_URI_new)
    * _instance_
        * [.getScheme()](#URI+getScheme) &rarr; <code>string</code> \| <code>null</code>
        * [.setScheme(val)](#URI+setScheme) &rarr; <code>string</code> \| <code>null</code>
        * [.getUserinfo()](#URI+getUserinfo) &rarr; <code>string</code> \| <code>null</code>
        * [.setUserinfo(val)](#URI+setUserinfo) &rarr; <code>string</code> \| <code>null</code>
        * [.getUser()](#URI+getUser) &rarr; <code>string</code> \| <code>null</code>
        * [.setUser(val)](#URI+setUser) &rarr; <code>string</code> \| <code>null</code>
        * [.getDecodedUser()](#URI+getDecodedUser) &rarr; <code>string</code> \| <code>null</code>
        * [.getPassword()](#URI+getPassword) &rarr; <code>string</code> \| <code>null</code>
        * [.setPassword(val)](#URI+setPassword) &rarr; <code>string</code> \| <code>null</code>
        * [.getDecodedPassword()](#URI+getDecodedPassword) &rarr; <code>string</code> \| <code>null</code>
        * [.getHost()](#URI+getHost) &rarr; <code>string</code> \| <code>null</code>
        * [.setHost(val)](#URI+setHost) &rarr; <code>string</code> \| <code>null</code>
        * [.getHostname()](#URI+getHostname) &rarr; <code>string</code> \| <code>null</code>
        * [.setHostname(val)](#URI+setHostname) &rarr; <code>string</code> \| <code>null</code>
        * [.getPort()](#URI+getPort) &rarr; <code>number</code> \| <code>null</code>
        * [.setPort(val)](#URI+setPort) &rarr; <code>number</code> \| <code>null</code>
        * [.getDefaultPort()](#URI+getDefaultPort) &rarr; <code>number</code> \| <code>null</code>
        * [.getRegistry()](#URI+getRegistry) &rarr; <code>string</code> \| <code>null</code>
        * [.setRegistry(val)](#URI+setRegistry) &rarr; <code>string</code> \| <code>null</code>
        * [.getPath()](#URI+getPath) &rarr; <code>string</code> \| <code>null</code>
        * [.setPath(val)](#URI+setPath) &rarr; <code>string</code> \| <code>null</code>
        * [.getOpaque()](#URI+getOpaque) &rarr; <code>string</code> \| <code>null</code>
        * [.setOpaque(val)](#URI+setOpaque) &rarr; <code>string</code> \| <code>null</code>
        * [.getQuery()](#URI+getQuery) &rarr; <code>string</code> \| <code>null</code>
        * [.setQuery(val)](#URI+setQuery) &rarr; <code>string</code> \| <code>null</code>
        * [.getFragment()](#URI+getFragment) &rarr; <code>string</code> \| <code>null</code>
        * [.setFragment(val)](#URI+setFragment) &rarr; <code>string</code> \| <code>null</code>
        * [.getAuthority()](#URI+getAuthority) &rarr; <code>string</code> \| <code>null</code>
        * [.getComponent()](#URI+getComponent) &rarr; <code>Array.&lt;string&gt;</code>
        * [.isAbsolute()](#URI+isAbsolute) &rarr; <code>boolean</code>
        * [.absolute()](#URI+absolute) &rarr; <code>boolean</code>
        * [.isRelative()](#URI+isRelative) &rarr; <code>boolean</code>
        * [.isHierarchical()](#URI+isHierarchical) &rarr; <code>boolean</code>
        * [.merge(other)](#URI+merge) &rarr; [<code>URI</code>](#URI)
        * [.mergeBang(other)](#URI+mergeBang) &rarr; [<code>URI</code>](#URI)
        * [.normalize()](#URI+normalize) &rarr; [<code>URI</code>](#URI)
        * [.normalizeBang()](#URI+normalizeBang) &rarr; [<code>URI</code>](#URI)
        * [.routeFrom(src)](#URI+routeFrom) &rarr; [<code>URI</code>](#URI)
        * [.routeTo(dst)](#URI+routeTo) &rarr; [<code>URI</code>](#URI)
        * [.select(...components)](#URI+select) &rarr; <code>Array.&lt;(string\|number\|null)&gt;</code>
        * [.isEqual(other)](#URI+isEqual) &rarr; <code>boolean</code>
        * [.toS()](#URI+toS) &rarr; <code>string</code>
        * [.toStr()](#URI+toStr) &rarr; <code>string</code>
    * _static_
        * [.new([components])](#URI.new) &rarr; [<code>URI</code>](#URI)
        * [.for(components)](#URI.for) &rarr; [<code>URI</code>](#URI)
        * [.split(str)](#URI.split) &rarr; <code>Array.&lt;(string\|null)&gt;</code>
        * [.parse(str)](#URI.parse) &rarr; [<code>URI</code>](#URI)
        * [.join(...uris)](#URI.join) &rarr; [<code>URI</code>](#URI)
        * [.encodeWwwForm(enum_or_obj)](#URI.encodeWwwForm) &rarr; <code>string</code>
        * [.decodeWwwForm(str)](#URI.decodeWwwForm) &rarr; <code>Array.&lt;Array.&lt;string&gt;&gt;</code>
        * [.encodeWwwFormComponent(str)](#URI.encodeWwwFormComponent) &rarr; <code>string</code>
        * [.decodeWwwFormComponent(str)](#URI.decodeWwwFormComponent) &rarr; <code>string</code>
        * [.encodeUriComponent(str)](#URI.encodeUriComponent) &rarr; <code>string</code>
        * [.decodeUriComponent(str)](#URI.decodeUriComponent) &rarr; <code>string</code>
        * [.extract(str, [schemes])](#URI.extract) &rarr; <code>Array.&lt;string&gt;</code>
        * [.regexp([schemes])](#URI.regexp) &rarr; <code>RegExp</code>
        * [.schemeList()](#URI.schemeList) &rarr; <code>Object.&lt;string, function()&gt;</code>
        * [.getEncoding()](#URI.getEncoding) &rarr; <code>string</code>

<a name="new_URI_new"></a>

### new URI(components)
Creates a new `URI` instance from a component object or URI string.


| Param | Type |
| --- | --- |
| components | <code>string</code> \| <code>Object</code> | 


**Example**
```js
const u = new RubyNice.URI({ scheme: 'https', host: 'example.com', path: '/a' });
u.toS(); // => 'https://example.com/a'
```
<a name="URI+getScheme"></a>

### urI.getScheme() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-scheme  
<a name="URI+setScheme"></a>

### urI.setScheme(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-scheme-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getUserinfo"></a>

### urI.getUserinfo() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-userinfo  
<a name="URI+setUserinfo"></a>

### urI.setUserinfo(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-userinfo-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getUser"></a>

### urI.getUser() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-user  
<a name="URI+setUser"></a>

### urI.setUser(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-user-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getDecodedUser"></a>

### urI.getDecodedUser() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-decoded_user  
<a name="URI+getPassword"></a>

### urI.getPassword() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-password  
<a name="URI+setPassword"></a>

### urI.setPassword(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-password-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getDecodedPassword"></a>

### urI.getDecodedPassword() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-decoded_password  
<a name="URI+getHost"></a>

### urI.getHost() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-host  
<a name="URI+setHost"></a>

### urI.setHost(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-host-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getHostname"></a>

### urI.getHostname() &rarr; <code>string</code> \| <code>null</code>
Returns host without surrounding brackets for IPv6 literals.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hostname  
<a name="URI+setHostname"></a>

### urI.setHostname(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hostname-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getPort"></a>

### urI.getPort() &rarr; <code>number</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-port  
<a name="URI+setPort"></a>

### urI.setPort(val) &rarr; <code>number</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-port-3D  

| Param | Type |
| --- | --- |
| val | <code>number</code> \| <code>string</code> \| <code>null</code> | 

<a name="URI+getDefaultPort"></a>

### urI.getDefaultPort() &rarr; <code>number</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-default_port  
<a name="URI+getRegistry"></a>

### urI.getRegistry() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-registry  
<a name="URI+setRegistry"></a>

### urI.setRegistry(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-registry-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getPath"></a>

### urI.getPath() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-path  
<a name="URI+setPath"></a>

### urI.setPath(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-path-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getOpaque"></a>

### urI.getOpaque() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-opaque  
<a name="URI+setOpaque"></a>

### urI.setOpaque(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-opaque-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getQuery"></a>

### urI.getQuery() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-query  
<a name="URI+setQuery"></a>

### urI.setQuery(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-query-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getFragment"></a>

### urI.getFragment() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-fragment  
<a name="URI+setFragment"></a>

### urI.setFragment(val) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-fragment-3D  

| Param | Type |
| --- | --- |
| val | <code>string</code> \| <code>null</code> | 

<a name="URI+getAuthority"></a>

### urI.getAuthority() &rarr; <code>string</code> \| <code>null</code>
Returns the authority string (`[userinfo@]host[:port]`), or `null` if absent.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-authority  
<a name="URI+getComponent"></a>

### urI.getComponent() &rarr; <code>Array.&lt;string&gt;</code>
Returns the list of component names for this URI.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-component  
<a name="URI+isAbsolute"></a>

### urI.isAbsolute() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-absolute-3F  
<a name="URI+absolute"></a>

### urI.absolute() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-absolute  
<a name="URI+isRelative"></a>

### urI.isRelative() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-relative-3F  
<a name="URI+isHierarchical"></a>

### urI.isHierarchical() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>URI</code>](#URI)  
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hierarchical-3F  
<a name="URI+merge"></a>

### urI.merge(other) &rarr; [<code>URI</code>](#URI)
Returns a new `URI` resulting from merging `other` onto this URI (RFC 3986).
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-merge  

| Param | Type |
| --- | --- |
| other | <code>string</code> \| [<code>URI</code>](#URI) | 


**Example**
```js
RubyNice.URI.parse('https://example.com/a/b').merge('c?q=1').toS();
// => 'https://example.com/a/c?q=1'
```
<a name="URI+mergeBang"></a>

### urI.mergeBang(other) &rarr; [<code>URI</code>](#URI)
Mutates this URI in place by merging `other`, returning `this`.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-merge-21  

| Param | Type |
| --- | --- |
| other | <code>string</code> \| [<code>URI</code>](#URI) | 

<a name="URI+normalize"></a>

### urI.normalize() &rarr; [<code>URI</code>](#URI)
Returns a normalized copy (lowercased scheme/host, default port stripped, empty path set to `/` when host present).
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-normalize  

**Example**
```js
RubyNice.URI.parse('HTTPS://Example.COM:443').normalize().toS();
// => 'https://example.com/'
```
<a name="URI+normalizeBang"></a>

### urI.normalizeBang() &rarr; [<code>URI</code>](#URI)
Normalizes this URI in place and returns `this`.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-normalize-21  
<a name="URI+routeFrom"></a>

### urI.routeFrom(src) &rarr; [<code>URI</code>](#URI)
Returns a relative `URI` representing the route from `src` to `this`.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-route_from  

| Param | Type |
| --- | --- |
| src | <code>string</code> \| [<code>URI</code>](#URI) | 


**Example**
```js
RubyNice.URI.parse('https://example.com/a/b/c').routeFrom('https://example.com/a/d').toS();
// => 'b/c'
```
<a name="URI+routeTo"></a>

### urI.routeTo(dst) &rarr; [<code>URI</code>](#URI)
Returns a relative `URI` representing the route from `this` to `dst`.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-route_to  

| Param | Type |
| --- | --- |
| dst | <code>string</code> \| [<code>URI</code>](#URI) | 


**Example**
```js
RubyNice.URI.parse('https://example.com/a/d').routeTo('https://example.com/a/b/c').toS();
// => 'b/c'
```
<a name="URI+select"></a>

### urI.select(...components) &rarr; <code>Array.&lt;(string\|number\|null)&gt;</code>
Returns the selected URI component values in order.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-select  

| Param | Type |
| --- | --- |
| ...components | <code>string</code> | 


**Example**
```js
RubyNice.URI.parse('https://example.com/a?x=1').select('scheme', 'host', 'path');
// => ['https', 'example.com', '/a']
```
<a name="URI+isEqual"></a>

### urI.isEqual(other) &rarr; <code>boolean</code>
Compares this URI with another URI for string equality.

| Param | Type |
| --- | --- |
| other | <code>\*</code> | 

<a name="URI+toS"></a>

### urI.toS() &rarr; <code>string</code>
Returns the serialized URI string.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-to_s  
<a name="URI+toStr"></a>

### urI.toStr() &rarr; <code>string</code>
Alias for `toS()`.
**See**: https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-to_str  
<a name="URI.new"></a>

### URI.new([components]) &rarr; [<code>URI</code>](#URI)
Ruby-idiomatic factory alias for `new RubyNice.URI(...)`.

| Param | Type | Default |
| --- | --- | --- |
| [components] | <code>string</code> \| <code>Object</code> | <code>&quot;{}&quot;</code> | 


**Example**
```js
RubyNice.URI.new({ scheme: 'https', host: 'example.com', path: '/api' }).toS();
// => 'https://example.com/api'
```
<a name="URI.for"></a>

### URI.for(components) &rarr; [<code>URI</code>](#URI)
Builds a new `URI` from a component map (alias for `URI.new()`).
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-for  

| Param | Type |
| --- | --- |
| components | <code>Object</code> | 


**Example**
```js
RubyNice.URI.for({ scheme: 'https', host: 'example.com', path: '/x' }).toS();
// => 'https://example.com/x'
```
<a name="URI.split"></a>

### URI.split(str) &rarr; <code>Array.&lt;(string\|null)&gt;</code>
Splits a URI string into the 9-element Ruby `URI.split` tuple:
`[scheme, userinfo, host, port, registry, path, opaque, query, fragment]`.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-split  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.split('http://user:pass@example.com:8080/a/b?k=1#frag');
// => ['http', 'user:pass', 'example.com', '8080', null, '/a/b', null, 'k=1', 'frag']
```
<a name="URI.parse"></a>

### URI.parse(str) &rarr; [<code>URI</code>](#URI)
Parses a URI string and returns a `URI` instance.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-parse  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.parse('https://example.com/a?x=1').getHost(); // => 'example.com'
```
<a name="URI.join"></a>

### URI.join(...uris) &rarr; [<code>URI</code>](#URI)
Joins one or more URI strings or `URI` instances into a single `URI` instance.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-join  

| Param | Type |
| --- | --- |
| ...uris | <code>string</code> \| [<code>URI</code>](#URI) | 


**Example**
```js
RubyNice.URI.join('https://example.com/a/b', '../c', 'd').toS();
// => 'https://example.com/d'
```
<a name="URI.encodeWwwForm"></a>

### URI.encodeWwwForm(enum_or_obj) &rarr; <code>string</code>
Encodes an array of `[key, value]` pairs or a plain object as `application/x-www-form-urlencoded`.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_www_form  

| Param | Type |
| --- | --- |
| enum_or_obj | <code>Array.&lt;Array.&lt;any&gt;&gt;</code> \| <code>Object</code> | 


**Example**
```js
RubyNice.URI.encodeWwwForm([['q', 'ruby nice'], ['tag', 'a'], ['tag', null]]);
// => 'q=ruby+nice&tag=a&tag'
```
<a name="URI.decodeWwwForm"></a>

### URI.decodeWwwForm(str) &rarr; <code>Array.&lt;Array.&lt;string&gt;&gt;</code>
Decodes an `application/x-www-form-urlencoded` string into an array of `[key, value]` tuples.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_www_form  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.decodeWwwForm('q=ruby+nice&flag&tag=a&tag=b');
// => [['q', 'ruby nice'], ['flag', ''], ['tag', 'a'], ['tag', 'b']]
```
<a name="URI.encodeWwwFormComponent"></a>

### URI.encodeWwwFormComponent(str) &rarr; <code>string</code>
Encodes a single `application/x-www-form-urlencoded` component (spaces become `+`, `*` preserved like Ruby).
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_www_form_component  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.encodeWwwFormComponent('a b+c/d*e');
// => 'a+b%2Bc%2Fd*e'
```
<a name="URI.decodeWwwFormComponent"></a>

### URI.decodeWwwFormComponent(str) &rarr; <code>string</code>
Decodes a single `application/x-www-form-urlencoded` component (`+` becomes space).
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_www_form_component  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.decodeWwwFormComponent('a+b%2Bc%2Fd');
// => 'a b+c/d'
```
<a name="URI.encodeUriComponent"></a>

### URI.encodeUriComponent(str) &rarr; <code>string</code>
Percent-encodes a URI component (spaces become `%20`, `*` preserved like Ruby 4.0).
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_uri_component  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.encodeUriComponent('a b+c/d*e');
// => 'a%20b%2Bc%2Fd*e'
```
<a name="URI.decodeUriComponent"></a>

### URI.decodeUriComponent(str) &rarr; <code>string</code>
Decodes a percent-encoded URI component (`+` stays literal).
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_uri_component  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.URI.decodeUriComponent('a%20b%2Bc+e');
// => 'a b+c+e'
```
<a name="URI.extract"></a>

### URI.extract(str, [schemes]) &rarr; <code>Array.&lt;string&gt;</code>
Extracts URI substrings from text, optionally filtered by scheme names.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-extract  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 
| [schemes] | <code>Array.&lt;string&gt;</code> | 


**Example**
```js
RubyNice.URI.extract('see https://a.com and http://b.org/x!', ['http', 'https']);
// => ['https://a.com', 'http://b.org/x!']
```
<a name="URI.regexp"></a>

### URI.regexp([schemes]) &rarr; <code>RegExp</code>
Returns a `RegExp` matching URIs, optionally restricted to the given scheme list.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-regexp  

| Param | Type |
| --- | --- |
| [schemes] | <code>Array.&lt;string&gt;</code> | 


**Example**
```js
RubyNice.URI.regexp(['http', 'https']).test('https://example.com'); // => true
```
<a name="URI.schemeList"></a>

### URI.schemeList() &rarr; <code>Object.&lt;string, function()&gt;</code>
Returns a map of known URI scheme names (upper-case) to `URI`.
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-scheme_list  

**Example**
```js
Object.keys(RubyNice.URI.schemeList()).includes('HTTPS'); // => true
```
<a name="URI.getEncoding"></a>

### URI.getEncoding() &rarr; <code>string</code>
Returns the encoding name used by `URI` (`'UTF-8'`).
**See**: https://docs.ruby-lang.org/en/4.0/URI.html#method-c-get_encoding  

**Example**
```js
RubyNice.URI.getEncoding(); // => 'UTF-8'
```
