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

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'String';
}
//<!-- /MODULE -->//