<a name="IPAddr"></a>

## IPAddr
IPAddr provides IPv4 and IPv6 address manipulation using `BigInt` internally,
mirroring Ruby 4.0 `IPAddr` in both Node.js and browser environments.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new  

* [IPAddr](#IPAddr)
    * [new IPAddr([addr], [family])](#new_IPAddr_new)
    * _instance_
        * [.getFamily()](#IPAddr+getFamily) &rarr; <code>string</code>
        * [.isIpv4()](#IPAddr+isIpv4) &rarr; <code>boolean</code>
        * [.isIpv6()](#IPAddr+isIpv6) &rarr; <code>boolean</code>
        * [.isLoopback()](#IPAddr+isLoopback) &rarr; <code>boolean</code>
        * [.isPrivate()](#IPAddr+isPrivate) &rarr; <code>boolean</code>
        * [.isLinkLocal()](#IPAddr+isLinkLocal) &rarr; <code>boolean</code>
        * [.isIpv4Mapped()](#IPAddr+isIpv4Mapped) &rarr; <code>boolean</code>
        * [.isIpv4Compat()](#IPAddr+isIpv4Compat) &rarr; <code>boolean</code>
        * [.isInclude(other)](#IPAddr+isInclude) &rarr; <code>boolean</code>
        * [.getPrefix()](#IPAddr+getPrefix) &rarr; <code>number</code>
        * [.setPrefix(len)](#IPAddr+setPrefix) &rarr; <code>number</code>
        * [.getNetmask()](#IPAddr+getNetmask) &rarr; <code>string</code>
        * [.getWildcardMask()](#IPAddr+getWildcardMask) &rarr; <code>string</code>
        * [.cidr()](#IPAddr+cidr) &rarr; <code>string</code>
        * [.toS()](#IPAddr+toS) &rarr; <code>string</code>
        * [.toString()](#IPAddr+toString) &rarr; <code>string</code>
        * [.toI()](#IPAddr+toI) &rarr; <code>number</code> \| <code>bigint</code>
        * [.hton()](#IPAddr+hton) &rarr; <code>Uint8Array</code>
        * [.reverse()](#IPAddr+reverse) &rarr; <code>string</code>
        * [.ip6Arpa()](#IPAddr+ip6Arpa) &rarr; <code>string</code>
        * [.ip6Int()](#IPAddr+ip6Int) &rarr; <code>string</code>
        * [.getZoneId()](#IPAddr+getZoneId) &rarr; <code>string</code> \| <code>null</code>
        * [.setZoneId(zone)](#IPAddr+setZoneId) &rarr; <code>string</code> \| <code>null</code>
        * [.mask(prefixlen_or_mask)](#IPAddr+mask) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.succ()](#IPAddr+succ) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.toRange()](#IPAddr+toRange) &rarr; <code>RubyNiceRange</code>
        * [.ipv4Mapped()](#IPAddr+ipv4Mapped) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.ipv4Compat()](#IPAddr+ipv4Compat) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.native()](#IPAddr+native) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.and(other)](#IPAddr+and) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.or(other)](#IPAddr+or) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.not()](#IPAddr+not) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.shiftRight(bits)](#IPAddr+shiftRight) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.shiftLeft(bits)](#IPAddr+shiftLeft) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.compare(other)](#IPAddr+compare) &rarr; <code>number</code>
        * [.isEqual(other)](#IPAddr+isEqual) &rarr; <code>boolean</code>
        * [.asJson()](#IPAddr+asJson) &rarr; <code>string</code>
        * [.toJson()](#IPAddr+toJson) &rarr; <code>string</code>
    * _static_
        * [.new([addr], [family])](#IPAddr.new) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.newNtoh(bytes)](#IPAddr.newNtoh) &rarr; [<code>IPAddr</code>](#IPAddr)
        * [.ntop(bytes)](#IPAddr.ntop) &rarr; <code>string</code>

<a name="new_IPAddr_new"></a>

### new IPAddr([addr], [family])
Creates a new `IPAddr` from a string (including CIDR or netmask), integer/`bigint`, or another `IPAddr`.


| Param | Type | Default |
| --- | --- | --- |
| [addr] | <code>string</code> \| <code>number</code> \| <code>bigint</code> \| [<code>IPAddr</code>](#IPAddr) | <code>&quot;::&quot;</code> | 
| [family] | <code>string</code> \| <code>number</code> |  | 


**Example**
```js
const net = new RubyNice.IPAddr('192.168.1.0/24');
net.isInclude('192.168.1.42'); // => true
```
<a name="IPAddr+getFamily"></a>

### ipAddr.getFamily() &rarr; <code>string</code>
Returns `'AF_INET'` for IPv4 or `'AF_INET6'` for IPv6.

**Difference to Ruby:** Returns string family labels (`'AF_INET'` / `'AF_INET6'`)
instead of OS-dependent numeric `Socket::AF_*` constants.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-family  
<a name="IPAddr+isIpv4"></a>

### ipAddr.isIpv4() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4-3F  
<a name="IPAddr+isIpv6"></a>

### ipAddr.isIpv6() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv6-3F  
<a name="IPAddr+isLoopback"></a>

### ipAddr.isLoopback() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-loopback-3F  
<a name="IPAddr+isPrivate"></a>

### ipAddr.isPrivate() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-private-3F  
<a name="IPAddr+isLinkLocal"></a>

### ipAddr.isLinkLocal() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-link_local-3F  
<a name="IPAddr+isIpv4Mapped"></a>

### ipAddr.isIpv4Mapped() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_mapped-3F  
<a name="IPAddr+isIpv4Compat"></a>

### ipAddr.isIpv4Compat() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_compat-3F  
<a name="IPAddr+isInclude"></a>

### ipAddr.isInclude(other) &rarr; <code>boolean</code>
Returns `true` if `other` is contained inside this network/address block.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-include-3F  

| Param | Type |
| --- | --- |
| other | <code>string</code> \| <code>number</code> \| <code>bigint</code> \| [<code>IPAddr</code>](#IPAddr) | 

<a name="IPAddr+getPrefix"></a>

### ipAddr.getPrefix() &rarr; <code>number</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-prefix  
<a name="IPAddr+setPrefix"></a>

### ipAddr.setPrefix(len) &rarr; <code>number</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-prefix-3D  

| Param | Type |
| --- | --- |
| len | <code>number</code> | 

<a name="IPAddr+getNetmask"></a>

### ipAddr.getNetmask() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-netmask  
<a name="IPAddr+getWildcardMask"></a>

### ipAddr.getWildcardMask() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-wildcard_mask  
<a name="IPAddr+cidr"></a>

### ipAddr.cidr() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-cidr  
<a name="IPAddr+toS"></a>

### ipAddr.toS() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_s  
<a name="IPAddr+toString"></a>

### ipAddr.toString() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_string  
<a name="IPAddr+toI"></a>

### ipAddr.toI() &rarr; <code>number</code> \| <code>bigint</code>
Returns the numeric integer value of the address (`number` for IPv4, `bigint` for IPv6).

**Difference to Ruby:** Returns a JS `number` for 32-bit IPv4 addresses and a `bigint`
for 128-bit IPv6 addresses to avoid IEEE-754 precision loss.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_i  
<a name="IPAddr+hton"></a>

### ipAddr.hton() &rarr; <code>Uint8Array</code>
Returns the network-byte-order representation as a 4-byte or 16-byte `Uint8Array`.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-hton  
<a name="IPAddr+reverse"></a>

### ipAddr.reverse() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-reverse  
<a name="IPAddr+ip6Arpa"></a>

### ipAddr.ip6Arpa() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ip6_arpa  
<a name="IPAddr+ip6Int"></a>

### ipAddr.ip6Int() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ip6_int  
<a name="IPAddr+getZoneId"></a>

### ipAddr.getZoneId() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-zone_id  
<a name="IPAddr+setZoneId"></a>

### ipAddr.setZoneId(zone) &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-zone_id-3D  

| Param | Type |
| --- | --- |
| zone | <code>string</code> \| <code>null</code> | 

<a name="IPAddr+mask"></a>

### ipAddr.mask(prefixlen_or_mask) &rarr; [<code>IPAddr</code>](#IPAddr)
Returns a new `IPAddr` masked with `prefixlen_or_mask`.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-mask  

| Param | Type |
| --- | --- |
| prefixlen_or_mask | <code>number</code> \| <code>string</code> | 

<a name="IPAddr+succ"></a>

### ipAddr.succ() &rarr; [<code>IPAddr</code>](#IPAddr)
Returns the next IP address.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-succ  
<a name="IPAddr+toRange"></a>

### ipAddr.toRange() &rarr; <code>RubyNiceRange</code>
Returns a `RubyNice.Range` spanning from the first to the last address in this network block.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_range  
<a name="IPAddr+ipv4Mapped"></a>

### ipAddr.ipv4Mapped() &rarr; [<code>IPAddr</code>](#IPAddr)
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_mapped  
<a name="IPAddr+ipv4Compat"></a>

### ipAddr.ipv4Compat() &rarr; [<code>IPAddr</code>](#IPAddr)
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_compat  
<a name="IPAddr+native"></a>

### ipAddr.native() &rarr; [<code>IPAddr</code>](#IPAddr)
Converts an IPv4-mapped IPv6 address back to a native IPv4 `IPAddr`, or returns a copy of `this`.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-native  
<a name="IPAddr+and"></a>

### ipAddr.and(other) &rarr; [<code>IPAddr</code>](#IPAddr)
Bitwise AND with another `IPAddr` or integer mask.

| Param | Type |
| --- | --- |
| other | [<code>IPAddr</code>](#IPAddr) \| <code>number</code> \| <code>bigint</code> | 

<a name="IPAddr+or"></a>

### ipAddr.or(other) &rarr; [<code>IPAddr</code>](#IPAddr)
Bitwise OR with another `IPAddr` or integer mask.

| Param | Type |
| --- | --- |
| other | [<code>IPAddr</code>](#IPAddr) \| <code>number</code> \| <code>bigint</code> | 

<a name="IPAddr+not"></a>

### ipAddr.not() &rarr; [<code>IPAddr</code>](#IPAddr)
Bitwise complement within the address family width.
<a name="IPAddr+shiftRight"></a>

### ipAddr.shiftRight(bits) &rarr; [<code>IPAddr</code>](#IPAddr)
Bitwise right shift.

| Param | Type |
| --- | --- |
| bits | <code>number</code> | 

<a name="IPAddr+shiftLeft"></a>

### ipAddr.shiftLeft(bits) &rarr; [<code>IPAddr</code>](#IPAddr)
Bitwise left shift.

| Param | Type |
| --- | --- |
| bits | <code>number</code> | 

<a name="IPAddr+compare"></a>

### ipAddr.compare(other) &rarr; <code>number</code>
Compares this `IPAddr` with another (`-1`, `0`, `1`).

| Param | Type |
| --- | --- |
| other | [<code>IPAddr</code>](#IPAddr) | 

<a name="IPAddr+isEqual"></a>

### ipAddr.isEqual(other) &rarr; <code>boolean</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  

| Param | Type |
| --- | --- |
| other | <code>\*</code> | 

<a name="IPAddr+asJson"></a>

### ipAddr.asJson() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-as_json  
<a name="IPAddr+toJson"></a>

### ipAddr.toJson() &rarr; <code>string</code>
**Kind**: instance method of [<code>IPAddr</code>](#IPAddr)  
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_json  
<a name="IPAddr.new"></a>

### IPAddr.new([addr], [family]) &rarr; [<code>IPAddr</code>](#IPAddr)
Ruby-idiomatic factory alias for `new RubyNice.IPAddr(...)`.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new  

| Param | Type | Default |
| --- | --- | --- |
| [addr] | <code>string</code> \| <code>number</code> \| <code>bigint</code> \| [<code>IPAddr</code>](#IPAddr) | <code>&quot;::&quot;</code> | 
| [family] | <code>string</code> \| <code>number</code> |  | 

<a name="IPAddr.newNtoh"></a>

### IPAddr.newNtoh(bytes) &rarr; [<code>IPAddr</code>](#IPAddr)
Creates an `IPAddr` from a 4-byte (IPv4) or 16-byte (IPv6) network-byte-order `Uint8Array`.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new_ntoh  

| Param | Type |
| --- | --- |
| bytes | <code>Uint8Array</code> | 


**Example**
```js
RubyNice.IPAddr.newNtoh(new Uint8Array([127, 0, 0, 1])).toS(); // => '127.0.0.1'
```
<a name="IPAddr.ntop"></a>

### IPAddr.ntop(bytes) &rarr; <code>string</code>
Converts a 4-byte (IPv4) or 16-byte (IPv6) network-byte-order `Uint8Array` into a string.
**See**: https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-ntop  

| Param | Type |
| --- | --- |
| bytes | <code>Uint8Array</code> | 


**Example**
```js
RubyNice.IPAddr.ntop(new Uint8Array([127, 0, 0, 1])); // => '127.0.0.1'
```
