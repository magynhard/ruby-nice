//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
}
//<!-- /MODULE -->//

/**
 * RubyNiceClass
 *
 * Rubynize Javascript - add ruby methods and functions to Javascript!
 *
 */
class RubyNiceClass {
    /**
     * Prevent using a method inside the browser
     */
    static ensureRunningInNodeJs() {
        const self = RubyNiceClass;
        if (!self.isRunningInNodeJs()) {
            throw new Error(`The used method can only be used when running with node js.`);
        }
    }

    static getVersion() {
        const self = RubyNiceClass;
        return self._version;
    }

    /**
     * Check if this javascript is running in node js
     *
     * @returns {boolean} true if running inside node js (not browser)
     */
    static isRunningInNodeJs() {
        return !!(typeof process !== 'undefined' && process.versions && process.versions.node);
    }

    /**
     * Check if this javascript is running in a browser
     *
     * @returns {boolean} true if running inside browser
     */
    static isRunningInBrowser() {
        const self = RubyNiceClass;
        return !self.isRunningInNodeJs();
    }
}

/**
 * @type {string}
 * @private
 */
RubyNiceClass._version = "0.4.0";

// Expose RubyNice as a global in concatenated browser builds
/* eslint-disable-next-line no-unused-vars */
var RubyNice = RubyNiceClass;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RubyNiceClass;
}
//<!-- /MODULE -->//