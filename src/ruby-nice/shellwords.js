//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * Shellwords module port of Ruby.
 *
 * Manipulates strings according to the word parsing and quoting rules of the
 * UNIX Bourne shell (IEEE Std 1003.1-2008). Works in both Node.js and browser
 * environments.
 *
 */
class Shellwords {

    /**
     * Escapes a string so that it can be safely used in a Bourne shell command line.
     *
     * Alias for `Shellwords.shellescape(str)`.
     *
     * @example
     *      RubyNice.Shellwords.escape("It's better to give than to receive")
     *      // => "It\\'s\\ better\\ to\\ give\\ than\\ to\\ receive"
     *
     *      RubyNice.Shellwords.escape("")
     *      // => "''"
     *
     * @param {string|number|boolean|null|undefined|*} str - Value to escape
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-escape
     */
    static escape(str) {
        const self = Shellwords;
        return self.shellescape(str);
    }

    /**
     * Builds a command line string from an argument list, escaping each element
     * and joining with spaces.
     *
     * Alias for `Shellwords.shelljoin(array)`.
     *
     * @example
     *      RubyNice.Shellwords.join(["There's", "a", "time", "and", "place"])
     *      // => "There\\'s a time and place"
     *
     * @param {Array<*>} array - Array of command line arguments
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-join
     */
    static join(array) {
        const self = Shellwords;
        return self.shelljoin(array);
    }

    /**
     * Escapes a string so that it can be safely used in a Bourne shell command line.
     *
     * Returns `"''"` if the stringified input is empty. Throws `ArgumentError` if
     * the input contains a NUL (`\0`) character.
     *
     * @example
     *      RubyNice.Shellwords.shellescape("Funny GIFs")
     *      // => "Funny\\ GIFs"
     *
     *      RubyNice.Shellwords.shellescape("a\nb")
     *      // => "a'\n'b"
     *
     * @param {string|number|boolean|null|undefined|*} str - Value to escape
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellescape
     */
    static shellescape(str) {
        let s;
        if (str === null || str === undefined) {
            s = '';
        } else if (typeof str === 'string') {
            s = str;
        } else {
            s = String(str);
        }
        if (s.length === 0) {
            return "''";
        }
        if (s.indexOf('\0') !== -1) {
            throw new Error('ArgumentError (NUL character)');
        }
        s = s.replace(/[^A-Za-z0-9_\-.,:+/@\n]/gu, '\\$&');
        s = s.replace(/\n/g, "'\n'");
        return s;
    }

    /**
     * Builds a command line string from an argument list `array`.
     *
     * All elements are escaped via `shellescape` and joined by a single space.
     *
     * @example
     *      RubyNice.Shellwords.shelljoin(["ls", "-l", "Funny GIFs"])
     *      // => "ls -l Funny\\ GIFs"
     *
     * @param {Array<*>} array - Array of command line arguments
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shelljoin
     */
    static shelljoin(array) {
        const self = Shellwords;
        if (!Array.isArray(array)) {
            throw new Error(`TypeError (no implicit conversion of ${array === null ? 'nil' : Typifier.getType(array)} into Array)`);
        }
        const escaped = new Array(array.length);
        for (let i = 0; i < array.length; ++i) {
            escaped[i] = self.shellescape(array[i]);
        }
        return escaped.join(' ');
    }

    /**
     * Splits a string into an array of tokens in the same way the UNIX Bourne
     * shell does.
     *
     * Throws `ArgumentError` on unmatched quotes or NUL (`\0`) characters.
     *
     * @example
     *      RubyNice.Shellwords.shellsplit('here are "two words"')
     *      // => ['here', 'are', 'two words']
     *
     * @param {string} line - Shell command line string
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellsplit
     */
    static shellsplit(line) {
        if (typeof line !== 'string') {
            if (line === null || line === undefined) {
                throw new Error(`NoMethodError (undefined method 'scan' for ${line === null ? 'nil' : 'undefined'})`);
            }
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(line)} into String)`);
        }
        const words = [];
        let field = '';
        const token_regex = /\s*(?:([^\0\s\\'"]+)|'([^\0']*)'|"((?:[^\0"\\]|\\[^\0])*)"|(\\[^\0]?)|(\S))(\s)?/y;
        let match;
        while ((match = token_regex.exec(line)) !== null) {
            const word = match[1];
            const sq = match[2];
            const dq = match[3];
            const esc = match[4];
            const garbage = match[5];
            const sep = match[6];
            if (garbage !== undefined) {
                const b = match.index;
                let snippet = match[0];
                if (b > 0) {
                    snippet = '...' + snippet;
                }
                const kind = garbage === '\0' ? 'Nul character' : 'Unmatched quote';
                throw new Error(`ArgumentError (${kind} at ${b}: ${snippet})`);
            }
            if (word !== undefined) {
                field += word;
            } else if (sq !== undefined) {
                field += sq;
            } else if (dq !== undefined) {
                field += dq.replace(/\\([$`"\\\n])/g, '$1');
            } else if (esc !== undefined) {
                field += esc.replace(/\\(.)/g, '$1');
            }
            if (sep !== undefined || token_regex.lastIndex === line.length) {
                words.push(field);
                field = '';
            }
        }
        return words;
    }

    /**
     * Alias for `Shellwords.shellsplit(line)`.
     *
     * @example
     *      RubyNice.Shellwords.shellwords('foo "bar baz"')
     *      // => ['foo', 'bar baz']
     *
     * @param {string} line - Shell command line string
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellwords
     */
    static shellwords(line) {
        const self = Shellwords;
        return self.shellsplit(line);
    }

    /**
     * Alias for `Shellwords.shellsplit(line)`.
     *
     * @example
     *      RubyNice.Shellwords.split('three blind "mice"')
     *      // => ['three', 'blind', 'mice']
     *
     * @param {string} line - Shell command line string
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-split
     */
    static split(line) {
        const self = Shellwords;
        return self.shellsplit(line);
    }
}

RubyNice.Shellwords = Shellwords;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Shellwords;
}
//<!-- /MODULE -->//
