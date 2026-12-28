//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/* v8 ignore start */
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
         * **Ruby alias:** `rb_capitalize()`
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
         * **Ruby alias:** `rb_downcase()`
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
         * **Ruby alias:** `rb_upcase()`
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
         * **Ruby alias:** `rb_scan()`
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
         * **Ruby alias:** `rb_strip()`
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
         * **Ruby alias:** `rb_lstrip()`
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
         * **Ruby alias:** `rb_rstrip()`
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
         * **Ruby alias:** `rb_chomp()`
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
         * **Ruby alias:** `rb_chop()`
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
         * **Ruby alias:** `rb_swapcase()`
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
         * **Ruby alias:** `rb_reverse()`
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
         * **Ruby alias:** `rb_chars()`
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
         * **Ruby alias:** `rb_lines()`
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
         * **Ruby alias:** `rb_squeeze()`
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
         * **Ruby alias:** `rb_tr()`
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
         * **Ruby alias:** `rb_delete_prefix()`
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
         * **Ruby alias:** `rb_delete_suffix()`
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
         * **Ruby alias:** `rb_empty__q()`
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
         * **Ruby alias:** `rb_center()`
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
         * **Ruby alias:** `rb_ljust()`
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
         * **Ruby alias:** `rb_rjust()`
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

        /**
         * Returns a copy of the string with all occurrences of `pattern` replaced
         * using `replacement_or_fn` (string, plain hash map, or callback function).
         *
         * Supports Ruby backslash sequences in string replacements (`\1`–`\9`, `\k<name>`, `\&`, `\0`, `` \` ``, `\'`, `\+`, `\\`).
         *
         * **Ruby alias:** `rb_gsub()`
         *
         * @example
         *      "hello".gsub(/[aeiou]/, "*")
         *      // => "h*ll*"
         *
         *      "hello".gsub(/([aeiou])/, "<\\1>")
         *      // => "h<e>ll<o>"
         *
         *      "hello".gsub(/[eo]/, { e: "E", o: "O" })
         *      // => "hEllO"
         *
         * @param {string|RegExp} pattern
         * @param {string|Object|Function} replacement_or_fn
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-gsub
         */
        gsub(pattern, replacement_or_fn) {
        }

        /**
         * Searches `sep_or_regex` in the string and returns `[head, match, tail]`.
         * If not found, returns `[this, "", ""]`.
         *
         * **Ruby alias:** `rb_partition()`
         *
         * @example
         *      "hello".partition("l")
         *      // => ["he", "l", "lo"]
         *
         *      "hello".partition("x")
         *      // => ["hello", "", ""]
         *
         * @param {string|RegExp} sep_or_regex
         * @returns {Array<string>}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-partition
         */
        partition(sep_or_regex) {
        }

        /**
         * Searches `sep_or_regex` from the end of the string and returns `[head, match, tail]`.
         * If not found, returns `["", "", this]`.
         *
         * **Ruby alias:** `rb_rpartition()`
         *
         * @example
         *      "hello".rpartition("l")
         *      // => ["hel", "l", "o"]
         *
         *      "hello".rpartition("x")
         *      // => ["", "", "hello"]
         *
         * @param {string|RegExp} sep_or_regex
         * @returns {Array<string>}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-rpartition
         */
        rpartition(sep_or_regex) {
        }

        /**
         * Counts characters in the string matching the intersection of all given Ruby character selectors
         * (supporting ranges `a-z`, leading `^` negation, and `\` escapes).
         *
         * **Ruby alias:** `rb_count()`
         *
         * @example
         *      "hello world".count("lo")
         *      // => 5
         *
         *      "hello world".count("lo", "o")
         *      // => 2
         *
         *      "hello world".count("hello", "^l")
         *      // => 4
         *
         * @param {...string} selectors
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-count
         */
        count(...selectors) {
        }

        /**
         * Returns a copy of the string with all characters removed that match the intersection
         * of all given Ruby character selectors.
         *
         * **Ruby alias:** `rb_delete()`
         *
         * @example
         *      "hello".delete("l", "lo")
         *      // => "heo"
         *
         *      "hello".delete("aeiou", "^e")
         *      // => "hell"
         *
         * @param {...string} selectors
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete
         */
        delete(...selectors) {
        }

        /**
         * Processes a copy of the string as `tr(from_str, to_str)`, then squeezes consecutive
         * runs of characters that were replaced into a single character.
         *
         * **Ruby alias:** `rb_tr_s()`
         *
         * @example
         *      "hello".trS("l", "r")
         *      // => "hero"
         *
         *      "hello".trS("el", "*")
         *      // => "h*o"
         *
         *      "hello".trS("el", "hx")
         *      // => "hhxo"
         *
         * @param {string} from_str
         * @param {string} to_str
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-tr_s
         */
        trS(from_str, to_str) {
        }

        /**
         * ASCII case-insensitive comparison. Returns `-1`, `0`, or `1` when `other` is a string,
         * or `null` if `other` is not a string.
         *
         * **Ruby alias:** `rb_casecmp()`
         *
         * @example
         *      "aBcDeF".casecmp("abcdef")
         *      // => 0
         *
         *      "abc".casecmp(123)
         *      // => null
         *
         * @param {any} other
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-casecmp
         */
        casecmp(other) {
        }

        /**
         * Case-insensitive equality check (locale-independent). Returns `true` or `false`
         * when `other` is a string, or `null` if `other` is not a string.
         *
         * **Difference to Ruby:** Uses JS locale-independent `toLowerCase()` comparison rather than full Unicode case-folding for ligatures such as `"ß"` vs `"SS"`.
         *
         * **Ruby alias:** `rb_casecmp__q()`
         *
         * @example
         *      "aBcDeF".equalsIgnoreCase("abcdef")
         *      // => true
         *
         *      "abc".equalsIgnoreCase(123)
         *      // => null
         *
         * @param {any} other
         * @returns {boolean|null}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-casecmp-3F
         */
        equalsIgnoreCase(other) {
        }

        /**
         * Returns the Unicode code point of the first character of the string.
         * Throws `ArgumentError` on an empty string.
         *
         * **Ruby alias:** `rb_ord()`
         *
         * @example
         *      "a".ord()
         *      // => 97
         *
         *      "🚀".ord()
         *      // => 128640
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-ord
         */
        ord() {
        }

        /**
         * Returns a one-character string containing the first Unicode character of the string,
         * or `""` if the string is empty.
         *
         * **Ruby alias:** `rb_chr()`
         *
         * @example
         *      "abc".chr()
         *      // => "a"
         *
         *      "🚀b".chr()
         *      // => "🚀"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-chr
         */
        chr() {
        }

        /**
         * Returns an array of integer Unicode code points in the string, or iterates each code point
         * with `loop_function` (breaking on `return false` and returning `String(this)`).
         *
         * **Ruby alias:** `rb_codepoints()`
         *
         * @example
         *      "a🚀b".codepoints()
         *      // => [97, 128640, 98]
         *
         * @param {Function} [loop_function]
         * @returns {Array<number>|string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-codepoints
         */
        codepoints(loop_function) {
        }

        /**
         * Iterates over each integer Unicode code point in the string, calling `loop_function(cp)`.
         * Breaks if `loop_function` returns `false`, and returns `String(this)`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return).
         *
         * **Ruby alias:** `rb_each_codepoint()`
         *
         * @example
         *      "ab".eachCodepoint((cp) => console.log(cp))
         *      // => "ab"
         *
         * @param {Function} loop_function
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_codepoint
         */
        eachCodepoint(loop_function) {
        }

        /**
         * Returns an array of grapheme clusters in the string using `Intl.Segmenter`,
         * or iterates each grapheme cluster with `loop_function` (breaking on `return false` and returning `String(this)`).
         *
         * **Ruby alias:** `rb_grapheme_clusters()`
         *
         * @example
         *      "a🇺🇸b".graphemeClusters()
         *      // => ["a", "🇺🇸", "b"]
         *
         * @param {Function} [loop_function]
         * @returns {Array<string>|string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-grapheme_clusters
         */
        graphemeClusters(loop_function) {
        }

        /**
         * Iterates over each grapheme cluster in the string, calling `loop_function(cluster)`.
         * Breaks if `loop_function` returns `false`, and returns `String(this)`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return).
         *
         * **Ruby alias:** `rb_each_grapheme_cluster()`
         *
         * @example
         *      "a🇺🇸b".eachGraphemeCluster((g) => console.log(g))
         *      // => "a🇺🇸b"
         *
         * @param {Function} loop_function
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_grapheme_cluster
         */
        eachGraphemeCluster(loop_function) {
        }

        /**
         * Iterates over each Unicode character (code point) in the string, calling `loop_function(char)`.
         * Breaks if `loop_function` returns `false`, and returns `String(this)`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return).
         *
         * **Ruby alias:** `rb_each_char()`
         *
         * @example
         *      "abc".eachChar((ch) => console.log(ch))
         *      // => "abc"
         *
         * @param {Function} loop_function
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_char
         */
        eachChar(loop_function) {
        }

        /**
         * Iterates over each line in the string (using the same separator and `{ chomp }` options as `lines()`),
         * calling `loop_function(line)`. Breaks if `loop_function` returns `false`, and returns `String(this)`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return).
         *
         * **Ruby alias:** `rb_each_line()`
         *
         * @example
         *      "a\nb\n".eachLine((line) => console.log(line))
         *      // => "a\nb\n"
         *
         * @param {string|null|Object|Function} [separator_or_options_or_fn]
         * @param {Object|Function} [options_or_fn]
         * @param {Function} [loop_function]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_line
         */
        eachLine(separator_or_options_or_fn, options_or_fn, loop_function) {
        }

        /**
         * Parses leading characters in the string as an integer in `base` (default `10`; `0` auto-detects `0x`, `0b`, `0o`, `0d`, or leading `0` octal).
         * Returns `0` if no valid digits are found. Throws `ArgumentError` if `base` is invalid (`!= 0` and outside `2..36`).
         *
         * **Ruby alias:** `rb_to_i()`
         *
         * @example
         *      "  -42abc".toI()
         *      // => -42
         *
         *      "0x10".toI(0)
         *      // => 16
         *
         *      "abc".toI()
         *      // => 0
         *
         * @param {number} [base=10]
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-to_i
         */
        toI(base) {
        }

        /**
         * Parses leading characters in the string as a floating-point number.
         * Returns `0` if no valid number prefix is found.
         *
         * **Ruby alias:** `rb_to_f()`
         *
         * @example
         *      "  -42.5abc".toF()
         *      // => -42.5
         *
         *      "abc".toF()
         *      // => 0
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-to_f
         */
        toF() {
        }

        /**
         * Treats leading characters as a string of hexadecimal digits (with optional sign and `0x` prefix)
         * and returns the corresponding integer, or `0` on failure.
         *
         * **Ruby alias:** `rb_hex()`
         *
         * @example
         *      "0x0a".hex()
         *      // => 10
         *
         *      "-1234".hex()
         *      // => -4660
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-hex
         */
        hex() {
        }

        /**
         * Treats leading characters as a string of octal digits (with optional sign and `0x`/`0b`/`0d`/`0o` prefix)
         * and returns the corresponding integer, or `0` on failure.
         *
         * **Ruby alias:** `rb_oct()`
         *
         * @example
         *      "123".oct()
         *      // => 83
         *
         *      "-377".oct()
         *      // => -255
         *
         *      "0x10".oct()
         *      // => 16
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-oct
         */
        oct() {
        }

        /**
         * Inserts `other_str` before the Unicode character at `index` (negative indices count from the end; `-1` inserts at the end).
         * Throws `IndexError` if `index` is out of range.
         *
         * **Difference to Ruby:** Returns a new string instead of mutating in place (JS strings are immutable).
         *
         * **Ruby alias:** `rb_insert()`
         *
         * @example
         *      "abcd".insert(0, "X")
         *      // => "Xabcd"
         *
         *      "abcd".insert(-1, "X")
         *      // => "abcdX"
         *
         * @param {number} index
         * @param {string} other_str
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-insert
         */
        insert(index, other_str) {
        }

        /**
         * Prepends the given strings to this string in order.
         *
         * **Difference to Ruby:** Returns a new string instead of mutating in place (JS strings are immutable).
         *
         * **Ruby alias:** `rb_prepend()`
         *
         * @example
         *      "world".prepend("hello ")
         *      // => "hello world"
         *
         *      "world".prepend("a", "b")
         *      // => "abworld"
         *
         * @param {...string} other_strs
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-prepend
         */
        prepend(...other_strs) {
        }

        /**
         * Returns the successor to the string using Ruby's alphanumeric carry rules.
         *
         * **Ruby alias:** `rb_succ()`
         *
         * @example
         *      "abcd".succ()
         *      // => "abce"
         *
         *      "1999zzz".succ()
         *      // => "2000aaa"
         *
         *      "ZZZ9999".succ()
         *      // => "AAAA0000"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-succ
         */
        succ() {
        }

        /**
         * Alias of `succ()`. Returns the successor to the string.
         *
         * **Ruby alias:** `rb_next()`
         *
         * @example
         *      "THX1138".next()
         *      // => "THX1139"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-next
         */
        next() {
        }

        /**
         * Iterates through successive values starting at `this` up to `max_str` using `succ()`.
         * If `loop_function` is omitted, returns an array of generated strings; otherwise calls `loop_function(val)`
         * (breaking on `return false`) and returns `String(this)`.
         *
         * **Ruby alias:** `rb_upto()`
         *
         * @example
         *      "a".upto("d")
         *      // => ["a", "b", "c", "d"]
         *
         *      "a".upto("d", true)
         *      // => ["a", "b", "c"]
         *
         * @param {string} max_str
         * @param {boolean|Function} [exclusive_or_fn=false]
         * @param {Function} [loop_function]
         * @returns {Array<string>|string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-upto
         */
        upto(max_str, exclusive_or_fn, loop_function) {
        }

        /**
         * Returns `String(this)`.
         *
         * **Ruby alias:** `rb_to_s()`
         *
         * @example
         *      "hello".toS()
         *      // => "hello"
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-to_s
         */
        toS() {
        }

        /**
         * Returns a basic `n`-bit checksum (default `16`) of the UTF-8 bytes in the string.
         * When `n <= 0`, returns the untruncated sum.
         *
         * **Ruby alias:** `rb_sum()`
         *
         * @example
         *      "now is the time".sum()
         *      // => 1408
         *
         *      "now is the time".sum(8)
         *      // => 128
         *
         * @param {number} [n=16]
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-sum
         */
        sum(n) {
        }

        /**
         * Replaces ill-formed UTF-16 lone surrogates in the string with `replacement` (default `"\uFFFD"`)
         * or the result of calling `fn(bad_unit)`.
         *
         * **Difference to Ruby:** Checks UTF-16 surrogate well-formedness rather than Ruby byte encodings.
         *
         * **Ruby alias:** `rb_scrub()`
         *
         * @example
         *      "abc".scrub()
         *      // => "abc"
         *
         *      "a\uD800b".scrub("?")
         *      // => "a?b"
         *
         * @param {string|Function} [replacement_or_fn="\uFFFD"]
         * @param {Function} [fn]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-scrub
         */
        scrub(replacement_or_fn, fn) {
        }

        /**
         * Returns an empty string `""`.
         *
         * **Difference to Ruby:** Returns `""` without mutating the receiver because JS strings are immutable.
         *
         * **Ruby alias:** `rb_clear()`
         *
         * @example
         *      "abc".clear()
         *      // => ""
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-clear
         */
        clear() {
        }

        /**
         * Ruby `String#sub` mirror. Returns a copy of the string with the first occurrence of `pattern`
         * replaced using `replacement_or_fn`. Native `String.prototype.sub` is left untouched.
         *
         * @example
         *      "hello".rb_sub(/[aeiou]/, "*")
         *      // => "h*llo"
         *
         * @param {string|RegExp} pattern
         * @param {string|Object|Function} replacement_or_fn
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-sub
         */
        rb_sub(pattern, replacement_or_fn) {
        }

        /**
         * Ruby `String#split` mirror. Splits the string into substrings using Ruby whitespace default
         * (`null`/`undefined`/`" "` strips leading whitespace and splits on runs of ASCII whitespace),
         * string, or `RegExp` pattern with optional `limit`. Native `String.prototype.split` is left untouched.
         *
         * @example
         *      " now's  the time ".rb_split()
         *      // => ["now's", "the", "time"]
         *
         *      "1,2,,3,4,,".rb_split(",", -4)
         *      // => ["1", "2", "", "3", "4", "", ""]
         *
         * @param {string|RegExp|null} [pattern=null]
         * @param {number} [limit=0]
         * @returns {Array<string>}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-split
         */
        rb_split(pattern, limit) {
        }

        /**
         * Ruby `String#slice` mirror. Extracts a character/substring by code-point index, `(start, length)`,
         * substring, or `RegExp` (with optional capture index or group name). Returns `null` if out of range
         * or not found. Native `String.prototype.slice` is left untouched.
         *
         * @example
         *      "hello there".rb_slice(1)
         *      // => "e"
         *
         *      "hello there".rb_slice(2, 3)
         *      // => "llo"
         *
         *      "hello there".rb_slice(/(.)(.)/, 2)
         *      // => "e"
         *
         * @param {number|string|RegExp} arg1
         * @param {number|string} [arg2]
         * @returns {string|null}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-slice
         */
        rb_slice(arg1, arg2) {
        }

        /**
         * Ruby `String#include?` mirror. Returns `true` if the string contains `other_str`.
         * Native `String.prototype.includes` is left untouched.
         *
         * @example
         *      "hello".rb_include__q("lo")
         *      // => true
         *
         * @param {string} other_str
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-include-3F
         */
        rb_include__q(other_str) {
        }

        /**
         * Ruby `String#start_with?` mirror. Returns `true` if the string starts with any of the given
         * string prefixes or `RegExp` patterns. Native `String.prototype.startsWith` is left untouched.
         *
         * @example
         *      "hello".rb_start_with__q("heaven", "hell")
         *      // => true
         *
         * @param {...(string|RegExp)} prefixes
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-start_with-3F
         */
        rb_start_with__q(...prefixes) {
        }

        /**
         * Ruby `String#end_with?` mirror. Returns `true` if the string ends with any of the given
         * string suffixes. Native `String.prototype.endsWith` is left untouched.
         *
         * @example
         *      "hello".rb_end_with__q("heaven", "ello")
         *      // => true
         *
         * @param {...string} suffixes
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-end_with-3F
         */
        rb_end_with__q(...suffixes) {
        }

        /**
         * Ruby `String#index` mirror. Returns the Unicode code-point index of the first occurrence of
         * `substr_or_regexp` starting at `offset` (default `0`, negative counts from end), or `null` if not found.
         * Native `String.prototype.indexOf` is left untouched.
         *
         * @example
         *      "hello".rb_index("e")
         *      // => 1
         *
         *      "a🚀b".rb_index("b")
         *      // => 2
         *
         * @param {string|RegExp} substr_or_regexp
         * @param {number} [offset=0]
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-index
         */
        rb_index(substr_or_regexp, offset) {
        }

        /**
         * Ruby `String#rindex` mirror. Returns the Unicode code-point index of the last occurrence of
         * `substr_or_regexp` at or before `offset` (negative counts from end), or `null` if not found.
         * Native `String.prototype.lastIndexOf` is left untouched.
         *
         * @example
         *      "hello".rb_rindex("l")
         *      // => 3
         *
         *      "a🚀b".rb_rindex("b")
         *      // => 2
         *
         * @param {string|RegExp} substr_or_regexp
         * @param {number} [offset]
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-rindex
         */
        rb_rindex(substr_or_regexp, offset) {
        }

        /**
         * Ruby `String#match` mirror. Matches `pattern` starting at code-point `pos` (default `0`),
         * returning the match array (or passing it to optional `fn`) or `null` if no match.
         * Native `String.prototype.match` is left untouched.
         *
         * **Difference to Ruby:** Returns a JavaScript match array instead of Ruby `MatchData`.
         *
         * @example
         *      "hello".rb_match(/(.)\1/)
         *      // => ["ll", "l"]
         *
         * @param {string|RegExp} pattern
         * @param {number|Function} [pos_or_fn=0]
         * @param {Function} [fn]
         * @returns {Array<string>|any|null}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-match
         */
        rb_match(pattern, pos_or_fn, fn) {
        }

        /**
         * Ruby `String#match?` mirror. Returns `true` if `pattern` matches starting at code-point `pos`
         * (default `0`), `false` otherwise.
         *
         * @example
         *      "hello".rb_match__q(/ll/)
         *      // => true
         *
         *      "hello".rb_match__q(/ll/, 3)
         *      // => false
         *
         * @param {string|RegExp} pattern
         * @param {number} [pos=0]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-match-3F
         */
        rb_match__q(pattern, pos) {
        }

        /**
         * Ruby `String#length` mirror. Returns the number of Unicode code points in the string.
         * Native `String.prototype.length` is left untouched.
         *
         * @example
         *      "a🚀b".rb_length()
         *      // => 3
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-length
         */
        rb_length() {
        }

        /**
         * Ruby `String#size` mirror. Returns the number of Unicode code points in the string.
         *
         * @example
         *      "a🚀b".rb_size()
         *      // => 3
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/String.html#method-i-size
         */
        rb_size() {
        }
    }
});
/* v8 ignore stop */
//<!-- /DOC -->//

RubyNice.definePatchMethod(String.prototype, 'capitalize', 'capitalize', function capitalize() {
        const chars = [...this];
        if (chars.length === 0) {
            return '';
        }
        return chars[0].toUpperCase() + chars.slice(1).join('').toLowerCase();
    });

RubyNice.definePatchMethod(String.prototype, 'toDownCase', 'downcase', function toDownCase() {
        return this.toLowerCase();
    });

RubyNice.definePatchMethod(String.prototype, 'toUpCase', 'upcase', function toUpCase() {
        return this.toUpperCase();
    });

RubyNice.definePatchMethod(String.prototype, 'getFirst', null, function getFirst() {
        return this[0];
    });

RubyNice.definePatchMethod(String.prototype, 'getLast', null, function getLast() {
        return this[this.length - 1];
    });

RubyNice.definePatchMethod(String.prototype, 'getSample', null, function getSample() {
        const random_index = Math.floor(Math.random() * this.length);
        return this[random_index];
    });

RubyNice.definePatchMethod(String.prototype, 'scan', 'scan', function scan(pattern) {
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
    });

RubyNice.definePatchMethod(String.prototype, 'strip', 'strip', function strip() {
        return this.replace(/^[\0\t\n\v\f\r ]+|[\0\t\n\v\f\r ]+$/g, '');
    });

RubyNice.definePatchMethod(String.prototype, 'lstrip', 'lstrip', function lstrip() {
        return this.replace(/^[\0\t\n\v\f\r ]+/, '');
    });

RubyNice.definePatchMethod(String.prototype, 'rstrip', 'rstrip', function rstrip() {
        return this.replace(/[\0\t\n\v\f\r ]+$/, '');
    });

RubyNice.definePatchMethod(String.prototype, 'chomp', 'chomp', function chomp(separator) {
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
    });

RubyNice.definePatchMethod(String.prototype, 'chop', 'chop', function chop() {
        if (this.length === 0) {
            return '';
        }
        if (this.endsWith('\r\n')) {
            return this.slice(0, -2);
        }
        return [...this].slice(0, -1).join('');
    });

RubyNice.definePatchMethod(String.prototype, 'swapcase', 'swapcase', function swapcase() {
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
    });

RubyNice.definePatchMethod(String.prototype, 'reverse', 'reverse', function reverse() {
        return [...this].reverse().join('');
    });

RubyNice.definePatchMethod(String.prototype, 'chars', 'chars', function chars() {
        return [...this];
    });

RubyNice.definePatchMethod(String.prototype, 'lines', 'lines', function lines(separator_or_options, options) {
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

    function _parseSelectors(selectors, require_non_empty) {
        if (require_non_empty && selectors.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
        }
        const parsed = [];
        for (let i = 0; i < selectors.length; i++) {
            if (typeof selectors[i] !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(selectors[i])} into String)`);
            }
            parsed.push(_parseSelector(selectors[i], true));
        }
        return parsed;
    }

    function _matchesAllSelectors(parsed_selectors, cp) {
        for (let j = 0; j < parsed_selectors.length; j++) {
            if (!_matchesSelector(parsed_selectors[j], cp)) {
                return false;
            }
        }
        return true;
    }

    function _trCore(str, from_str, to_str, squeeze_replaced) {
        if (typeof from_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(from_str)} into String)`);
        }
        if (typeof to_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(to_str)} into String)`);
        }
        if (str.length === 0) {
            return '';
        }
        const parsed_from = _parseSelector(from_str, true);
        const parsed_to = _parseSelector(to_str, false);
        const to_len = _intervalLength(parsed_to.intervals);
        const last_to_char = to_len > 0 ? _charAtIntervalIndex(parsed_to.intervals, to_len - 1) : '';
        const str_chars = [...str];
        let result = '';
        let last_was_replaced = false;
        let last_replaced_char = null;
        for (let i = 0; i < str_chars.length; i++) {
            const ch = str_chars[i];
            const cp = ch.codePointAt(0);
            let replaced = false;
            let replacement = ch;
            if (parsed_from.negated) {
                if (_matchesSelector(parsed_from, cp)) {
                    replaced = true;
                    replacement = to_len > 0 ? last_to_char : '';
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
                if (matched_index !== -1) {
                    replaced = true;
                    replacement = to_len === 0
                        ? ''
                        : (matched_index >= to_len - 1
                            ? last_to_char
                            : _charAtIntervalIndex(parsed_to.intervals, matched_index));
                }
            }
            if (replaced) {
                if (replacement === '' || (squeeze_replaced && last_was_replaced && replacement === last_replaced_char)) {
                    continue;
                }
                result += replacement;
                last_was_replaced = true;
                last_replaced_char = replacement;
            } else {
                result += ch;
                last_was_replaced = false;
                last_replaced_char = null;
            }
        }
        return result;
    }

    RubyNice.definePatchMethod(String.prototype, 'squeeze', 'squeeze', function squeeze(...selectors) {
        const parsed_selectors = _parseSelectors(selectors, false);
        if (this.length === 0) {
            return '';
        }
        const str_chars = [...this];
        let result = '';
        let prev_char = null;
        for (let i = 0; i < str_chars.length; i++) {
            const ch = str_chars[i];
            if (ch === prev_char && (parsed_selectors.length === 0 || _matchesAllSelectors(parsed_selectors, ch.codePointAt(0)))) {
                continue;
            }
            result += ch;
            prev_char = ch;
        }
        return result;
    });

    RubyNice.definePatchMethod(String.prototype, 'tr', 'tr', function tr(from_str, to_str) {
        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        return _trCore(String(this), from_str, to_str, false);
    });

    RubyNice.definePatchMethod(String.prototype, 'count', 'count', function count(...selectors) {
        const parsed_selectors = _parseSelectors(selectors, true);
        let matched = 0;
        for (const ch of this) {
            if (_matchesAllSelectors(parsed_selectors, ch.codePointAt(0))) {
                matched += 1;
            }
        }
        return matched;
    });

    RubyNice.definePatchMethod(String.prototype, 'delete', 'delete', function deleteChars(...selectors) {
        const parsed_selectors = _parseSelectors(selectors, true);
        let result = '';
        for (const ch of this) {
            if (!_matchesAllSelectors(parsed_selectors, ch.codePointAt(0))) {
                result += ch;
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(String.prototype, 'trS', 'tr_s', function trS(from_str, to_str) {
        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        return _trCore(String(this), from_str, to_str, true);
    });
})();

RubyNice.definePatchMethod(String.prototype, 'deletePrefix', 'delete_prefix', function deletePrefix(prefix) {
        if (typeof prefix === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof prefix !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(prefix)} into String)`);
        }
        return this.startsWith(prefix) ? this.slice(prefix.length) : String(this);
    });

RubyNice.definePatchMethod(String.prototype, 'deleteSuffix', 'delete_suffix', function deleteSuffix(suffix) {
        if (typeof suffix === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof suffix !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(suffix)} into String)`);
        }
        return suffix !== '' && this.endsWith(suffix) ? this.slice(0, this.length - suffix.length) : String(this);
    });

RubyNice.definePatchMethod(String.prototype, 'isEmpty', 'empty?', function isEmpty() {
        return this.length === 0;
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

    RubyNice.definePatchMethod(String.prototype, 'center', 'center', function center(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            const total_pad = target_width - char_len;
            const left_len = Math.floor(total_pad / 2);
            const right_len = total_pad - left_len;
            return _buildPadding(pad_chars, left_len) + this + _buildPadding(pad_chars, right_len);
        });

    RubyNice.definePatchMethod(String.prototype, 'ljust', 'ljust', function ljust(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            return this + _buildPadding(pad_chars, target_width - char_len);
        });

    RubyNice.definePatchMethod(String.prototype, 'rjust', 'rjust', function rjust(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            return _buildPadding(pad_chars, target_width - char_len) + this;
        });
})();

(function () {
    function _escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function _toRegExp(pattern, force_global) {
        if (typeof pattern === 'string') {
            return new RegExp(_escapeRegExp(pattern), force_global ? 'g' : '');
        } else {
            let flags = pattern.flags.replace(/y/g, '');
            if (force_global && !flags.includes('g')) {
                flags += 'g';
            } else if (!force_global && flags.includes('g')) {
                flags = flags.replace(/g/g, '');
            }
            return new RegExp(pattern.source, flags);
        }
    }

    function _expandRubyReplacement(template, match, full_str) {
        if (!template.includes('\\')) {
            return template;
        }
        let out = '';
        for (let i = 0; i < template.length; i++) {
            const ch = template[i];
            if (ch !== '\\' || i + 1 >= template.length) {
                out += ch;
                continue;
            }
            const next = template[i + 1];
            if (next === '\\') {
                out += '\\';
                i += 1;
            } else if (next === '&' || next === '0') {
                out += match[0];
                i += 1;
            } else if (next === '`') {
                out += full_str.slice(0, match.index);
                i += 1;
            } else if (next === "'") {
                out += full_str.slice(match.index + match[0].length);
                i += 1;
            } else if (next === '+') {
                let last_group = '';
                for (let g = match.length - 1; g >= 1; g--) {
                    if (typeof match[g] !== 'undefined') {
                        last_group = match[g];
                        break;
                    }
                }
                out += last_group;
                i += 1;
            } else if (next >= '1' && next <= '9') {
                const idx = parseInt(next, 10);
                out += typeof match[idx] === 'undefined' ? '' : match[idx];
                i += 1;
            } else if (next === 'k' && template[i + 2] === '<') {
                const close_idx = template.indexOf('>', i + 3);
                if (close_idx !== -1) {
                    const group_name = template.slice(i + 3, close_idx);
                    out += (match.groups && typeof match.groups[group_name] !== 'undefined') ? match.groups[group_name] : '';
                    i = close_idx;
                } else {
                    out += '\\k';
                    i += 1;
                }
            } else {
                out += '\\' + next;
                i += 1;
            }
        }
        return out;
    }

    function _applyReplacement(replacement_or_fn, match, full_str) {
        if (typeof replacement_or_fn === 'function') {
            return String(replacement_or_fn(match[0], ...match.slice(1)));
        } else if (typeof replacement_or_fn === 'string') {
            return _expandRubyReplacement(replacement_or_fn, match, full_str);
        } else {
            return Object.prototype.hasOwnProperty.call(replacement_or_fn, match[0])
                ? String(replacement_or_fn[match[0]])
                : '';
        }
    }

    function _validateReplaceArgs(pattern, replacement_or_fn, arg_len) {
        if (arg_len < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arg_len}, expected 2))`);
        }
        if (typeof pattern !== 'string' && !(pattern instanceof RegExp)) {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
        }
        if (typeof replacement_or_fn !== 'string' && typeof replacement_or_fn !== 'function' && !Typifier.isObject(replacement_or_fn)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(replacement_or_fn)} into String)`);
        }
    }

    RubyNice.definePatchMethod(String.prototype, 'gsub', 'gsub', function gsub(pattern, replacement_or_fn) {
        _validateReplaceArgs(pattern, replacement_or_fn, arguments.length);
        const str = String(this);
        const re = _toRegExp(pattern, true);
        re.lastIndex = 0;
        let out = '';
        let pos = 0;
        let match;
        while ((match = re.exec(str)) !== null) {
            if (match.index > pos) {
                out += str.slice(pos, match.index);
            }
            out += _applyReplacement(replacement_or_fn, match, str);
            if (match[0].length === 0) {
                if (match.index < str.length) {
                    const cp = str.codePointAt(match.index);
                    const step = cp > 0xFFFF ? 2 : 1;
                    pos = match.index + step;
                    out += str.slice(match.index, pos);
                    re.lastIndex = pos;
                } else {
                    pos = str.length;
                    break;
                }
            } else {
                pos = match.index + match[0].length;
            }
        }
        out += str.slice(pos);
        return out;
    });

    RubyNice.definePatchMethod(String.prototype, null, 'sub', function rb_sub(pattern, replacement_or_fn) {
        _validateReplaceArgs(pattern, replacement_or_fn, arguments.length);
        const str = String(this);
        const re = _toRegExp(pattern, false);
        const match = re.exec(str);
        if (!match) {
            return str;
        }
        return str.slice(0, match.index)
            + _applyReplacement(replacement_or_fn, match, str)
            + str.slice(match.index + match[0].length);
    });

    RubyNice.definePatchMethod(String.prototype, 'partition', 'partition', function partition(sep_or_regex) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        const str = String(this);
        if (typeof sep_or_regex === 'string') {
            if (sep_or_regex === '') {
                return ['', '', str];
            } else {
                const idx = str.indexOf(sep_or_regex);
                return idx === -1 ? [str, '', ''] : [str.slice(0, idx), sep_or_regex, str.slice(idx + sep_or_regex.length)];
            }
        } else if (sep_or_regex instanceof RegExp) {
            const re = _toRegExp(sep_or_regex, false);
            const match = re.exec(str);
            return match ? [str.slice(0, match.index), match[0], str.slice(match.index + match[0].length)] : [str, '', ''];
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(sep_or_regex)} (expected Regexp or String))`);
        }
    });

    RubyNice.definePatchMethod(String.prototype, 'rpartition', 'rpartition', function rpartition(sep_or_regex) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        const str = String(this);
        if (typeof sep_or_regex === 'string') {
            if (sep_or_regex === '') {
                return [str, '', ''];
            } else {
                const idx = str.lastIndexOf(sep_or_regex);
                return idx === -1 ? ['', '', str] : [str.slice(0, idx), sep_or_regex, str.slice(idx + sep_or_regex.length)];
            }
        } else if (sep_or_regex instanceof RegExp) {
            const sticky_flags = sep_or_regex.flags.replace(/[gy]/g, '') + 'y';
            const re = new RegExp(sep_or_regex.source, sticky_flags);
            for (let i = str.length; i >= 0; i--) {
                if (i > 0 && i < str.length) {
                    const code = str.charCodeAt(i);
                    const prev = str.charCodeAt(i - 1);
                    if (code >= 0xDC00 && code <= 0xDFFF && prev >= 0xD800 && prev <= 0xDBFF) {
                        continue;
                    }
                }
                re.lastIndex = i;
                const match = re.exec(str);
                if (match) {
                    return [str.slice(0, match.index), match[0], str.slice(match.index + match[0].length)];
                }
            }
            return ['', '', str];
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(sep_or_regex)} (expected Regexp or String))`);
        }
    });
})();

(function () {
    function _asciiLower(str) {
        let out = '';
        for (let i = 0; i < str.length; i++) {
            const code = str.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                out += String.fromCharCode(code + 32);
            } else {
                out += str[i];
            }
        }
        return out;
    }

    RubyNice.definePatchMethod(String.prototype, 'casecmp', 'casecmp', function casecmp(other) {
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (typeof other !== 'string') {
            return null;
        } else {
            const a = _asciiLower(String(this));
            const b = _asciiLower(other);
            const a_chars = [...a];
            const b_chars = [...b];
            const min_len = Math.min(a_chars.length, b_chars.length);
            for (let i = 0; i < min_len; i++) {
                const cp_a = a_chars[i].codePointAt(0);
                const cp_b = b_chars[i].codePointAt(0);
                if (cp_a !== cp_b) {
                    return cp_a < cp_b ? -1 : 1;
                }
            }
            return a_chars.length === b_chars.length ? 0 : (a_chars.length < b_chars.length ? -1 : 1);
        }
    });

    RubyNice.definePatchMethod(String.prototype, 'equalsIgnoreCase', 'casecmp?', function equalsIgnoreCase(other) {
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        return typeof other === 'string' ? String(this).toLowerCase() === other.toLowerCase() : null;
    });
})();

RubyNice.definePatchMethod(String.prototype, 'ord', 'ord', function ord() {
    if (this.length === 0) {
        throw new Error('ArgumentError (empty string)');
    } else {
        return this.codePointAt(0);
    }
});

RubyNice.definePatchMethod(String.prototype, 'chr', 'chr', function chr() {
    return this.length === 0 ? '' : String.fromCodePoint(this.codePointAt(0));
});

RubyNice.definePatchMethod(String.prototype, 'codepoints', 'codepoints', function codepoints(loop_function) {
    const cps = [...this].map((ch) => ch.codePointAt(0));
    if (typeof loop_function === 'undefined') {
        return cps;
    } else if (typeof loop_function !== 'function') {
        throw new Error(`TypeError (wrong argument type ${Typifier.getType(loop_function)} (expected Function))`);
    } else {
        for (let i = 0; i < cps.length; i++) {
            if (loop_function(cps[i]) === false) {
                break;
            }
        }
        return String(this);
    }
});

RubyNice.definePatchMethod(String.prototype, 'eachCodepoint', 'each_codepoint', function eachCodepoint(loop_function) {
    if (typeof loop_function !== 'function') {
        throw new Error('ArgumentError (no block given)');
    } else {
        for (const ch of this) {
            if (loop_function(ch.codePointAt(0)) === false) {
                break;
            }
        }
        return String(this);
    }
});

(function () {
    const _grapheme_segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

    RubyNice.definePatchMethod(String.prototype, 'graphemeClusters', 'grapheme_clusters', function graphemeClusters(loop_function) {
        const clusters = Array.from(_grapheme_segmenter.segment(String(this)), (seg) => seg.segment);
        if (typeof loop_function === 'undefined') {
            return clusters;
        } else if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(loop_function)} (expected Function))`);
        } else {
            for (let i = 0; i < clusters.length; i++) {
                if (loop_function(clusters[i]) === false) {
                    break;
                }
            }
            return String(this);
        }
    });

    RubyNice.definePatchMethod(String.prototype, 'eachGraphemeCluster', 'each_grapheme_cluster', function eachGraphemeCluster(loop_function) {
        if (typeof loop_function !== 'function') {
            throw new Error('ArgumentError (no block given)');
        } else {
            for (const seg of _grapheme_segmenter.segment(String(this))) {
                if (loop_function(seg.segment) === false) {
                    break;
                }
            }
            return String(this);
        }
    });
})();

RubyNice.definePatchMethod(String.prototype, 'eachChar', 'each_char', function eachChar(loop_function) {
    if (typeof loop_function !== 'function') {
        throw new Error('ArgumentError (no block given)');
    } else {
        for (const ch of this) {
            if (loop_function(ch) === false) {
                break;
            }
        }
        return String(this);
    }
});

RubyNice.definePatchMethod(String.prototype, 'eachLine', 'each_line', function eachLine(...args) {
    if (args.length === 0 || typeof args[args.length - 1] !== 'function') {
        throw new Error('ArgumentError (no block given)');
    } else {
        const loop_function = args[args.length - 1];
        const line_args = args.slice(0, -1);
        const lines_arr = this.lines(...line_args);
        for (let i = 0; i < lines_arr.length; i++) {
            if (loop_function(lines_arr[i]) === false) {
                break;
            }
        }
        return String(this);
    }
});

(function () {
    function _digitValue(ch) {
        const code = ch.charCodeAt(0);
        if (code >= 48 && code <= 57) {
            return code - 48;
        }
        if (code >= 65 && code <= 90) {
            return code - 55;
        }
        if (code >= 97 && code <= 122) {
            return code - 87;
        }
        return -1;
    }

    function _parseRadixInt(str, base, is_oct_method) {
        let s = str.replace(/^[\t\n\v\f\r ]+/, '');
        if (s.length === 0) {
            return 0;
        }
        let sign = 1;
        let idx = 0;
        if (s[0] === '+') {
            idx = 1;
        } else if (s[0] === '-') {
            sign = -1;
            idx = 1;
        }
        let radix = base;
        const rest = s.slice(idx);
        if (is_oct_method) {
            if (/^0[xX]/.test(rest)) {
                radix = 16;
                idx += 2;
            } else if (/^0[bB]/.test(rest)) {
                radix = 2;
                idx += 2;
            } else if (/^0[dD]/.test(rest)) {
                radix = 10;
                idx += 2;
            } else if (/^0[oO]/.test(rest)) {
                radix = 8;
                idx += 2;
            } else {
                radix = 8;
            }
        } else if (radix === 0) {
            if (/^0[xX]/.test(rest)) {
                radix = 16;
                idx += 2;
            } else if (/^0[bB]/.test(rest)) {
                radix = 2;
                idx += 2;
            } else if (/^0[oO]/.test(rest)) {
                radix = 8;
                idx += 2;
            } else if (/^0[dD]/.test(rest)) {
                radix = 10;
                idx += 2;
            } else if (rest[0] === '0') {
                radix = 8;
            } else {
                radix = 10;
            }
        } else if (radix === 16 && /^0[xX]/.test(rest)) {
            idx += 2;
        } else if (radix === 2 && /^0[bB]/.test(rest)) {
            idx += 2;
        } else if (radix === 8 && /^0[oO]/.test(rest)) {
            idx += 2;
        } else if (radix === 10 && /^0[dD]/.test(rest)) {
            idx += 2;
        }

        let digits = '';
        let prev_underscore = false;
        let saw_digit = false;
        for (let i = idx; i < s.length; i++) {
            const ch = s[i];
            if (ch === '_') {
                if (!saw_digit || prev_underscore) {
                    break;
                }
                prev_underscore = true;
                continue;
            }
            const val = _digitValue(ch);
            if (val === -1 || val >= radix) {
                break;
            }
            prev_underscore = false;
            saw_digit = true;
            digits += ch;
        }
        if (digits.length === 0) {
            return 0;
        }
        const parsed = parseInt(digits, radix);
        if (parsed === 0) {
            return 0;
        }
        return sign === -1 ? -parsed : parsed;
    }

    RubyNice.definePatchMethod(String.prototype, 'toI', 'to_i', function toI(base = 10) {
        if (typeof base !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(base)} into Integer)`);
        }
        if (!Number.isFinite(base)) {
            throw new Error(`RangeError (float ${base} out of range of integer)`);
        }
        const radix = Math.trunc(base);
        if (radix !== 0 && (radix < 2 || radix > 36)) {
            throw new Error(`ArgumentError (invalid radix ${radix})`);
        }
        return _parseRadixInt(String(this), radix, false);
    });

    RubyNice.definePatchMethod(String.prototype, 'toF', 'to_f', function toF() {
        const match = /^[\t\n\v\f\r ]*([+-]?(?:\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?|\.\d+(?:_\d+)*)(?:[eE][+-]?\d+(?:_\d+)*)?)/.exec(String(this));
        if (!match) {
            return 0;
        }
        const num = parseFloat(match[1].replace(/_/g, ''));
        return num === 0 && !Object.is(num, -0) ? 0 : num;
    });

    RubyNice.definePatchMethod(String.prototype, 'hex', 'hex', function hex() {
        return _parseRadixInt(String(this), 16, false);
    });

    RubyNice.definePatchMethod(String.prototype, 'oct', 'oct', function oct() {
        return _parseRadixInt(String(this), 8, true);
    });
})();

RubyNice.definePatchMethod(String.prototype, 'insert', 'insert', function insert(index, other_str) {
    if (arguments.length < 2) {
        throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
    }
    if (typeof index !== 'number') {
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(index)} into Integer)`);
    }
    if (!Number.isFinite(index)) {
        throw new Error(`RangeError (float ${index} out of range of integer)`);
    }
    if (typeof other_str !== 'string') {
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other_str)} into String)`);
    }
    const int_idx = Math.trunc(index);
    const chars = [...this];
    const len = chars.length;
    const pos = int_idx < 0 ? len + int_idx + 1 : int_idx;
    if (pos < 0 || pos > len) {
        throw new Error(`IndexError (index ${int_idx} out of string)`);
    }
    return chars.slice(0, pos).join('') + other_str + chars.slice(pos).join('');
});

RubyNice.definePatchMethod(String.prototype, 'prepend', 'prepend', function prepend(...other_strs) {
    let prefix = '';
    for (let i = 0; i < other_strs.length; i++) {
        if (typeof other_strs[i] !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other_strs[i])} into String)`);
        }
        prefix += other_strs[i];
    }
    return prefix + String(this);
});

(function () {
    function _alnumCategory(ch) {
        const code = ch.charCodeAt(0);
        if (ch.length === 1) {
            if (code >= 48 && code <= 57) {
                return 'digit';
            }
            if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
                return 'alpha';
            }
        }
        return null;
    }

    function _succString(str) {
        if (str.length === 0) {
            return '';
        }
        const chars = [...str];
        let carry_pos = -1;
        let carry_char = '';
        let carry_cat = null;
        let saw_non_alnum = false;
        for (let i = chars.length - 1; i >= 0; i--) {
            const ch = chars[i];
            const cat = _alnumCategory(ch);
            if (cat === null) {
                if (carry_pos !== -1) {
                    saw_non_alnum = true;
                }
                continue;
            }
            if (saw_non_alnum && cat !== carry_cat) {
                break;
            }
            saw_non_alnum = false;
            const code = ch.charCodeAt(0);
            if (ch === '9') {
                chars[i] = '0';
                carry_pos = i;
                carry_char = '1';
                carry_cat = 'digit';
            } else if (ch === 'z') {
                chars[i] = 'a';
                carry_pos = i;
                carry_char = 'a';
                carry_cat = 'alpha';
            } else if (ch === 'Z') {
                chars[i] = 'A';
                carry_pos = i;
                carry_char = 'A';
                carry_cat = 'alpha';
            } else {
                chars[i] = String.fromCharCode(code + 1);
                return chars.join('');
            }
        }
        if (carry_pos !== -1) {
            chars.splice(carry_pos, 0, carry_char);
            return chars.join('');
        }
        const last_cp = chars[chars.length - 1].codePointAt(0);
        const next_cp = last_cp >= 0x10FFFF ? 0 : last_cp + 1;
        chars[chars.length - 1] = String.fromCodePoint(next_cp);
        return chars.join('');
    }

    RubyNice.definePatchMethod(String.prototype, 'succ', 'succ', function succ() {
        return _succString(String(this));
    });

    RubyNice.definePatchMethod(String.prototype, 'next', 'next', function next() {
        return _succString(String(this));
    });

    RubyNice.definePatchMethod(String.prototype, 'upto', 'upto', function upto(max_str, exclusive_or_fn, loop_function) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof max_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(max_str)} into String)`);
        }
        let exclusive = false;
        let fn = null;
        if (typeof exclusive_or_fn === 'function') {
            fn = exclusive_or_fn;
        } else if (typeof exclusive_or_fn !== 'undefined') {
            exclusive = Boolean(exclusive_or_fn);
            if (typeof loop_function === 'function') {
                fn = loop_function;
            } else if (typeof loop_function !== 'undefined') {
                throw new Error(`TypeError (wrong argument type ${Typifier.getType(loop_function)} (expected Function))`);
            }
        }

        const beg = String(this);
        const collect = fn === null;
        const result = [];
        if (beg.length === 0 || max_str.length === 0) {
            if (beg.length === 0 && max_str.length > 0 && !exclusive) {
                if (collect) {
                    result.push('');
                } else {
                    fn('');
                }
            }
            return collect ? result : beg;
        }

        const digits_only = /^[0-9]+$/.test(beg) && /^[0-9]+$/.test(max_str);
        const cmpNumeric = (a, b) => {
            if (a.length !== b.length) {
                return a.length - b.length;
            }
            return a < b ? -1 : (a > b ? 1 : 0);
        };

        if (digits_only) {
            const cmp = cmpNumeric(beg, max_str);
            if (cmp > 0 || (exclusive && cmp === 0)) {
                return collect ? result : beg;
            }
        } else {
            if (beg > max_str || (exclusive && beg === max_str)) {
                return collect ? result : beg;
            }
        }

        let current = beg;
        while (true) {
            if (collect) {
                result.push(current);
            } else if (fn(current) === false) {
                break;
            }
            if (current === max_str) {
                break;
            }
            const next_str = _succString(current);
            if (next_str === current) {
                break;
            }
            if (digits_only) {
                const cmp = cmpNumeric(next_str, max_str);
                if (cmp > 0 || (exclusive && cmp === 0)) {
                    break;
                }
            } else {
                if (next_str.length > max_str.length) {
                    break;
                }
                if (exclusive && next_str === max_str) {
                    break;
                }
            }
            current = next_str;
        }
        return collect ? result : beg;
    });
})();

RubyNice.definePatchMethod(String.prototype, 'toS', 'to_s', function toS() {
    return String(this);
});

RubyNice.definePatchMethod(String.prototype, 'sum', 'sum', function sum(n = 16) {
    if (typeof n !== 'number') {
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(n)} into Integer)`);
    }
    if (!Number.isFinite(n)) {
        throw new Error(`RangeError (float ${n} out of range of integer)`);
    }
    const bits = Math.trunc(n);
    const bytes = new TextEncoder().encode(String(this));
    let total = BigInt(0);
    for (let i = 0; i < bytes.length; i++) {
        total += BigInt(bytes[i]);
    }
    if (bits <= 0) {
        return Number(total);
    }
    const mask = (BigInt(1) << BigInt(bits)) - BigInt(1);
    return Number(total & mask);
});

RubyNice.definePatchMethod(String.prototype, 'scrub', 'scrub', function scrub(replacement_or_fn, fn) {
    let replacement = '\uFFFD';
    let callback = null;
    if (typeof replacement_or_fn === 'function') {
        callback = replacement_or_fn;
    } else if (typeof replacement_or_fn !== 'undefined' && replacement_or_fn !== null) {
        if (typeof replacement_or_fn !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(replacement_or_fn)} into String)`);
        }
        replacement = replacement_or_fn;
        if (typeof fn === 'function') {
            callback = fn;
        }
    } else if (typeof fn === 'function') {
        callback = fn;
    }
    const str = String(this);
    let out = '';
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);
        if (code >= 0xD800 && code <= 0xDBFF) {
            if (i + 1 < str.length) {
                const next = str.charCodeAt(i + 1);
                if (next >= 0xDC00 && next <= 0xDFFF) {
                    out += str[i] + str[i + 1];
                    i += 1;
                    continue;
                }
            }
            out += callback ? String(callback(str[i])) : replacement;
        } else if (code >= 0xDC00 && code <= 0xDFFF) {
            out += callback ? String(callback(str[i])) : replacement;
        } else {
            out += str[i];
        }
    }
    return out;
});

RubyNice.definePatchMethod(String.prototype, 'clear', 'clear', function clear() {
    return '';
});

(function () {
    function _toIntArg(val) {
        if (typeof val !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into Integer)`);
        } else if (!Number.isFinite(val)) {
            throw new Error(`RangeError (float ${val} out of range of integer)`);
        } else {
            return Math.trunc(val);
        }
    }

    function _cpToUtf16Index(chars, cp_idx) {
        let utf16_idx = 0;
        for (let i = 0; i < cp_idx; i++) {
            utf16_idx += chars[i].length;
        }
        return utf16_idx;
    }

    function _utf16ToCpIndex(str, utf16_idx) {
        return [...str.slice(0, utf16_idx)].length;
    }

    RubyNice.definePatchMethod(String.prototype, null, 'split', function rb_split(pattern, limit) {
        const lim = typeof limit === 'undefined' ? 0 : _toIntArg(limit);
        const str = String(this);
        if (str.length === 0) {
            return [];
        } else {
            const has_pattern = typeof pattern !== 'undefined' && pattern !== null;
            if (has_pattern && typeof pattern !== 'string' && !(pattern instanceof RegExp)) {
                throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
            } else if (lim === 1) {
                return [str];
            } else if (!has_pattern || pattern === ' ') {
                const trimmed = str.replace(/^[\t\n\v\f\r ]+/, '');
                if (trimmed.length === 0) {
                    return [];
                } else {
                    const result = [];
                    const ws_regex = /[\t\n\v\f\r ]+/g;
                    let pos = 0;
                    let match;
                    while ((match = ws_regex.exec(trimmed)) !== null) {
                        if (lim > 1 && result.length >= lim - 1) {
                            break;
                        }
                        result.push(trimmed.slice(pos, match.index));
                        pos = match.index + match[0].length;
                    }
                    result.push(trimmed.slice(pos));
                    if (lim === 0) {
                        while (result.length > 0 && result[result.length - 1] === '') {
                            result.pop();
                        }
                    }
                    return result;
                }
            } else if (pattern === '') {
                const chars = [...str];
                if (lim > 1 && chars.length >= lim) {
                    const head = chars.slice(0, lim - 1);
                    head.push(chars.slice(lim - 1).join(''));
                    return head;
                } else {
                    if (lim < 0) {
                        chars.push('');
                    }
                    return chars;
                }
            } else if (typeof pattern === 'string') {
                const result = [];
                let pos = 0;
                let idx = str.indexOf(pattern, pos);
                while (idx !== -1) {
                    if (lim > 1 && result.length >= lim - 1) {
                        break;
                    }
                    result.push(str.slice(pos, idx));
                    pos = idx + pattern.length;
                    idx = str.indexOf(pattern, pos);
                }
                result.push(str.slice(pos));
                if (lim === 0) {
                    while (result.length > 0 && result[result.length - 1] === '') {
                        result.pop();
                    }
                }
                return result;
            } else {
                const flags = pattern.flags.replace(/y/g, '');
                const re = new RegExp(pattern.source, flags.includes('g') ? flags : flags + 'g');
                re.lastIndex = 0;
                const result = [];
                let pos = 0;
                let match;
                while (true) {
                    if (lim > 1 && result.length >= lim - 1) {
                        break;
                    }
                    match = re.exec(str);
                    if (!match) {
                        break;
                    } else if (match[0].length === 0 && match.index === pos) {
                        if (pos >= str.length) {
                            break;
                        } else {
                            const cp = str.codePointAt(pos);
                            const step = cp > 0xFFFF ? 2 : 1;
                            re.lastIndex = pos + step;
                            continue;
                        }
                    } else {
                        result.push(str.slice(pos, match.index));
                        for (let i = 1; i < match.length; i++) {
                            if (typeof match[i] !== 'undefined') {
                                result.push(match[i]);
                            }
                        }
                        pos = match.index + match[0].length;
                    }
                }
                result.push(str.slice(pos));
                if (lim === 0) {
                    while (result.length > 0 && result[result.length - 1] === '') {
                        result.pop();
                    }
                }
                return result;
            }
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'slice', function rb_slice(arg1, arg2) {
        if (arguments.length === 0 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        const str = String(this);
        const chars = [...str];
        const len = chars.length;

        if (arguments.length === 1) {
            if (typeof arg1 === 'number') {
                let idx = _toIntArg(arg1);
                if (idx < 0) {
                    idx += len;
                }
                return (idx < 0 || idx >= len) ? null : chars[idx];
            } else if (typeof arg1 === 'string') {
                return str.includes(arg1) ? arg1 : null;
            } else if (arg1 instanceof RegExp) {
                const re = new RegExp(arg1.source, arg1.flags.replace(/[gy]/g, ''));
                const match = re.exec(str);
                return match ? match[0] : null;
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(arg1)} into Integer)`);
            }
        } else if (typeof arg1 === 'number' && typeof arg2 === 'number') {
            if (!Number.isFinite(arg1) || !Number.isFinite(arg2)) {
                throw new Error('RangeError (float out of range of integer)');
            } else {
                let start = Math.trunc(arg1);
                const count = Math.trunc(arg2);
                if (start < 0) {
                    start += len;
                }
                return (start < 0 || start > len || count < 0) ? null : chars.slice(start, start + count).join('');
            }
        } else if (arg1 instanceof RegExp) {
            const re = new RegExp(arg1.source, arg1.flags.replace(/[gy]/g, ''));
            const match = re.exec(str);
            if (!match) {
                return null;
            } else if (typeof arg2 === 'number') {
                let grp = _toIntArg(arg2);
                if (grp < 0) {
                    grp += match.length;
                }
                return (grp < 0 || grp >= match.length || typeof match[grp] === 'undefined') ? null : match[grp];
            } else if (typeof arg2 === 'string') {
                if (!match.groups || !Object.prototype.hasOwnProperty.call(match.groups, arg2)) {
                    throw new Error(`IndexError (undefined group name reference: ${arg2})`);
                } else {
                    return typeof match.groups[arg2] === 'undefined' ? null : match.groups[arg2];
                }
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(arg2)} into Integer)`);
            }
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(arg1)} into Integer)`);
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'include?', function rb_include__q(other_str) {
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        } else if (typeof other_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other_str)} into String)`);
        } else {
            return this.includes(other_str);
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'start_with?', function rb_start_with__q(...prefixes) {
        const str = String(this);
        for (let i = 0; i < prefixes.length; i++) {
            const prefix = prefixes[i];
            if (typeof prefix === 'string') {
                if (str.startsWith(prefix)) {
                    return true;
                }
            } else if (prefix instanceof RegExp) {
                const re = new RegExp(prefix.source, prefix.flags.replace(/[gy]/g, '') + 'y');
                re.lastIndex = 0;
                if (re.test(str)) {
                    return true;
                }
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(prefix)} into String)`);
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(String.prototype, null, 'end_with?', function rb_end_with__q(...suffixes) {
        const str = String(this);
        for (let i = 0; i < suffixes.length; i++) {
            const suffix = suffixes[i];
            if (typeof suffix !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(suffix)} into String)`);
            } else if (str.endsWith(suffix)) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(String.prototype, null, 'index', function rb_index(substr_or_regexp, offset = 0) {
        if (arguments.length === 0 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        const str = String(this);
        const chars = [...str];
        let cp_offset = _toIntArg(offset);
        if (cp_offset < 0) {
            cp_offset += chars.length;
        }
        if (cp_offset < 0 || cp_offset > chars.length) {
            return null;
        } else {
            const utf16_start = _cpToUtf16Index(chars, cp_offset);
            if (typeof substr_or_regexp === 'string') {
                const found = str.indexOf(substr_or_regexp, utf16_start);
                return found === -1 ? null : _utf16ToCpIndex(str, found);
            } else if (substr_or_regexp instanceof RegExp) {
                const flags = substr_or_regexp.flags.replace(/y/g, '');
                const re = new RegExp(substr_or_regexp.source, flags.includes('g') ? flags : flags + 'g');
                re.lastIndex = utf16_start;
                const match = re.exec(str);
                return match ? _utf16ToCpIndex(str, match.index) : null;
            } else {
                throw new Error(`TypeError (type mismatch: ${Typifier.getType(substr_or_regexp)} given)`);
            }
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'rindex', function rb_rindex(substr_or_regexp, offset) {
        if (arguments.length === 0 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        const str = String(this);
        const chars = [...str];
        let cp_limit = typeof offset === 'undefined' ? chars.length : _toIntArg(offset);
        if (cp_limit < 0) {
            cp_limit += chars.length;
        }
        if (cp_limit < 0) {
            return null;
        } else {
            if (cp_limit > chars.length) {
                cp_limit = chars.length;
            }
            const utf16_limit = _cpToUtf16Index(chars, cp_limit);
            if (typeof substr_or_regexp === 'string') {
                const found = str.lastIndexOf(substr_or_regexp, utf16_limit);
                return found === -1 ? null : _utf16ToCpIndex(str, found);
            } else if (substr_or_regexp instanceof RegExp) {
                const sticky_flags = substr_or_regexp.flags.replace(/[gy]/g, '') + 'y';
                const re = new RegExp(substr_or_regexp.source, sticky_flags);
                for (let i = utf16_limit; i >= 0; i--) {
                    if (i > 0 && i < str.length) {
                        const code = str.charCodeAt(i);
                        const prev = str.charCodeAt(i - 1);
                        if (code >= 0xDC00 && code <= 0xDFFF && prev >= 0xD800 && prev <= 0xDBFF) {
                            continue;
                        }
                    }
                    re.lastIndex = i;
                    if (re.exec(str)) {
                        return _utf16ToCpIndex(str, i);
                    }
                }
                return null;
            } else {
                throw new Error(`TypeError (type mismatch: ${Typifier.getType(substr_or_regexp)} given)`);
            }
        }
    });

    function _execMatchAt(str, pattern, pos) {
        let re;
        if (typeof pattern === 'string') {
            re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        } else if (pattern instanceof RegExp) {
            const flags = pattern.flags.replace(/y/g, '');
            re = new RegExp(pattern.source, flags.includes('g') ? flags : flags + 'g');
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
        }
        const chars = [...str];
        let cp_pos = Math.trunc(pos);
        if (cp_pos < 0) {
            cp_pos += chars.length;
        }
        if (cp_pos < 0 || cp_pos > chars.length) {
            return null;
        } else {
            re.lastIndex = _cpToUtf16Index(chars, cp_pos);
            return re.exec(str);
        }
    }

    RubyNice.definePatchMethod(String.prototype, null, 'match', function rb_match(pattern, pos_or_fn, fn) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        let pos = 0;
        let callback = null;
        if (typeof pos_or_fn === 'function') {
            callback = pos_or_fn;
        } else if (typeof pos_or_fn !== 'undefined') {
            pos = _toIntArg(pos_or_fn);
            if (typeof fn === 'function') {
                callback = fn;
            }
        }
        const match = _execMatchAt(String(this), pattern, pos);
        if (!match) {
            return null;
        } else {
            const match_arr = Array.from(match);
            return callback ? callback(match_arr) : match_arr;
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'match?', function rb_match__q(pattern, pos = 0) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        } else {
            return _execMatchAt(String(this), pattern, _toIntArg(pos)) !== null;
        }
    });
})();

RubyNice.definePatchMethod(String.prototype, null, 'length', function rb_length() {
    return [...this].length;
});

RubyNice.definePatchMethod(String.prototype, null, 'size', function rb_size() {
    return [...this].length;
});

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'String';
}
//<!-- /MODULE -->//