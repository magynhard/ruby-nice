//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/**
 * out of scope function only for jsdoc documentation generation purpose
 */
(function () {
    /**
     * RubyNice version to add methods directly to the class by monkey patching
     */
    class String {
        /**
         * Returns a copy of the string with the first character converted to uppercase
         * and the remainder converted to lowercase.
         *
         * **Difference to Ruby:** Uses uppercase instead of Unicode titlecase for the first character
         * (e.g. `"ß".capitalize()` returns `"SS"` instead of `"Ss"`).
         *
         * @example
         *      'hELLO'.capitalize()
         *      // => 'Hello'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-capitalize
         */
        capitalize() {
        }

        /**
         * Convert all characters inside the string
         * into lower case (locale-independent)
         *
         * @example
         *      'this-isAnExample_string'.toDownCase()
         *      // => 'this-isanexample_string'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-downcase
         */
        toDownCase() {
        }

        /**
         * Convert all characters inside the string
         * into upper case (locale-independent)
         *
         * @example
         *  'this-isAnExample_string'.toUpCase()
         *  // => 'THIS-ISANEXAMPLE_STRING'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-upcase
         */
        toUpCase() {
        }

        /**
         * Get first character of the current string
         *
         * @example
         *  'Happy'.getFirst()
         *  // => 'H'
         *
         * @returns {string}
         */
        getFirst() {
        }

        /**
         * Get last character of the current string
         *
         * @example
         *  'Happy'.getLast()
         *  // => 'y'
         *
         * @returns {string}
         */
        getLast() {
        }

        /**
         * Returns a random element of the string
         *
         * @example
         *      'Happy'.getSample()
         *      // => 'H' | 'a' | 'p' | 'y'
         *
         * @returns {Object}
         */
        getSample() {
        }

        /**
         * Matching the pattern (which may be a Regexp or a String).
         *
         * For each match, a result is generated and either added to the result array. If the pattern contains no groups, each individual result consists of the matched string.
         * If the pattern contains groups, each individual result is itself an array containing one entry per group.
         *
         * @example
         *      let a = "cruel world";
         *
         *      a.scan(/\w+/)
         *      // => ["cruel", "world"]
         *
         *      a.scan(/.../)
         *      // => ["cru", "el ", "wor"]
         *
         *      a.scan(/(...)/)
         *      // => [["cru"], ["el "], ["wor"]]
         *
         *      a.scan(/(..)(..)/)
         *      // => [["cr", "ue"], ["l ", "wo"]]
         *
         * @param {string|RegExp} pattern
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-scan
         */
        scan(pattern) {
        }

        /**
         * Returns a copy of the string with leading and trailing ASCII whitespace
         * (`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.
         *
         * Does not strip Unicode non-breaking space (`\u00a0`), matching Ruby.
         *
         * @example
         *      "  hello  ".strip()
         *      // => "hello"
         *
         *      "\0\t\n\v\f\r hello \0\t\n\v\f\r".strip()
         *      // => "hello"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-strip
         */
        strip() {
        }

        /**
         * Returns a copy of the string with leading ASCII whitespace
         * (`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.
         *
         * @example
         *      "  hello  ".lstrip()
         *      // => "hello  "
         *
         *      "\0  hello".lstrip()
         *      // => "hello"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-lstrip
         */
        lstrip() {
        }

        /**
         * Returns a copy of the string with trailing ASCII whitespace
         * (`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.
         *
         * @example
         *      "  hello  ".rstrip()
         *      // => "  hello"
         *
         *      "hello\t\n\r\v\f\0".rstrip()
         *      // => "hello"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-rstrip
         */
        rstrip() {
        }

        /**
         * Returns a new string with the given record separator removed from the end of the string (if present).
         *
         * If `separator` is omitted or `"\n"`, removes one trailing `\r\n`, `\n`, or `\r`.
         * If `separator` is `null`, returns the string unchanged.
         * If `separator` is `""` (paragraph mode), removes all trailing `\n` and `\r\n` sequences.
         *
         * @example
         *      "hello\r\n".chomp()
         *      // => "hello"
         *
         *      "hello\n\r\n".chomp("")
         *      // => "hello"
         *
         *      "hello".chomp("llo")
         *      // => "he"
         *
         * @param {string|null} [separator]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chomp
         */
        chomp(separator) {
        }

        /**
         * Returns a new string with the last character removed.
         * If the string ends with `\r\n`, both characters are removed.
         * Applying `chop` to an empty string returns `""`.
         *
         * @example
         *      "string\r\n".chop()
         *      // => "string"
         *
         *      "string".chop()
         *      // => "strin"
         *
         *      "a🚀".chop()
         *      // => "a"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chop
         */
        chop() {
        }

        /**
         * Returns a copy of the string with uppercase characters converted to lowercase
         * and lowercase characters converted to uppercase (locale-independent).
         *
         * @example
         *      "Hello".swapcase()
         *      // => "hELLO"
         *
         *      "ÄöÜ".swapcase()
         *      // => "äÖü"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-swapcase
         */
        swapcase() {
        }

        /**
         * Returns a new string with the characters from the string in reverse order,
         * preserving Unicode code points / surrogate pairs.
         *
         * @example
         *      "stressed".reverse()
         *      // => "desserts"
         *
         *      "a🚀b".reverse()
         *      // => "b🚀a"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-reverse
         */
        reverse() {
        }

        /**
         * Returns an array of Unicode characters (code points) in the string.
         *
         * @example
         *      "a🚀b".chars()
         *      // => ["a", "🚀", "b"]
         *
         *      "".chars()
         *      // => []
         *
         * @returns {Array<string>}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chars
         */
        chars() {
        }

        /**
         * Returns an array of lines in the string, splitting by `separator` (default `"\n"`).
         *
         * Supports `separator = ""` (paragraph mode), `separator = null` (single element),
         * and `{ chomp: true }` to strip trailing separators from each line.
         *
         * @example
         *      "hello\nworld\n".lines()
         *      // => ["hello\n", "world\n"]
         *
         *      "hello\r\nworld\r\n".lines({ chomp: true })
         *      // => ["hello", "world"]
         *
         *      "a\n\nb\n".lines("", { chomp: true })
         *      // => ["a", "b\n"]
         *
         * @param {string|null|Object} [separator_or_options="\n"]
         * @param {Object} [options]
         * @returns {Array<string>}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-lines
         */
        lines(separator_or_options, options) {
        }

        /**
         * Builds a set of characters from the arguments using Ruby's character selector syntax
         * (ranges `a-z`, `^` negation, `\` escapes, intersection across multiple arguments)
         * and collapses runs of the same matching character into a single character.
         *
         * With no arguments, all runs of identical characters are squeezed.
         *
         * @example
         *      "yellow moon".squeeze()
         *      // => "yelow mon"
         *
         *      "putters shoot balls".squeeze("m-z")
         *      // => "puters shot balls"
         *
         *      "aabbccdd".squeeze("a-c", "^b")
         *      // => "abbcdd"
         *
         * @param {...string} [selectors]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-squeeze
         */
        squeeze(...selectors) {
        }

        /**
         * Returns a copy of the string with the characters in `from_str` replaced
         * by the corresponding characters in `to_str`.
         *
         * Supports Ruby character selector syntax (`a-z` ranges, leading `^` negation in `from_str`, `\` escapes).
         * If `to_str` is empty, matching characters are deleted.
         * If `to_str` is shorter than `from_str`, its last character is repeated.
         *
         * @example
         *      "hello".tr("el", "ip")
         *      // => "hippo"
         *
         *      "hello".tr("^aeiou", "*")
         *      // => "*e**o"
         *
         *      "hello".tr("el", "")
         *      // => "ho"
         *
         * @param {string} from_str
         * @param {string} to_str
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-tr
         */
        tr(from_str, to_str) {
        }

        /**
         * Returns a copy of the string with leading `prefix` deleted if present.
         *
         * @example
         *      "hello".deletePrefix("hel")
         *      // => "lo"
         *
         *      "hello".deletePrefix("lo")
         *      // => "hello"
         *
         * @param {string} prefix
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete_prefix
         */
        deletePrefix(prefix) {
        }

        /**
         * Returns a copy of the string with trailing `suffix` deleted if present.
         *
         * @example
         *      "hello".deleteSuffix("llo")
         *      // => "he"
         *
         *      "hello".deleteSuffix("hel")
         *      // => "hello"
         *
         * @param {string} suffix
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete_suffix
         */
        deleteSuffix(suffix) {
        }

        /**
         * Returns `true` if the string has a length of zero, `false` otherwise.
         *
         * @example
         *      "".isEmpty()
         *      // => true
         *
         *      " ".isEmpty()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-empty-3F
         */
        isEmpty() {
        }

        /**
         * Centers the string in `width` (measured in Unicode code points).
         * If `width` is greater than the string's character length, returns a new string of length `width`
         * padded on both sides with `pad_str` (default `" "`).
         *
         * @example
         *      "hello".center(4)
         *      // => "hello"
         *
         *      "hello".center(10, "123")
         *      // => "12hello123"
         *
         * @param {number} width
         * @param {string} [pad_str=" "]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-center
         */
        center(width, pad_str) {
        }

        /**
         * Left-justifies the string in `width` (measured in Unicode code points).
         * If `width` is greater than the string's character length, returns a new string of length `width`
         * padded on the right with `pad_str` (default `" "`).
         *
         * @example
         *      "hello".ljust(10, "1234")
         *      // => "hello12341"
         *
         * @param {number} width
         * @param {string} [pad_str=" "]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-ljust
         */
        ljust(width, pad_str) {
        }

        /**
         * Right-justifies the string in `width` (measured in Unicode code points).
         * If `width` is greater than the string's character length, returns a new string of length `width`
         * padded on the left with `pad_str` (default `" "`).
         *
         * @example
         *      "hello".rjust(10, "1234")
         *      // => "12341hello"
         *
         * @param {number} width
         * @param {string} [pad_str=" "]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-rjust
         */
        rjust(width, pad_str) {
        }
    }
});
//<!-- /DOC -->//

Object.defineProperty(String.prototype, 'capitalize', {
    /**
     * Returns a copy of the string with the first character converted to uppercase
     * and the remainder converted to lowercase.
     *
     * **Difference to Ruby:** Uses uppercase instead of Unicode titlecase for the first character
     * (e.g. `"ß".capitalize()` returns `"SS"` instead of `"Ss"`).
     *
     * @example
     *  'hELLO'.capitalize()
     *  // => 'Hello'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-capitalize
     */
    value: function capitalize() {
        const chars = [...this];
        if (chars.length === 0) {
            return '';
        }
        return chars[0].toUpperCase() + chars.slice(1).join('').toLowerCase();
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'toDownCase', {
    /**
     * Convert all characters inside the string
     * into lower case (locale-independent)
     *
     * @example
     *  'this-isAnExample_string'.toDownCase()
     *  // => 'this-isanexample_string'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-downcase
     */
    value: function toDownCase() {
        return this.toLowerCase();
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'toUpCase', {
    /**
     * Convert all characters inside the string
     * into upper case (locale-independent)
     *
     * @example conversion
     *      'this-isAnExample_string'.toUpCase() // => 'THIS-ISANEXAMPLE_STRING'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-upcase
     */
    value: function toUpCase() {
        return this.toUpperCase();
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'getFirst', {
    /**
     * Get first character of the current string
     *
     * @example
     *  'Happy'.getFirst()
     *  // => 'H'
     *
     * @returns {string}
     */
    value: function getFirst() {
        return this[0];
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'getLast', {
    /**
     * Get last character of the current string
     *
     * @example
     *  'Happy'.getLast()
     *  // => 'y'
     *
     * @returns {string}
     */
    value: function getLast() {
        return this[this.length - 1];
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'getSample', {
    /**
     * Returns a random element of the string
     *
     * @example
     *      'Happy'.getSample()
     *      // => 'H' | 'a' | 'p' | 'y'
     *
     * @returns {Object}
     */
    value: function getSample() {
        const random_index = Math.floor(Math.random() * this.length);
        return this[random_index];
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'scan', {
    /**
     * Matching the pattern (which may be a Regexp or a String).
     *
     * For each match, a result is generated and either added to the result array. If the pattern contains no groups, each individual result consists of the matched string.
     * If the pattern contains groups, each individual result is itself an array containing one entry per group.
     *
     * @example
     *      let a = "cruel world";
     *
     *      a.scan(/\w+/)
     *      // => ["cruel", "world"]
     *
     *      a.scan(/.../)
     *      // => ["cru", "el ", "wor"]
     *
     *      a.scan(/(...)/)
     *      // => [["cru"], ["el "], ["wor"]]
     *
     *      a.scan(/(..)(..)/)
     *      // => [["cr", "ue"], ["l ", "wo"]]
     *
     * @param {string|RegExp} pattern
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-scan
     */
    value: function scan(pattern) {
        if(typeof pattern === "undefined") {
            throw new Error(`ArgumentError (wrong number of arguments (given 0, expected 1))`);
        }
        const escapeRegExp = (string) => {
            return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
        };
        if(Typifier.isString(pattern)) {
            pattern = new RegExp(escapeRegExp(pattern),'gm');
        } else {
            // add mandatory global option
            let new_flags = pattern.flags;
            if(!new_flags.includes("g")) new_flags += "g";
            pattern = new RegExp(pattern.source, new_flags);
        }
        const contains_groups = !!(pattern.source.match(/(^\(|[^\\]\()/));
        if(!contains_groups) {
            return [...this.matchAll(pattern)].map(e => e[0]);
        }
        const original_index = pattern.lastIndex;
        pattern.lastIndex = 0;
        let results = [];
        let res = null;
        while(res = pattern.exec(this)) {
            results.push(res.slice(1));
            if(pattern.lastIndex === 0) {
                break;
            }
        }
        pattern.lastIndex = original_index;
        return results;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'strip', {
    /**
     * Returns a copy of the string with leading and trailing ASCII whitespace
     * (`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.
     *
     * Does not strip Unicode non-breaking space (`\u00a0`), matching Ruby.
     *
     * @example
     *      "  hello  ".strip()
     *      // => "hello"
     *
     *      "\0\t\n\v\f\r hello \0\t\n\v\f\r".strip()
     *      // => "hello"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-strip
     */
    value: function strip() {
        return this.replace(/^[\0\t\n\v\f\r ]+|[\0\t\n\v\f\r ]+$/g, '');
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'lstrip', {
    /**
     * Returns a copy of the string with leading ASCII whitespace
     * (`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.
     *
     * @example
     *      "  hello  ".lstrip()
     *      // => "hello  "
     *
     *      "\0  hello".lstrip()
     *      // => "hello"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-lstrip
     */
    value: function lstrip() {
        return this.replace(/^[\0\t\n\v\f\r ]+/, '');
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'rstrip', {
    /**
     * Returns a copy of the string with trailing ASCII whitespace
     * (`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.
     *
     * @example
     *      "  hello  ".rstrip()
     *      // => "  hello"
     *
     *      "hello\t\n\r\v\f\0".rstrip()
     *      // => "hello"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-rstrip
     */
    value: function rstrip() {
        return this.replace(/[\0\t\n\v\f\r ]+$/, '');
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'chomp', {
    /**
     * Returns a new string with the given record separator removed from the end of the string (if present).
     *
     * If `separator` is omitted or `"\n"`, removes one trailing `\r\n`, `\n`, or `\r`.
     * If `separator` is `null`, returns the string unchanged.
     * If `separator` is `""` (paragraph mode), removes all trailing `\n` and `\r\n` sequences.
     *
     * @example
     *      "hello\r\n".chomp()
     *      // => "hello"
     *
     *      "hello\n\r\n".chomp("")
     *      // => "hello"
     *
     *      "hello".chomp("llo")
     *      // => "he"
     *
     * @param {string|null} [separator]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chomp
     */
    value: function chomp(separator) {
        if (typeof separator === 'undefined' || separator === '\n') {
            return this.replace(/(?:\r\n|\r|\n)$/, '');
        }
        if (separator === null) {
            return String(this);
        }
        if (typeof separator !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(separator)} into String)`);
        }
        if (separator === '') {
            return this.replace(/(?:\r?\n)+$/, '');
        }
        return this.endsWith(separator) ? this.slice(0, this.length - separator.length) : String(this);
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'chop', {
    /**
     * Returns a new string with the last character removed.
     * If the string ends with `\r\n`, both characters are removed.
     * Applying `chop` to an empty string returns `""`.
     *
     * @example
     *      "string\r\n".chop()
     *      // => "string"
     *
     *      "string".chop()
     *      // => "strin"
     *
     *      "a🚀".chop()
     *      // => "a"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chop
     */
    value: function chop() {
        if (this.length === 0) {
            return '';
        }
        if (this.endsWith('\r\n')) {
            return this.slice(0, -2);
        }
        return [...this].slice(0, -1).join('');
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'swapcase', {
    /**
     * Returns a copy of the string with uppercase characters converted to lowercase
     * and lowercase characters converted to uppercase (locale-independent).
     *
     * @example
     *      "Hello".swapcase()
     *      // => "hELLO"
     *
     *      "ÄöÜ".swapcase()
     *      // => "äÖü"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-swapcase
     */
    value: function swapcase() {
        const str_chars = [...this];
        let result = '';
        for (let i = 0; i < str_chars.length; i++) {
            const ch = str_chars[i];
            const lower = ch.toLowerCase();
            if (lower !== ch) {
                result += lower;
            } else {
                result += ch.toUpperCase();
            }
        }
        return result;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'reverse', {
    /**
     * Returns a new string with the characters from the string in reverse order,
     * preserving Unicode code points / surrogate pairs.
     *
     * @example
     *      "stressed".reverse()
     *      // => "desserts"
     *
     *      "a🚀b".reverse()
     *      // => "b🚀a"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-reverse
     */
    value: function reverse() {
        return [...this].reverse().join('');
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'chars', {
    /**
     * Returns an array of Unicode characters (code points) in the string.
     *
     * @example
     *      "a🚀b".chars()
     *      // => ["a", "🚀", "b"]
     *
     *      "".chars()
     *      // => []
     *
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chars
     */
    value: function chars() {
        return [...this];
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'lines', {
    /**
     * Returns an array of lines in the string, splitting by `separator` (default `"\n"`).
     *
     * Supports `separator = ""` (paragraph mode), `separator = null` (single element),
     * and `{ chomp: true }` to strip trailing separators from each line.
     *
     * @example
     *      "hello\nworld\n".lines()
     *      // => ["hello\n", "world\n"]
     *
     *      "hello\r\nworld\r\n".lines({ chomp: true })
     *      // => ["hello", "world"]
     *
     *      "a\n\nb\n".lines("", { chomp: true })
     *      // => ["a", "b\n"]
     *
     * @param {string|null|Object} [separator_or_options="\n"]
     * @param {Object} [options]
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-lines
     */
    value: function lines(separator_or_options, options) {
        let separator = '\n';
        let resolved_options = {};
        if (arguments.length === 1) {
            if (Typifier.isObject(separator_or_options)) {
                resolved_options = separator_or_options;
            } else if (typeof separator_or_options !== 'undefined') {
                separator = separator_or_options;
            }
        } else if (arguments.length >= 2) {
            if (typeof separator_or_options !== 'undefined') {
                separator = separator_or_options;
            }
            if (typeof options !== 'undefined' && options !== null) {
                if (!Typifier.isObject(options)) {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options)} into Hash)`);
                }
                resolved_options = options;
            }
        }
        if (separator !== null && typeof separator !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(separator)} into String)`);
        }
        if (this.length === 0) {
            return [];
        }
        const chomp = Boolean(resolved_options.chomp);
        if (separator === null) {
            return [String(this)];
        }
        const result = [];
        if (separator === '') {
            const para_regex = /(?:\r?\n){2,}/g;
            let pos = 0;
            let match = null;
            while ((match = para_regex.exec(this)) !== null) {
                const body = this.slice(pos, match.index);
                if (chomp) {
                    result.push(body);
                } else {
                    const nl_tokens = match[0].match(/\r?\n/g);
                    result.push(body + nl_tokens[0] + nl_tokens[1]);
                }
                pos = match.index + match[0].length;
            }
            if (pos < this.length) {
                result.push(this.slice(pos));
            }
            return result;
        }
        let pos = 0;
        let idx = this.indexOf(separator, pos);
        while (idx !== -1) {
            let chunk = this.slice(pos, idx);
            if (chomp) {
                if (separator === '\n' && chunk.endsWith('\r')) {
                    chunk = chunk.slice(0, -1);
                }
                result.push(chunk);
            } else {
                result.push(chunk + separator);
            }
            pos = idx + separator.length;
            idx = this.indexOf(separator, pos);
        }
        if (pos < this.length) {
            result.push(this.slice(pos));
        }
        return result;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

(function () {
    function _parseSelector(selector_str, allow_negation) {
        const str_chars = [...selector_str];
        let negated = false;
        let idx = 0;
        if (allow_negation && str_chars[0] === '^' && str_chars.length > 1) {
            negated = true;
            idx = 1;
        }
        const intervals = [];
        let pending_char = null;
        while (idx < str_chars.length) {
            if (pending_char !== null && str_chars[idx] === '-' && idx + 1 < str_chars.length) {
                const end_char = str_chars[idx + 1];
                const start_cp = pending_char.codePointAt(0);
                const end_cp = end_char.codePointAt(0);
                if (start_cp > end_cp) {
                    throw new Error(`ArgumentError (invalid range "${pending_char}-${end_char}" in string transliteration)`);
                }
                intervals.push([start_cp, end_cp]);
                pending_char = null;
                idx += 2;
            } else {
                if (pending_char !== null) {
                    const cp = pending_char.codePointAt(0);
                    intervals.push([cp, cp]);
                }
                let next_char;
                if (str_chars[idx] === '\\' && idx + 1 < str_chars.length) {
                    next_char = str_chars[idx + 1];
                    idx += 2;
                } else {
                    next_char = str_chars[idx];
                    idx += 1;
                }
                pending_char = next_char;
            }
        }
        if (pending_char !== null) {
            const cp = pending_char.codePointAt(0);
            intervals.push([cp, cp]);
        }
        return { negated, intervals };
    }

    function _matchesSelector(parsed, cp) {
        let found = false;
        for (let i = 0; i < parsed.intervals.length; i++) {
            const range = parsed.intervals[i];
            if (cp >= range[0] && cp <= range[1]) {
                found = true;
                break;
            }
        }
        return parsed.negated ? !found : found;
    }

    function _intervalLength(intervals) {
        let total = 0;
        for (let i = 0; i < intervals.length; i++) {
            total += intervals[i][1] - intervals[i][0] + 1;
        }
        return total;
    }

    function _charAtIntervalIndex(intervals, target_index) {
        let offset = target_index;
        for (let i = 0; i < intervals.length; i++) {
            const start_cp = intervals[i][0];
            const len = intervals[i][1] - start_cp + 1;
            if (offset < len) {
                return String.fromCodePoint(start_cp + offset);
            }
            offset -= len;
        }
        return '';
    }

    Object.defineProperty(String.prototype, 'squeeze', {
        /**
         * Builds a set of characters from the arguments using Ruby's character selector syntax
         * (ranges `a-z`, `^` negation, `\` escapes, intersection across multiple arguments)
         * and collapses runs of the same matching character into a single character.
         *
         * With no arguments, all runs of identical characters are squeezed.
         *
         * @example
         *      "yellow moon".squeeze()
         *      // => "yelow mon"
         *
         *      "putters shoot balls".squeeze("m-z")
         *      // => "puters shot balls"
         *
         *      "aabbccdd".squeeze("a-c", "^b")
         *      // => "abbcdd"
         *
         * @param {...string} [selectors]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-squeeze
         */
        value: function squeeze(...selectors) {
            const parsed_selectors = [];
            for (let i = 0; i < selectors.length; i++) {
                if (typeof selectors[i] !== 'string') {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(selectors[i])} into String)`);
                }
                parsed_selectors.push(_parseSelector(selectors[i], true));
            }
            if (this.length === 0) {
                return '';
            }
            const str_chars = [...this];
            let result = '';
            let prev_char = null;
            for (let i = 0; i < str_chars.length; i++) {
                const ch = str_chars[i];
                if (ch === prev_char) {
                    if (parsed_selectors.length === 0) {
                        continue;
                    }
                    const cp = ch.codePointAt(0);
                    let all_match = true;
                    for (let j = 0; j < parsed_selectors.length; j++) {
                        if (!_matchesSelector(parsed_selectors[j], cp)) {
                            all_match = false;
                            break;
                        }
                    }
                    if (all_match) {
                        continue;
                    }
                }
                result += ch;
                prev_char = ch;
            }
            return result;
        },
        writable: true,
        configurable: true,
        enumerable: false
    });

    Object.defineProperty(String.prototype, 'tr', {
        /**
         * Returns a copy of the string with the characters in `from_str` replaced
         * by the corresponding characters in `to_str`.
         *
         * Supports Ruby character selector syntax (`a-z` ranges, leading `^` negation in `from_str`, `\` escapes).
         * If `to_str` is empty, matching characters are deleted.
         * If `to_str` is shorter than `from_str`, its last character is repeated.
         *
         * @example
         *      "hello".tr("el", "ip")
         *      // => "hippo"
         *
         *      "hello".tr("^aeiou", "*")
         *      // => "*e**o"
         *
         *      "hello".tr("el", "")
         *      // => "ho"
         *
         * @param {string} from_str
         * @param {string} to_str
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-tr
         */
        value: function tr(from_str, to_str) {
            if (arguments.length < 2) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
            }
            if (typeof from_str !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(from_str)} into String)`);
            }
            if (typeof to_str !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(to_str)} into String)`);
            }
            if (this.length === 0) {
                return '';
            }
            const parsed_from = _parseSelector(from_str, true);
            const parsed_to = _parseSelector(to_str, false);
            const to_len = _intervalLength(parsed_to.intervals);
            const last_to_char = to_len > 0 ? _charAtIntervalIndex(parsed_to.intervals, to_len - 1) : '';
            const str_chars = [...this];
            let result = '';
            for (let i = 0; i < str_chars.length; i++) {
                const ch = str_chars[i];
                const cp = ch.codePointAt(0);
                if (parsed_from.negated) {
                    if (_matchesSelector(parsed_from, cp)) {
                        if (to_len > 0) {
                            result += last_to_char;
                        }
                    } else {
                        result += ch;
                    }
                } else {
                    let matched_index = -1;
                    let offset_base = 0;
                    for (let j = 0; j < parsed_from.intervals.length; j++) {
                        const range = parsed_from.intervals[j];
                        if (cp >= range[0] && cp <= range[1]) {
                            matched_index = offset_base + (cp - range[0]);
                        }
                        offset_base += range[1] - range[0] + 1;
                    }
                    if (matched_index === -1) {
                        result += ch;
                    } else if (to_len > 0) {
                        result += matched_index >= to_len - 1
                            ? last_to_char
                            : _charAtIntervalIndex(parsed_to.intervals, matched_index);
                    }
                }
            }
            return result;
        },
        writable: true,
        configurable: true,
        enumerable: false
    });
})();

Object.defineProperty(String.prototype, 'deletePrefix', {
    /**
     * Returns a copy of the string with leading `prefix` deleted if present.
     *
     * @example
     *      "hello".deletePrefix("hel")
     *      // => "lo"
     *
     *      "hello".deletePrefix("lo")
     *      // => "hello"
     *
     * @param {string} prefix
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete_prefix
     */
    value: function deletePrefix(prefix) {
        if (typeof prefix === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof prefix !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(prefix)} into String)`);
        }
        return this.startsWith(prefix) ? this.slice(prefix.length) : String(this);
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'deleteSuffix', {
    /**
     * Returns a copy of the string with trailing `suffix` deleted if present.
     *
     * @example
     *      "hello".deleteSuffix("llo")
     *      // => "he"
     *
     *      "hello".deleteSuffix("hel")
     *      // => "hello"
     *
     * @param {string} suffix
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete_suffix
     */
    value: function deleteSuffix(suffix) {
        if (typeof suffix === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof suffix !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(suffix)} into String)`);
        }
        return suffix !== '' && this.endsWith(suffix) ? this.slice(0, this.length - suffix.length) : String(this);
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(String.prototype, 'isEmpty', {
    /**
     * Returns `true` if the string has a length of zero, `false` otherwise.
     *
     * @example
     *      "".isEmpty()
     *      // => true
     *
     *      " ".isEmpty()
     *      // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-empty-3F
     */
    value: function isEmpty() {
        return this.length === 0;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

(function () {
    function _validatePadArgs(width, pad_str) {
        if (typeof width === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof width !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(width)} into Integer)`);
        }
        if (!Number.isFinite(width)) {
            throw new Error(`RangeError (float ${width} out of range of integer)`);
        }
        const resolved_pad = typeof pad_str === 'undefined' ? ' ' : pad_str;
        if (typeof resolved_pad !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_pad)} into String)`);
        }
        if (resolved_pad.length === 0) {
            throw new Error('ArgumentError (zero width padding)');
        }
        return {
            target_width: Math.trunc(width),
            pad_chars: [...resolved_pad],
        };
    }

    function _buildPadding(pad_chars, count) {
        let out = '';
        for (let i = 0; i < count; i++) {
            out += pad_chars[i % pad_chars.length];
        }
        return out;
    }

    Object.defineProperty(String.prototype, 'center', {
        /**
         * Centers the string in `width` (measured in Unicode code points).
         * If `width` is greater than the string's character length, returns a new string of length `width`
         * padded on both sides with `pad_str` (default `" "`).
         *
         * @example
         *      "hello".center(4)
         *      // => "hello"
         *
         *      "hello".center(10, "123")
         *      // => "12hello123"
         *
         * @param {number} width
         * @param {string} [pad_str=" "]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-center
         */
        value: function center(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            const total_pad = target_width - char_len;
            const left_len = Math.floor(total_pad / 2);
            const right_len = total_pad - left_len;
            return _buildPadding(pad_chars, left_len) + this + _buildPadding(pad_chars, right_len);
        },
        writable: true,
        configurable: true,
        enumerable: false
    });

    Object.defineProperty(String.prototype, 'ljust', {
        /**
         * Left-justifies the string in `width` (measured in Unicode code points).
         * If `width` is greater than the string's character length, returns a new string of length `width`
         * padded on the right with `pad_str` (default `" "`).
         *
         * @example
         *      "hello".ljust(10, "1234")
         *      // => "hello12341"
         *
         * @param {number} width
         * @param {string} [pad_str=" "]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-ljust
         */
        value: function ljust(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            return this + _buildPadding(pad_chars, target_width - char_len);
        },
        writable: true,
        configurable: true,
        enumerable: false
    });

    Object.defineProperty(String.prototype, 'rjust', {
        /**
         * Right-justifies the string in `width` (measured in Unicode code points).
         * If `width` is greater than the string's character length, returns a new string of length `width`
         * padded on the left with `pad_str` (default `" "`).
         *
         * @example
         *      "hello".rjust(10, "1234")
         *      // => "12341hello"
         *
         * @param {number} width
         * @param {string} [pad_str=" "]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-rjust
         */
        value: function rjust(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            return _buildPadding(pad_chars, target_width - char_len) + this;
        },
        writable: true,
        configurable: true,
        enumerable: false
    });
})();

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'String';
}
//<!-- /MODULE -->//