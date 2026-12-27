//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * CGI escaping and query parsing utilities matching Ruby 4.0 `CGI::Escape` (and `CGI.parse`).
 *
 * Works in both Node.js and browser environments with zero runtime dependencies.
 *
 */
class CGI {
    /**
     * Escapes special HTML characters (`&`, `"`, `'`, `<`, `>`) into HTML entities.
     *
     * @example
     *
     * RubyNice.CGI.escapeHTML('a<b>c&"d"\'e');
     * // => 'a&lt;b&gt;c&amp;&quot;d&quot;&#39;e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_html
     */
    static escapeHTML(str) {
        const self = CGI;
        self._assertString(str);
        return str.replace(/[&"'<>]/g, (ch) => self._HTML_ESCAPE_MAP[ch]);
    }

    /**
     * CamelCase alias for `CGI.escapeHTML()`.
     *
     * @example
     *
     * RubyNice.CGI.escapeHtml('<script>alert(1)</script>');
     * // => '&lt;script&gt;alert(1)&lt;/script&gt;'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
     */
    static escapeHtml(str) {
        return CGI.escapeHTML(str);
    }

    /**
     * Short alias for `CGI.escapeHTML()` (mirrors Ruby `ERB::Util.h` / `CGI.h`).
     *
     * @example
     *
     * RubyNice.CGI.h('<b>hi</b>');
     * // => '&lt;b&gt;hi&lt;/b&gt;'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
     */
    static h(str) {
        return CGI.escapeHTML(str);
    }

    /**
     * Unescapes HTML entities (`&amp;`, `&quot;`, `&apos;`, `&lt;`, `&gt;`, decimal `&#NNN;`,
     * and hexadecimal `&#xHHH;`) back into characters.
     *
     * @example
     *
     * RubyNice.CGI.unescapeHTML('&lt;b&gt;&amp;&quot;&#39;&#x27;&#65;');
     * // => '<b>&"\'\'\'A'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeHTML
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_html
     */
    static unescapeHTML(str) {
        const self = CGI;
        self._assertString(str);
        return str.replace(/&(amp|quot|apos|lt|gt|#0*[0-9]+|#[xX]0*[0-9a-fA-F]+);/g, (match, entity) => {
            if (Object.prototype.hasOwnProperty.call(self._HTML_UNESCAPE_MAP, entity)) {
                return self._HTML_UNESCAPE_MAP[entity];
            } else if (entity[0] === '#') {
                const is_hex = entity[1] === 'x' || entity[1] === 'X';
                const code = parseInt(entity.slice(is_hex ? 2 : 1), is_hex ? 16 : 10);
                if (Number.isInteger(code) && code >= 0 && code <= 0x10ffff) {
                    return String.fromCodePoint(code);
                } else {
                    return match;
                }
            } else {
                return match;
            }
        });
    }

    /**
     * CamelCase alias for `CGI.unescapeHTML()`.
     *
     * @example
     *
     * RubyNice.CGI.unescapeHtml('&lt;a&gt;');
     * // => '<a>'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeHTML
     */
    static unescapeHtml(str) {
        return CGI.unescapeHTML(str);
    }

    /**
     * Escapes only the specified HTML elements (tags) case-insensitively.
     *
     * @example
     *
     * RubyNice.CGI.escapeElement('<BR><A HREF="url">x</A><IMG>', 'A', 'IMG');
     * // => '<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;&lt;IMG&gt;'
     *
     * @param {string} str
     * @param {...string} elements
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeElement
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_element
     */
    static escapeElement(str, ...elements) {
        const self = CGI;
        self._assertString(str);
        if (elements.length === 0) {
            return str;
        } else {
            const escaped_names = elements.map((el) => String(el).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            const regex = new RegExp(`</?(?:${escaped_names.join('|')})(?![A-Za-z0-9_:-])[^>]*>`, 'gi');
            return str.replace(regex, (tag) => self.escapeHTML(tag));
        }
    }

    /**
     * Unescapes only the specified HTML elements (tags) case-insensitively.
     *
     * @example
     *
     * RubyNice.CGI.unescapeElement('<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;', 'A');
     * // => '<BR><A HREF="url">x</A>'
     *
     * @param {string} str
     * @param {...string} elements
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeElement
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_element
     */
    static unescapeElement(str, ...elements) {
        const self = CGI;
        self._assertString(str);
        if (elements.length === 0) {
            return str;
        } else {
            const escaped_names = elements.map((el) => String(el).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            const regex = new RegExp(`&lt;/?(?:${escaped_names.join('|')})(?![A-Za-z0-9_:-])(?:(?!&gt;).)*&gt;`, 'gi');
            return str.replace(regex, (tag) => self.unescapeHTML(tag));
        }
    }

    /**
     * URL-encodes a string using `application/x-www-form-urlencoded` rules (spaces become `+`,
     * UTF-8 bytes outside `A-Za-z0-9_.-~` are percent-encoded).
     *
     * @example
     *
     * RubyNice.CGI.escape('a b+c/d~e-f_g.h!');
     * // => 'a+b%2Bc%2Fd~e-f_g.h%21'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape
     */
    static escape(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentEncode(str, true);
    }

    /**
     * URL-decodes an `application/x-www-form-urlencoded` string (`+` becomes space,
     * percent-encoded UTF-8 sequences are decoded).
     *
     * @example
     *
     * RubyNice.CGI.unescape('a+b%2Bc%2Fd%C3%A4');
     * // => 'a b+c/dä'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape
     */
    static unescape(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentDecode(str, true);
    }

    /**
     * Percent-encodes a string according to RFC 3986 (spaces become `%20`).
     *
     * @example
     *
     * RubyNice.CGI.escapeURIComponent('a b+c/d~e-f_g.h!');
     * // => 'a%20b%2Bc%2Fd~e-f_g.h%21'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeURIComponent
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_uri_component
     */
    static escapeURIComponent(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentEncode(str, false);
    }

    /**
     * CamelCase alias for `CGI.escapeURIComponent()`.
     *
     * @example
     *
     * RubyNice.CGI.escapeUriComponent('a b/c');
     * // => 'a%20b%2Fc'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeURIComponent
     */
    static escapeUriComponent(str) {
        return CGI.escapeURIComponent(str);
    }

    /**
     * Decodes an RFC 3986 percent-encoded URI component (`+` is preserved literally).
     *
     * @example
     *
     * RubyNice.CGI.unescapeURIComponent('a%20b%2Bc%2Fd+e');
     * // => 'a b+c/d+e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeURIComponent
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_uri_component
     */
    static unescapeURIComponent(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentDecode(str, false);
    }

    /**
     * CamelCase alias for `CGI.unescapeURIComponent()`.
     *
     * @example
     *
     * RubyNice.CGI.unescapeUriComponent('a%20b+c');
     * // => 'a b+c'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeURIComponent
     */
    static unescapeUriComponent(str) {
        return CGI.unescapeURIComponent(str);
    }

    /**
     * Parses a URL query string into a plain object mapping each key to an array of values,
     * mirroring Ruby `CGI.parse`.
     *
     * @example
     *
     * RubyNice.CGI.parse('a=1&b=2&a=3&flag');
     * // => { a: ['1', '3'], b: ['2'], flag: [''] }
     *
     * @param {string} query_string
     * @returns {Object<string, string[]>}
     */
    static parse(query_string) {
        const self = CGI;
        self._assertString(query_string);
        const result = {};
        if (query_string.length === 0) {
            return result;
        } else {
            const parts = query_string.split(/[&;]/);
            for (let i = 0; i < parts.length; ++i) {
                const pair = parts[i];
                if (pair.length === 0) {
                    continue;
                }
                const eq_idx = pair.indexOf('=');
                const raw_key = eq_idx === -1 ? pair : pair.slice(0, eq_idx);
                const raw_val = eq_idx === -1 ? '' : pair.slice(eq_idx + 1);
                const key = self.unescape(raw_key);
                const val = self.unescape(raw_val);
                if (!Object.prototype.hasOwnProperty.call(result, key)) {
                    Object.defineProperty(result, key, {
                        value: [val],
                        writable: true,
                        enumerable: true,
                        configurable: true,
                    });
                } else {
                    result[key].push(val);
                }
            }
            return result;
        }
    }

    /**
     * @private
     */
    static _assertString(str) {
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
    }

    /**
     * @private
     */
    static _percentEncode(str, space_as_plus) {
        const bytes = CGI._TEXT_ENCODER.encode(str);
        let out = '';
        for (let i = 0; i < bytes.length; ++i) {
            const b = bytes[i];
            if (
                (b >= 0x41 && b <= 0x5a) ||
                (b >= 0x61 && b <= 0x7a) ||
                (b >= 0x30 && b <= 0x39) ||
                b === 0x2d || b === 0x2e || b === 0x5f || b === 0x7e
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
    static _percentDecode(str, plus_as_space) {
        const input = plus_as_space ? str.replace(/\+/g, ' ') : str;
        const bytes = [];
        for (let i = 0; i < input.length; ++i) {
            if (input[i] === '%' && i + 2 < input.length && /^[0-9a-fA-F]{2}$/.test(input.slice(i + 1, i + 3))) {
                bytes.push(parseInt(input.slice(i + 1, i + 3), 16));
                i += 2;
            } else {
                const encoded = CGI._TEXT_ENCODER.encode(input[i]);
                for (let j = 0; j < encoded.length; ++j) {
                    bytes.push(encoded[j]);
                }
            }
        }
        return CGI._TEXT_DECODER.decode(new Uint8Array(bytes));
    }
}

/**
 * @private
 */
CGI._HTML_ESCAPE_MAP = {
    '&': '&amp;',
    '"': '&quot;',
    "'": '&#39;',
    '<': '&lt;',
    '>': '&gt;',
};

/**
 * @private
 */
CGI._HTML_UNESCAPE_MAP = {
    amp: '&',
    quot: '"',
    apos: "'",
    lt: '<',
    gt: '>',
};

/**
 * @private
 */
CGI._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
CGI._TEXT_DECODER = new TextDecoder('utf-8');

RubyNice.CGI = CGI;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CGI;
}
//<!-- /MODULE -->//
