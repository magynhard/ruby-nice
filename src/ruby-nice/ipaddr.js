//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var RubyNiceRange = require('./range');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * IPAddr provides IPv4 and IPv6 address manipulation using `BigInt` internally,
 * mirroring Ruby 4.0 `IPAddr` in both Node.js and browser environments.
 *
 */
class IPAddr {
    /**
     * Creates a new `IPAddr` from a string (including CIDR or netmask), integer/`bigint`, or another `IPAddr`.
     *
     * @example
     *
     * const net = new RubyNice.IPAddr('192.168.1.0/24');
     * net.isInclude('192.168.1.42'); // => true
     *
     * @param {string|number|bigint|IPAddr} [addr]
     * @param {string|number} [family]
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new
     */
    constructor(addr = '::', family) {
        if (addr instanceof IPAddr) {
            this._addr = addr._addr;
            this._family = addr._family;
            this._mask_addr = addr._mask_addr;
            this._zone_id = addr._zone_id;
            return;
        }
        this._zone_id = null;
        const norm_family = IPAddr._normalizeFamily(family);
        if (typeof addr === 'number' || typeof addr === 'bigint') {
            const val = typeof addr === 'bigint' ? addr : BigInt(Math.trunc(addr));
            if (val < BigInt(0)) {
                throw new Error('ArgumentError (IPAddr::InvalidAddressError: negative address)');
            }
            if (norm_family === 'AF_INET' || (norm_family === null && val <= IPAddr.IN4MASK)) {
                if (val > IPAddr.IN4MASK) {
                    throw new Error('ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address)');
                }
                this._family = 'AF_INET';
                this._addr = val;
                this._mask_addr = IPAddr.IN4MASK;
            } else if (val <= IPAddr.IN6MASK) {
                this._family = 'AF_INET6';
                this._addr = val;
                this._mask_addr = IPAddr.IN6MASK;
            } else {
                throw new Error('ArgumentError (IPAddr::InvalidAddressError: invalid address)');
            }
            return;
        }
        if (typeof addr !== 'string') {
            throw new Error(`TypeError (IPAddr::InvalidAddressError: expected string, number, bigint, or IPAddr, got ${Typifier.getType(addr)})`);
        }
        const trimmed = addr.trim();
        const slash_idx = trimmed.indexOf('/');
        let addr_part = slash_idx === -1 ? trimmed : trimmed.slice(0, slash_idx);
        const mask_part = slash_idx === -1 ? null : trimmed.slice(slash_idx + 1);
        const zone_idx = addr_part.indexOf('%');
        if (zone_idx !== -1) {
            this._zone_id = addr_part.slice(zone_idx);
            addr_part = addr_part.slice(0, zone_idx);
        }
        if (norm_family === 'AF_INET' || (norm_family === null && !addr_part.includes(':'))) {
            this._family = 'AF_INET';
            this._addr = IPAddr._parseIpv4(addr_part);
            this._mask_addr = mask_part !== null ? IPAddr._parseMask(mask_part, 'AF_INET') : IPAddr.IN4MASK;
            this._addr = this._addr & this._mask_addr;
        } else {
            this._family = 'AF_INET6';
            this._addr = IPAddr._parseIpv6(addr_part);
            this._mask_addr = mask_part !== null ? IPAddr._parseMask(mask_part, 'AF_INET6') : IPAddr.IN6MASK;
            this._addr = this._addr & this._mask_addr;
        }
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.IPAddr(...)`.
     *
     * @param {string|number|bigint|IPAddr} [addr]
     * @param {string|number} [family]
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new
     */
    static new(addr = '::', family) {
        return new IPAddr(addr, family);
    }

    /**
     * Creates an `IPAddr` from a 4-byte (IPv4) or 16-byte (IPv6) network-byte-order `Uint8Array`.
     *
     * @example
     *
     * RubyNice.IPAddr.newNtoh(new Uint8Array([127, 0, 0, 1])).toS(); // => '127.0.0.1'
     *
     * @param {Uint8Array} bytes
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new_ntoh
     */
    static newNtoh(bytes) {
        return new IPAddr(IPAddr.ntop(bytes));
    }

    /**
     * Converts a 4-byte (IPv4) or 16-byte (IPv6) network-byte-order `Uint8Array` into a string.
     *
     * @example
     *
     * RubyNice.IPAddr.ntop(new Uint8Array([127, 0, 0, 1])); // => '127.0.0.1'
     *
     * @param {Uint8Array} bytes
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-ntop
     */
    static ntop(bytes) {
        if (!(bytes instanceof Uint8Array)) {
            throw new Error(`TypeError (expected Uint8Array, got ${Typifier.getType(bytes)})`);
        } else if (bytes.length === 4) {
            return `${bytes[0]}.${bytes[1]}.${bytes[2]}.${bytes[3]}`;
        } else if (bytes.length === 16) {
            const groups = [];
            for (let i = 0; i < 16; i += 2) {
                const word = (bytes[i] << 8) | bytes[i + 1];
                groups.push(word.toString(16).padStart(4, '0'));
            }
            return groups.join(':');
        } else {
            throw new Error('ArgumentError (IPAddr::AddressFamilyError: unsupported address length)');
        }
    }

    /**
     * Returns `'AF_INET'` for IPv4 or `'AF_INET6'` for IPv6.
     *
     * **Difference to Ruby:** Returns string family labels (`'AF_INET'` / `'AF_INET6'`)
     * instead of OS-dependent numeric `Socket::AF_*` constants.
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-family
     */
    getFamily() {
        return this._family;
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4-3F
     */
    isIpv4() { return this._family === 'AF_INET'; }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv6-3F
     */
    isIpv6() { return this._family === 'AF_INET6'; }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-loopback-3F
     */
    isLoopback() {
        if (this.isIpv4()) {
            return (this._addr & BigInt('0xff000000')) === BigInt('0x7f000000');
        } else {
            return this._addr === BigInt(1);
        }
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-private-3F
     */
    isPrivate() {
        if (this.isIpv4()) {
            return (
                (this._addr >= BigInt('0x0a000000') && this._addr <= BigInt('0x0affffff')) ||
                (this._addr >= BigInt('0xac100000') && this._addr <= BigInt('0xac1fffff')) ||
                (this._addr >= BigInt('0xc0a80000') && this._addr <= BigInt('0xc0a8ffff'))
            );
        } else {
            const first_byte = this._addr >> BigInt(120);
            return first_byte === BigInt('0xfc') || first_byte === BigInt('0xfd');
        }
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-link_local-3F
     */
    isLinkLocal() {
        if (this.isIpv4()) {
            return (this._addr & BigInt('0xffff0000')) === BigInt('0xa9fe0000');
        } else {
            return (this._addr >> BigInt(118)) === BigInt('0x3fa');
        }
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_mapped-3F
     */
    isIpv4Mapped() {
        return this.isIpv6() && (this._addr >> BigInt(32)) === BigInt('0xffff');
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_compat-3F
     */
    isIpv4Compat() {
        return this.isIpv6() && (this._addr >> BigInt(32)) === BigInt(0) && this._addr !== BigInt(0) && this._addr !== BigInt(1);
    }

    /**
     * Returns `true` if `other` is contained inside this network/address block.
     *
     * @param {string|number|bigint|IPAddr} other
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-include-3F
     */
    isInclude(other) {
        const target = other instanceof IPAddr ? other : new IPAddr(other);
        if (this._family !== target._family) {
            return false;
        } else {
            const end_mask = this._fullMask();
            const net_start = this._addr & this._mask_addr;
            const net_end = net_start | (end_mask ^ this._mask_addr);
            const t_start = target._addr & target._mask_addr;
            const t_end = t_start | (end_mask ^ target._mask_addr);
            return t_start >= net_start && t_end <= net_end;
        }
    }

    /**
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-prefix
     */
    getPrefix() {
        const bits = this.isIpv4() ? 32 : 128;
        let m = this._mask_addr;
        let count = 0;
        for (let i = bits - 1; i >= 0; --i) {
            if (((m >> BigInt(i)) & BigInt(1)) === BigInt(1)) {
                count += 1;
            } else {
                break;
            }
        }
        return count;
    }

    /**
     * @param {number} len
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-prefix-3D
     */
    setPrefix(len) {
        this._mask_addr = IPAddr._maskFromPrefix(len, this._family);
        this._addr = this._addr & this._mask_addr;
        return len;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-netmask
     */
    getNetmask() {
        return IPAddr._formatAddr(this._mask_addr, this._family);
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-wildcard_mask
     */
    getWildcardMask() {
        return IPAddr._formatAddr(this._fullMask() ^ this._mask_addr, this._family);
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-cidr
     */
    cidr() {
        return `${this.toS()}/${this.getPrefix()}`;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_s
     */
    toS() {
        const base = IPAddr._formatAddr(this._addr, this._family);
        return this._zone_id ? `${base}${this._zone_id}` : base;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_string
     */
    toString() {
        if (this.isIpv4()) {
            return IPAddr._formatAddr(this._addr, 'AF_INET');
        } else {
            const hex = this._addr.toString(16).padStart(32, '0');
            const groups = [];
            for (let i = 0; i < 32; i += 4) {
                groups.push(hex.slice(i, i + 4));
            }
            return groups.join(':');
        }
    }

    /**
     * Returns the numeric integer value of the address (`number` for IPv4, `bigint` for IPv6).
     *
     * **Difference to Ruby:** Returns a JS `number` for 32-bit IPv4 addresses and a `bigint`
     * for 128-bit IPv6 addresses to avoid IEEE-754 precision loss.
     *
     * @returns {number|bigint}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_i
     */
    toI() {
        return this.isIpv4() ? Number(this._addr) : this._addr;
    }

    /**
     * Returns the network-byte-order representation as a 4-byte or 16-byte `Uint8Array`.
     *
     * @returns {Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-hton
     */
    hton() {
        const len = this.isIpv4() ? 4 : 16;
        const out = new Uint8Array(len);
        let v = this._addr;
        for (let i = len - 1; i >= 0; --i) {
            out[i] = Number(v & BigInt('0xff'));
            v = v >> BigInt(8);
        }
        return out;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-reverse
     */
    reverse() {
        if (this.isIpv4()) {
            return IPAddr._formatAddr(this._addr, 'AF_INET').split('.').reverse().join('.') + '.in-addr.arpa';
        } else {
            return this.ip6Arpa();
        }
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ip6_arpa
     */
    ip6Arpa() {
        if (!this.isIpv6()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv6 address)');
        } else {
            return this._addr.toString(16).padStart(32, '0').split('').reverse().join('.') + '.ip6.arpa';
        }
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ip6_int
     */
    ip6Int() {
        if (!this.isIpv6()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv6 address)');
        } else {
            return this._addr.toString(16).padStart(32, '0').split('').reverse().join('.') + '.ip6.int';
        }
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-zone_id
     */
    getZoneId() {
        return this._zone_id;
    }

    /**
     * @param {string|null} zone
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-zone_id-3D
     */
    setZoneId(zone) {
        if (zone === null || zone === undefined || zone === '') {
            this._zone_id = null;
        } else {
            const z = String(zone);
            this._zone_id = z.startsWith('%') ? z : `%${z}`;
        }
        return this._zone_id;
    }

    /**
     * Returns a new `IPAddr` masked with `prefixlen_or_mask`.
     *
     * @param {number|string} prefixlen_or_mask
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-mask
     */
    mask(prefixlen_or_mask) {
        const copy = new IPAddr(this);
        copy._mask_addr = IPAddr._parseMask(String(prefixlen_or_mask), this._family);
        copy._addr = copy._addr & copy._mask_addr;
        return copy;
    }

    /**
     * Returns the next IP address.
     *
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-succ
     */
    succ() {
        const full = this._fullMask();
        const next_val = (this._addr + BigInt(1)) & full;
        return IPAddr._fromBigInt(next_val, this._family, full);
    }

    /**
     * Returns a `RubyNice.Range` spanning from the first to the last address in this network block.
     *
     * @returns {RubyNiceRange}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_range
     */
    toRange() {
        const full = this._fullMask();
        const start = this._addr & this._mask_addr;
        const end = start | (full ^ this._mask_addr);
        return new RubyNiceRange(
            IPAddr._fromBigInt(start, this._family, full),
            IPAddr._fromBigInt(end, this._family, full)
        );
    }

    /**
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_mapped
     */
    ipv4Mapped() {
        if (!this.isIpv4()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv4 address)');
        } else {
            return IPAddr._fromBigInt(BigInt('0xffff00000000') | this._addr, 'AF_INET6', (this._mask_addr | (BigInt('0xffffffffffffffffffffffff') << BigInt(32))) & IPAddr.IN6MASK);
        }
    }

    /**
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_compat
     */
    ipv4Compat() {
        if (!this.isIpv4()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv4 address)');
        } else {
            return IPAddr._fromBigInt(this._addr, 'AF_INET6', (this._mask_addr | (BigInt('0xffffffffffffffffffffffff') << BigInt(32))) & IPAddr.IN6MASK);
        }
    }

    /**
     * Converts an IPv4-mapped IPv6 address back to a native IPv4 `IPAddr`, or returns a copy of `this`.
     *
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-native
     */
    native() {
        if (this.isIpv4Mapped()) {
            return IPAddr._fromBigInt(this._addr & IPAddr.IN4MASK, 'AF_INET', this._mask_addr & IPAddr.IN4MASK);
        } else {
            return new IPAddr(this);
        }
    }

    /**
     * Bitwise AND with another `IPAddr` or integer mask.
     *
     * @param {IPAddr|number|bigint} other
     * @returns {IPAddr}
     */
    and(other) {
        const val = other instanceof IPAddr ? other._addr : BigInt(other);
        return IPAddr._fromBigInt((this._addr & val) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Bitwise OR with another `IPAddr` or integer mask.
     *
     * @param {IPAddr|number|bigint} other
     * @returns {IPAddr}
     */
    or(other) {
        const val = other instanceof IPAddr ? other._addr : BigInt(other);
        return IPAddr._fromBigInt((this._addr | val) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Bitwise complement within the address family width.
     *
     * @returns {IPAddr}
     */
    not() {
        const full = this._fullMask();
        return IPAddr._fromBigInt(full ^ this._addr, this._family, full);
    }

    /**
     * Bitwise right shift.
     *
     * @param {number} bits
     * @returns {IPAddr}
     */
    shiftRight(bits) {
        return IPAddr._fromBigInt((this._addr >> BigInt(bits)) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Bitwise left shift.
     *
     * @param {number} bits
     * @returns {IPAddr}
     */
    shiftLeft(bits) {
        return IPAddr._fromBigInt((this._addr << BigInt(bits)) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Compares this `IPAddr` with another (`-1`, `0`, `1`).
     *
     * @param {IPAddr} other
     * @returns {number}
     */
    compare(other) {
        if (!(other instanceof IPAddr)) {
            throw new Error(`ArgumentError (cannot compare IPAddr with ${Typifier.getType(other)})`);
        } else if (this._family !== other._family) {
            return this._family < other._family ? -1 : 1;
        } else if (this._addr !== other._addr) {
            return this._addr < other._addr ? -1 : 1;
        } else if (this._mask_addr !== other._mask_addr) {
            return this._mask_addr < other._mask_addr ? -1 : 1;
        } else {
            return 0;
        }
    }

    /**
     * Internal comparable hook used by `RubyNice.Range`.
     *
     * @param {IPAddr} other
     * @returns {number}
     * @private
     */
    _compareTo(other) {
        return this.compare(other);
    }

    /**
     * @param {*} other
     * @returns {boolean}
     */
    isEqual(other) {
        return other instanceof IPAddr && this.compare(other) === 0 && this._zone_id === other._zone_id;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-as_json
     */
    asJson() {
        return this.toS();
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_json
     */
    toJson() {
        return JSON.stringify(this.toS());
    }

    /**
     * @private
     */
    _fullMask() {
        return this.isIpv4() ? IPAddr.IN4MASK : IPAddr.IN6MASK;
    }

    /**
     * @private
     */
    static _fromBigInt(addr, family, mask_addr) {
        const inst = Object.create(IPAddr.prototype);
        inst._addr = addr;
        inst._family = family;
        inst._mask_addr = mask_addr;
        inst._zone_id = null;
        return inst;
    }

    /**
     * @private
     */
    static _normalizeFamily(family) {
        if (family === undefined || family === null) {
            return null;
        } else if (family === 'AF_INET' || family === 2 || family === 4) {
            return 'AF_INET';
        } else if (family === 'AF_INET6' || family === 10 || family === 30 || family === 6) {
            return 'AF_INET6';
        } else {
            throw new Error(`ArgumentError (IPAddr::AddressFamilyError: unsupported address family ${family})`);
        }
    }

    /**
     * @private
     */
    static _maskFromPrefix(prefix, family) {
        const bits = family === 'AF_INET' ? 32 : 128;
        if (typeof prefix !== 'number' || !Number.isInteger(prefix) || prefix < 0 || prefix > bits) {
            throw new Error(`ArgumentError (IPAddr::InvalidPrefixError: invalid prefix ${prefix})`);
        } else if (prefix === 0) {
            return BigInt(0);
        } else {
            const full = family === 'AF_INET' ? IPAddr.IN4MASK : IPAddr.IN6MASK;
            return (full << BigInt(bits - prefix)) & full;
        }
    }

    /**
     * @private
     */
    static _parseMask(mask_str, family) {
        if (/^[0-9]+$/.test(mask_str)) {
            return IPAddr._maskFromPrefix(parseInt(mask_str, 10), family);
        } else if (family === 'AF_INET') {
            return IPAddr._parseIpv4(mask_str);
        } else {
            return IPAddr._parseIpv6(mask_str);
        }
    }

    /**
     * @private
     */
    static _parseIpv4(str) {
        const parts = str.split('.');
        if (parts.length !== 4) {
            throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address: ${str})`);
        }
        let val = BigInt(0);
        for (let i = 0; i < 4; ++i) {
            if (!/^[0-9]+$/.test(parts[i])) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address: ${str})`);
            }
            const octet = parseInt(parts[i], 10);
            if (octet < 0 || octet > 255) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address: ${str})`);
            }
            val = (val << BigInt(8)) | BigInt(octet);
        }
        return val;
    }

    /**
     * @private
     */
    static _parseIpv6(str) {
        let s = str;
        if (s.includes('.')) {
            const last_colon = s.lastIndexOf(':');
            const v4_part = IPAddr._parseIpv4(s.slice(last_colon + 1));
            const hi = Number((v4_part >> BigInt(16)) & BigInt('0xffff')).toString(16);
            const lo = Number(v4_part & BigInt('0xffff')).toString(16);
            s = `${s.slice(0, last_colon)}:${hi}:${lo}`;
        }
        const halves = s.split('::');
        if (halves.length > 2) {
            throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
        }
        let groups;
        if (halves.length === 2) {
            const left = halves[0] === '' ? [] : halves[0].split(':');
            const right = halves[1] === '' ? [] : halves[1].split(':');
            const missing = 8 - left.length - right.length;
            if (missing < 0) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
            }
            groups = [...left, ...new Array(missing).fill('0'), ...right];
        } else {
            groups = s.split(':');
            if (groups.length !== 8) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
            }
        }
        let val = BigInt(0);
        for (let i = 0; i < 8; ++i) {
            if (!/^[0-9a-fA-F]{1,4}$/.test(groups[i])) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
            }
            val = (val << BigInt(16)) | BigInt(parseInt(groups[i], 16));
        }
        return val;
    }

    /**
     * @private
     */
    static _formatAddr(addr, family) {
        if (family === 'AF_INET') {
            return [
                Number((addr >> BigInt(24)) & BigInt('0xff')),
                Number((addr >> BigInt(16)) & BigInt('0xff')),
                Number((addr >> BigInt(8)) & BigInt('0xff')),
                Number(addr & BigInt('0xff')),
            ].join('.');
        } else {
            const groups = [];
            for (let i = 7; i >= 0; --i) {
                groups.push(Number((addr >> BigInt(i * 16)) & BigInt('0xffff')).toString(16));
            }
            let best_start = -1;
            let best_len = 0;
            let cur_start = -1;
            let cur_len = 0;
            for (let i = 0; i < 8; ++i) {
                if (groups[i] === '0') {
                    if (cur_start === -1) {
                        cur_start = i;
                        cur_len = 1;
                    } else {
                        cur_len += 1;
                    }
                    if (cur_len > best_len) {
                        best_start = cur_start;
                        best_len = cur_len;
                    }
                } else {
                    cur_start = -1;
                    cur_len = 0;
                }
            }
            if (best_len >= 2) {
                const left = groups.slice(0, best_start).join(':');
                const right = groups.slice(best_start + best_len).join(':');
                return `${left}::${right}`;
            } else {
                return groups.join(':');
            }
        }
    }
}

IPAddr.IN4MASK = BigInt('0xffffffff');
IPAddr.IN6MASK = (BigInt(1) << BigInt(128)) - BigInt(1);

RubyNice.IPAddr = IPAddr;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = IPAddr;
}
//<!-- /MODULE -->//
