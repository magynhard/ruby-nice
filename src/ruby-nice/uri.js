//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * URI parsing, manipulation, and encoding utilities mirroring Ruby 4.0 `URI` and `URI::Generic`.
 *
 * Works in both Node.js and browser environments with zero runtime dependencies.
 *
 */
class URI {
    /**
     * Creates a new `URI` instance from a component object or URI string.
     *
     * @example
     *
     * const u = new RubyNice.URI({ scheme: 'https', host: 'example.com', path: '/a' });
     * u.toS(); // => 'https://example.com/a'
     *
     * @param {string|Object} components
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-c-new
     */
    constructor(components = {}) {
        if (typeof components === 'string') {
            const parts = URI.split(components);
            this._scheme = parts[0];
            this._userinfo = parts[1];
            this._host = parts[2];
            this._port = parts[3] !== null ? parseInt(parts[3], 10) : null;
            this._registry = parts[4];
            this._path = parts[5] === null ? '' : parts[5];
            this._opaque = parts[6];
            this._query = parts[7];
            this._fragment = parts[8];
        } else if (components !== null && typeof components === 'object') {
            this._scheme = components.scheme !== undefined ? components.scheme : null;
            this._userinfo = components.userinfo !== undefined ? components.userinfo : null;
            if (components.user !== undefined || components.password !== undefined) {
                const user = components.user !== undefined && components.user !== null ? String(components.user) : '';
                const pass = components.password !== undefined && components.password !== null ? String(components.password) : null;
                this._userinfo = pass !== null ? `${user}:${pass}` : (user !== '' ? user : null);
            }
            this._host = components.host !== undefined ? components.host : null;
            this._port = components.port !== undefined && components.port !== null ? parseInt(String(components.port), 10) : null;
            this._registry = components.registry !== undefined ? components.registry : null;
            this._path = components.path !== undefined && components.path !== null ? String(components.path) : '';
            this._opaque = components.opaque !== undefined ? components.opaque : null;
            this._query = components.query !== undefined ? components.query : null;
            this._fragment = components.fragment !== undefined ? components.fragment : null;
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(components)} into String)`);
        }
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.URI(...)`.
     *
     * @example
     *
     * RubyNice.URI.new({ scheme: 'https', host: 'example.com', path: '/api' }).toS();
     * // => 'https://example.com/api'
     *
     * @param {string|Object} [components={}]
     * @returns {URI}
     */
    static new(components = {}) {
        return new URI(components);
    }

    /**
     * Builds a new `URI` from a component map (alias for `URI.new()`).
     *
     * @example
     *
     * RubyNice.URI.for({ scheme: 'https', host: 'example.com', path: '/x' }).toS();
     * // => 'https://example.com/x'
     *
     * @param {Object} components
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-for
     */
    static for(components) {
        return new URI(components);
    }

    /**
     * Splits a URI string into the 9-element Ruby `URI.split` tuple:
     * `[scheme, userinfo, host, port, registry, path, opaque, query, fragment]`.
     *
     * @example
     *
     * RubyNice.URI.split('http://user:pass@example.com:8080/a/b?k=1#frag');
     * // => ['http', 'user:pass', 'example.com', '8080', null, '/a/b', null, 'k=1', 'frag']
     *
     * @param {string} str
     * @returns {Array<string|null>}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-split
     */
    static split(str) {
        if (typeof str !== 'string') {
            throw new Error(`TypeError (bad URI (is not URI?): ${String(str)})`);
        }
        const match = URI._RFC3986_RE.exec(str);
        if (!match) {
            throw new Error(`ArgumentError (URI::InvalidURIError: bad URI (is not URI?): ${str})`);
        }
        const scheme = match[2] !== undefined ? match[2] : null;
        const authority = match[4] !== undefined ? match[4] : null;
        const raw_path = match[5] !== undefined ? match[5] : '';
        const query = match[7] !== undefined ? match[7] : null;
        const fragment = match[9] !== undefined ? match[9] : null;

        let userinfo = null;
        let host = null;
        let port = null;
        let registry = null;
        let path = raw_path;
        let opaque = null;

        if (authority !== null) {
            const at_idx = authority.lastIndexOf('@');
            const hostport = at_idx !== -1 ? authority.slice(at_idx + 1) : authority;
            if (at_idx !== -1) {
                userinfo = authority.slice(0, at_idx);
            }
            if (hostport.startsWith('[')) {
                const bracket_end = hostport.indexOf(']');
                if (bracket_end === -1) {
                    throw new Error(`ArgumentError (URI::InvalidURIError: bad host in URI: ${str})`);
                }
                host = hostport.slice(0, bracket_end + 1);
                const rest = hostport.slice(bracket_end + 1);
                if (rest.startsWith(':') && rest.length > 1) {
                    port = rest.slice(1);
                }
            } else {
                const colon_idx = hostport.lastIndexOf(':');
                if (colon_idx !== -1) {
                    host = hostport.slice(0, colon_idx);
                    const p = hostport.slice(colon_idx + 1);
                    port = p.length > 0 ? p : null;
                } else {
                    host = hostport;
                }
            }
            if (host === '') {
                host = null;
            }
        } else if (scheme !== null && !raw_path.startsWith('/') && raw_path.length > 0) {
            opaque = raw_path;
            path = null;
        }

        return [scheme, userinfo, host, port, registry, path, opaque, query, fragment];
    }

    /**
     * Parses a URI string and returns a `URI` instance.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a?x=1').getHost(); // => 'example.com'
     *
     * @param {string} str
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-parse
     */
    static parse(str) {
        return new URI(str);
    }

    /**
     * Joins one or more URI strings or `URI` instances into a single `URI` instance.
     *
     * @example
     *
     * RubyNice.URI.join('https://example.com/a/b', '../c', 'd').toS();
     * // => 'https://example.com/d'
     *
     * @param {...(string|URI)} uris
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-join
     */
    static join(...uris) {
        if (uris.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
        }
        let acc = uris[0] instanceof URI ? uris[0]._clone() : URI.parse(uris[0]);
        for (let i = 1; i < uris.length; ++i) {
            acc = acc.merge(uris[i]);
        }
        return acc;
    }

    /**
     * Encodes an array of `[key, value]` pairs or a plain object as `application/x-www-form-urlencoded`.
     *
     * @example
     *
     * RubyNice.URI.encodeWwwForm([['q', 'ruby nice'], ['tag', 'a'], ['tag', null]]);
     * // => 'q=ruby+nice&tag=a&tag'
     *
     * @param {Array<Array<any>>|Object} enum_or_obj
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_www_form
     */
    static encodeWwwForm(enum_or_obj) {
        const self = URI;
        const parts = [];
        if (Array.isArray(enum_or_obj)) {
            for (let i = 0; i < enum_or_obj.length; ++i) {
                const pair = enum_or_obj[i];
                const k = self.encodeWwwFormComponent(String(pair[0]));
                const v = pair.length < 2 || pair[1] === null || pair[1] === undefined ? null : pair[1];
                if (v === null) {
                    parts.push(k);
                } else if (Array.isArray(v)) {
                    for (let j = 0; j < v.length; ++j) {
                        parts.push(v[j] === null || v[j] === undefined ? k : `${k}=${self.encodeWwwFormComponent(String(v[j]))}`);
                    }
                } else {
                    parts.push(`${k}=${self.encodeWwwFormComponent(String(v))}`);
                }
            }
        } else if (Typifier.isObject(enum_or_obj)) {
            const keys = Object.keys(enum_or_obj);
            for (let i = 0; i < keys.length; ++i) {
                const key = keys[i];
                const k = self.encodeWwwFormComponent(key);
                const v = enum_or_obj[key];
                if (v === null || v === undefined) {
                    parts.push(k);
                } else if (Array.isArray(v)) {
                    for (let j = 0; j < v.length; ++j) {
                        parts.push(v[j] === null || v[j] === undefined ? k : `${k}=${self.encodeWwwFormComponent(String(v[j]))}`);
                    }
                } else {
                    parts.push(`${k}=${self.encodeWwwFormComponent(String(v))}`);
                }
            }
        } else {
            throw new Error(`TypeError (expected Array or plain Object, got ${Typifier.getType(enum_or_obj)})`);
        }
        return parts.join('&');
    }

    /**
     * Decodes an `application/x-www-form-urlencoded` string into an array of `[key, value]` tuples.
     *
     * @example
     *
     * RubyNice.URI.decodeWwwForm('q=ruby+nice&flag&tag=a&tag=b');
     * // => [['q', 'ruby nice'], ['flag', ''], ['tag', 'a'], ['tag', 'b']]
     *
     * @param {string} str
     * @returns {Array<Array<string>>}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_www_form
     */
    static decodeWwwForm(str) {
        const self = URI;
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        if (str.length === 0) {
            return [];
        } else {
            const pairs = str.split('&');
            const out = [];
            for (let i = 0; i < pairs.length; ++i) {
                const pair = pairs[i];
                const eq_idx = pair.indexOf('=');
                if (eq_idx === -1) {
                    out.push([self.decodeWwwFormComponent(pair), '']);
                } else {
                    out.push([
                        self.decodeWwwFormComponent(pair.slice(0, eq_idx)),
                        self.decodeWwwFormComponent(pair.slice(eq_idx + 1)),
                    ]);
                }
            }
            return out;
        }
    }

    /**
     * Encodes a single `application/x-www-form-urlencoded` component (spaces become `+`, `*` preserved like Ruby).
     *
     * @example
     *
     * RubyNice.URI.encodeWwwFormComponent('a b+c/d*e');
     * // => 'a+b%2Bc%2Fd*e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_www_form_component
     */
    static encodeWwwFormComponent(str) {
        return URI._encodeComponent(String(str), true, true);
    }

    /**
     * Decodes a single `application/x-www-form-urlencoded` component (`+` becomes space).
     *
     * @example
     *
     * RubyNice.URI.decodeWwwFormComponent('a+b%2Bc%2Fd');
     * // => 'a b+c/d'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_www_form_component
     */
    static decodeWwwFormComponent(str) {
        return URI._decodeComponent(String(str), true);
    }

    /**
     * Percent-encodes a URI component (spaces become `%20`, `*` preserved like Ruby 4.0).
     *
     * @example
     *
     * RubyNice.URI.encodeUriComponent('a b+c/d*e');
     * // => 'a%20b%2Bc%2Fd*e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_uri_component
     */
    static encodeUriComponent(str) {
        return URI._encodeComponent(String(str), false, true);
    }

    /**
     * Decodes a percent-encoded URI component (`+` stays literal).
     *
     * @example
     *
     * RubyNice.URI.decodeUriComponent('a%20b%2Bc+e');
     * // => 'a b+c+e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_uri_component
     */
    static decodeUriComponent(str) {
        return URI._decodeComponent(String(str), false);
    }

    /**
     * Extracts URI substrings from text, optionally filtered by scheme names.
     *
     * @example
     *
     * RubyNice.URI.extract('see https://a.com and http://b.org/x!', ['http', 'https']);
     * // => ['https://a.com', 'http://b.org/x!']
     *
     * @param {string} str
     * @param {string[]} [schemes]
     * @returns {string[]}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-extract
     */
    static extract(str, schemes) {
        const self = URI;
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        const re = self.regexp(schemes);
        const global_re = new RegExp(re.source, 'gi');
        const matches = str.match(global_re);
        return matches ? matches : [];
    }

    /**
     * Returns a `RegExp` matching URIs, optionally restricted to the given scheme list.
     *
     * @example
     *
     * RubyNice.URI.regexp(['http', 'https']).test('https://example.com'); // => true
     *
     * @param {string[]} [schemes]
     * @returns {RegExp}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-regexp
     */
    static regexp(schemes) {
        if (Array.isArray(schemes) && schemes.length > 0) {
            const escaped = schemes.map((s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
            return new RegExp(`(?:${escaped}):[^\\s"'<>]+`, 'i');
        } else {
            return /[a-zA-Z][a-zA-Z0-9+.-]*:[^\s"'<>]+/;
        }
    }

    /**
     * Returns a map of known URI scheme names (upper-case) to `URI`.
     *
     * @example
     *
     * Object.keys(RubyNice.URI.schemeList()).includes('HTTPS'); // => true
     *
     * @returns {Object<string, Function>}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-scheme_list
     */
    static schemeList() {
        const schemes = {};
        const names = Object.keys(URI._DEFAULT_PORTS);
        for (let i = 0; i < names.length; ++i) {
            schemes[names[i].toUpperCase()] = URI;
        }
        return schemes;
    }

    /**
     * Returns the encoding name used by `URI` (`'UTF-8'`).
     *
     * @example
     *
     * RubyNice.URI.getEncoding(); // => 'UTF-8'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-get_encoding
     */
    static getEncoding() {
        return 'UTF-8';
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-scheme
     */
    getScheme() { return this._scheme; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-scheme-3D
     */
    setScheme(val) { this._scheme = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-userinfo
     */
    getUserinfo() { return this._userinfo; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-userinfo-3D
     */
    setUserinfo(val) { this._userinfo = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-user
     */
    getUser() {
        if (this._userinfo === null) {
            return null;
        } else {
            const idx = this._userinfo.indexOf(':');
            return idx === -1 ? this._userinfo : this._userinfo.slice(0, idx);
        }
    }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-user-3D
     */
    setUser(val) {
        const pass = this.getPassword();
        if (val === null || val === undefined) {
            this._userinfo = null;
        } else {
            this._userinfo = pass !== null ? `${val}:${pass}` : String(val);
        }
        return val;
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-decoded_user
     */
    getDecodedUser() {
        const u = this.getUser();
        return u === null ? null : URI.decodeUriComponent(u);
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-password
     */
    getPassword() {
        if (this._userinfo === null) {
            return null;
        } else {
            const idx = this._userinfo.indexOf(':');
            return idx === -1 ? null : this._userinfo.slice(idx + 1);
        }
    }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-password-3D
     */
    setPassword(val) {
        const user = this.getUser() || '';
        this._userinfo = val === null || val === undefined ? (user === '' ? null : user) : `${user}:${val}`;
        return val;
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-decoded_password
     */
    getDecodedPassword() {
        const p = this.getPassword();
        return p === null ? null : URI.decodeUriComponent(p);
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-host
     */
    getHost() { return this._host; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-host-3D
     */
    setHost(val) { this._host = val; return val; }

    /**
     * Returns host without surrounding brackets for IPv6 literals.
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hostname
     */
    getHostname() {
        if (this._host === null) {
            return null;
        } else if (this._host.startsWith('[') && this._host.endsWith(']')) {
            return this._host.slice(1, -1);
        } else {
            return this._host;
        }
    }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hostname-3D
     */
    setHostname(val) {
        if (val !== null && val !== undefined && val.includes(':') && !val.startsWith('[')) {
            this._host = `[${val}]`;
        } else {
            this._host = val;
        }
        return val;
    }

    /**
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-port
     */
    getPort() {
        return this._port !== null ? this._port : this.getDefaultPort();
    }
    /**
     * @param {number|string|null} val
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-port-3D
     */
    setPort(val) {
        this._port = val === null || val === undefined ? null : parseInt(String(val), 10);
        return this._port;
    }

    /**
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-default_port
     */
    getDefaultPort() {
        if (this._scheme === null) {
            return null;
        } else {
            const key = this._scheme.toLowerCase();
            return Object.prototype.hasOwnProperty.call(URI._DEFAULT_PORTS, key) ? URI._DEFAULT_PORTS[key] : null;
        }
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-registry
     */
    getRegistry() { return this._registry; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-registry-3D
     */
    setRegistry(val) { this._registry = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-path
     */
    getPath() { return this._path; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-path-3D
     */
    setPath(val) { this._path = val === null || val === undefined ? '' : String(val); return this._path; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-opaque
     */
    getOpaque() { return this._opaque; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-opaque-3D
     */
    setOpaque(val) { this._opaque = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-query
     */
    getQuery() { return this._query; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-query-3D
     */
    setQuery(val) { this._query = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-fragment
     */
    getFragment() { return this._fragment; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-fragment-3D
     */
    setFragment(val) { this._fragment = val; return val; }

    /**
     * Returns the authority string (`[userinfo@]host[:port]`), or `null` if absent.
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-authority
     */
    getAuthority() {
        if (this._host === null) {
            return null;
        } else {
            let auth = '';
            if (this._userinfo !== null) {
                auth += `${this._userinfo}@`;
            }
            auth += this._host;
            if (this._port !== null && this._port !== this.getDefaultPort()) {
                auth += `:${this._port}`;
            }
            return auth;
        }
    }

    /**
     * Returns the list of component names for this URI.
     *
     * @returns {string[]}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-component
     */
    getComponent() {
        return ['scheme', 'userinfo', 'host', 'port', 'registry', 'path', 'opaque', 'query', 'fragment'];
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-absolute-3F
     */
    isAbsolute() {
        return this._scheme !== null;
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-absolute
     */
    absolute() {
        return this.isAbsolute();
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-relative-3F
     */
    isRelative() {
        return this._scheme === null;
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hierarchical-3F
     */
    isHierarchical() {
        return this._opaque === null;
    }

    /**
     * Returns a new `URI` resulting from merging `other` onto this URI (RFC 3986).
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a/b').merge('c?q=1').toS();
     * // => 'https://example.com/a/c?q=1'
     *
     * @param {string|URI} other
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-merge
     */
    merge(other) {
        const ref = other instanceof URI ? other : URI.parse(other);
        const result = this._clone();
        if (ref._scheme !== null) {
            return ref._clone();
        } else if (ref._host !== null) {
            result._userinfo = ref._userinfo;
            result._host = ref._host;
            result._port = ref._port;
            result._path = URI._removeDotSegments(ref._path || '');
            result._query = ref._query;
            result._fragment = ref._fragment;
            return result;
        } else {
            if (!ref._path) {
                result._query = ref._query !== null ? ref._query : this._query;
            } else if (ref._path.startsWith('/')) {
                result._path = URI._removeDotSegments(ref._path);
                result._query = ref._query;
            } else {
                const base_path = this._path || '';
                const slash_idx = base_path.lastIndexOf('/');
                const merged = slash_idx === -1 ? `/${ref._path}` : `${base_path.slice(0, slash_idx + 1)}${ref._path}`;
                result._path = URI._removeDotSegments(merged);
                result._query = ref._query;
            }
            result._fragment = ref._fragment;
            return result;
        }
    }

    /**
     * Mutates this URI in place by merging `other`, returning `this`.
     *
     * @param {string|URI} other
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-merge-21
     */
    mergeBang(other) {
        const merged = this.merge(other);
        this._copyFrom(merged);
        return this;
    }

    /**
     * Returns a normalized copy (lowercased scheme/host, default port stripped, empty path set to `/` when host present).
     *
     * @example
     *
     * RubyNice.URI.parse('HTTPS://Example.COM:443').normalize().toS();
     * // => 'https://example.com/'
     *
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-normalize
     */
    normalize() {
        const copy = this._clone();
        copy.normalizeBang();
        return copy;
    }

    /**
     * Normalizes this URI in place and returns `this`.
     *
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-normalize-21
     */
    normalizeBang() {
        if (this._scheme !== null) {
            this._scheme = this._scheme.toLowerCase();
        }
        if (this._host !== null) {
            this._host = this._host.toLowerCase();
            if (this._path === '' || this._path === null) {
                this._path = '/';
            }
        }
        if (this._port !== null && this._port === this.getDefaultPort()) {
            this._port = null;
        }
        return this;
    }

    /**
     * Returns a relative `URI` representing the route from `src` to `this`.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a/b/c').routeFrom('https://example.com/a/d').toS();
     * // => 'b/c'
     *
     * @param {string|URI} src
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-route_from
     */
    routeFrom(src) {
        const base = src instanceof URI ? src : URI.parse(src);
        if (
            (this._scheme || '').toLowerCase() !== (base._scheme || '').toLowerCase() ||
            (this._host || '').toLowerCase() !== (base._host || '').toLowerCase() ||
            this.getPort() !== base.getPort()
        ) {
            return this._clone();
        } else {
            const target_parts = (this._path || '/').split('/').slice(1);
            const base_parts = (base._path || '/').split('/').slice(1);
            base_parts.pop();
            let common = 0;
            while (common < target_parts.length && common < base_parts.length && target_parts[common] === base_parts[common]) {
                common += 1;
            }
            const up = new Array(Math.max(0, base_parts.length - common)).fill('..');
            const down = target_parts.slice(common);
            const rel_path = [...up, ...down].join('/') || './';
            return new URI({ path: rel_path, query: this._query, fragment: this._fragment });
        }
    }

    /**
     * Returns a relative `URI` representing the route from `this` to `dst`.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a/d').routeTo('https://example.com/a/b/c').toS();
     * // => 'b/c'
     *
     * @param {string|URI} dst
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-route_to
     */
    routeTo(dst) {
        const target = dst instanceof URI ? dst : URI.parse(dst);
        return target.routeFrom(this);
    }

    /**
     * Returns the selected URI component values in order.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a?x=1').select('scheme', 'host', 'path');
     * // => ['https', 'example.com', '/a']
     *
     * @param {...string} components
     * @returns {Array<string|number|null>}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-select
     */
    select(...components) {
        const getters = {
            scheme: () => this._scheme,
            userinfo: () => this._userinfo,
            user: () => this.getUser(),
            password: () => this.getPassword(),
            host: () => this._host,
            hostname: () => this.getHostname(),
            port: () => this.getPort(),
            registry: () => this._registry,
            path: () => this._path,
            opaque: () => this._opaque,
            query: () => this._query,
            fragment: () => this._fragment,
        };
        return components.map((comp) => {
            if (!Object.prototype.hasOwnProperty.call(getters, comp)) {
                throw new Error(`ArgumentError (expected one of ${Object.keys(getters).join(', ')}, got ${comp})`);
            }
            return getters[comp]();
        });
    }

    /**
     * Compares this URI with another URI for string equality.
     *
     * @param {*} other
     * @returns {boolean}
     */
    isEqual(other) {
        return other instanceof URI && this.toS() === other.toS();
    }

    /**
     * Returns the serialized URI string.
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-to_s
     */
    toS() {
        let out = '';
        if (this._scheme !== null) {
            out += `${this._scheme}:`;
        }
        if (this._opaque !== null) {
            out += this._opaque;
        } else {
            const auth = this.getAuthority();
            if (auth !== null) {
                out += `//${auth}`;
            }
            if (this._path !== null) {
                out += this._path;
            }
            if (this._query !== null) {
                out += `?${this._query}`;
            }
        }
        if (this._fragment !== null) {
            out += `#${this._fragment}`;
        }
        return out;
    }

    /**
     * Alias for `toS()`.
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-to_str
     */
    toStr() {
        return this.toS();
    }

    /**
     * @private
     */
    _clone() {
        return new URI({
            scheme: this._scheme,
            userinfo: this._userinfo,
            host: this._host,
            port: this._port,
            registry: this._registry,
            path: this._path,
            opaque: this._opaque,
            query: this._query,
            fragment: this._fragment,
        });
    }

    /**
     * @private
     */
    _copyFrom(other) {
        this._scheme = other._scheme;
        this._userinfo = other._userinfo;
        this._host = other._host;
        this._port = other._port;
        this._registry = other._registry;
        this._path = other._path;
        this._opaque = other._opaque;
        this._query = other._query;
        this._fragment = other._fragment;
    }

    /**
     * @private
     */
    static _removeDotSegments(path) {
        const parts = path.split('/');
        const stack = [];
        const is_abs = path.startsWith('/');
        const trailing_slash = path.endsWith('/');
        for (let i = 0; i < parts.length; ++i) {
            const seg = parts[i];
            if (seg === '' || seg === '.') {
                continue;
            } else if (seg === '..') {
                if (stack.length > 0 && stack[stack.length - 1] !== '..') {
                    stack.pop();
                } else if (!is_abs) {
                    stack.push('..');
                }
            } else {
                stack.push(seg);
            }
        }
        let res = (is_abs ? '/' : '') + stack.join('/');
        if (trailing_slash && !res.endsWith('/')) {
            res += '/';
        }
        return res;
    }

    /**
     * @private
     */
    static _encodeComponent(str, space_as_plus, allow_star) {
        const bytes = URI._TEXT_ENCODER.encode(str);
        let out = '';
        for (let i = 0; i < bytes.length; ++i) {
            const b = bytes[i];
            if (
                (b >= 0x41 && b <= 0x5a) ||
                (b >= 0x61 && b <= 0x7a) ||
                (b >= 0x30 && b <= 0x39) ||
                b === 0x2d || b === 0x2e || b === 0x5f || b === 0x7e ||
                (allow_star && b === 0x2a)
            ) {
                out += String.fromCharCode(b);
            } else if (space_as_plus && b === 0x20) {
                out += '+';
            } else {
                out += '%' + b.toString(16).toUpperCase().padStart(2, '0');
            }
        }
        return out;
    }

    /**
     * @private
     */
    static _decodeComponent(str, plus_as_space) {
        const input = plus_as_space ? str.replace(/\+/g, ' ') : str;
        const bytes = [];
        for (let i = 0; i < input.length; ++i) {
            if (input[i] === '%' && i + 2 < input.length && /^[0-9a-fA-F]{2}$/.test(input.slice(i + 1, i + 3))) {
                bytes.push(parseInt(input.slice(i + 1, i + 3), 16));
                i += 2;
            } else {
                const encoded = URI._TEXT_ENCODER.encode(input[i]);
                for (let j = 0; j < encoded.length; ++j) {
                    bytes.push(encoded[j]);
                }
            }
        }
        return URI._TEXT_DECODER.decode(new Uint8Array(bytes));
    }
}

/**
 * @private
 */
URI._RFC3986_RE = /^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;

/**
 * @private
 */
URI._DEFAULT_PORTS = {
    http: 80,
    https: 443,
    ftp: 21,
    ssh: 22,
    ws: 80,
    wss: 443,
};

/**
 * @private
 */
URI._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
URI._TEXT_DECODER = new TextDecoder('utf-8');

URI.Generic = URI;
RubyNice.URI = URI;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = URI;
}
//<!-- /MODULE -->//
