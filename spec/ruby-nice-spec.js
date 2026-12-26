const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const package_json = require('../package.json');

//----------------------------------------------------------------------------------------------------

describe('RubyNice', function () {
    beforeEach(function () {
    });
    it('can return a version', function () {
        expect(RubyNice.getVersion()).toContain('.');
    });
    it('matches package.json version', function () {
        expect(RubyNice.getVersion()).toEqual(package_json.version);
    });
    it('detects Node.js runtime', function () {
        expect(RubyNice.isRunningInNodeJs()).toEqual(true);
        expect(RubyNice.isRunningInBrowser()).toEqual(false);
    });
    it('loads ported classes before entry point without circular dependency issues', function () {
        const cases = [
            { path: '../src/ruby-nice/dir.js', key: 'Dir', method: 'glob' },
            { path: '../src/ruby-nice/env.js', key: 'Env', method: 'get' },
            { path: '../src/ruby-nice/system.js', key: 'System', method: 'getUserName' },
        ];
        const entry_path = require.resolve('../src/ruby-nice/ruby-nice.js');
        for (const test_case of cases) {
            const mod_path = require.resolve(test_case.path);
            delete require.cache[mod_path];
            delete require.cache[entry_path];
            const ported = require(mod_path);
            const entry = require(entry_path);
            expect(entry[test_case.key]).toBe(ported);
            expect(typeof entry[test_case.key][test_case.method]).toEqual('function');
        }
    });
});

//----------------------------------------------------------------------------------------------------