const Env = require('../src/ruby-nice/env.js');

describe('Env', function () {
    let env_snapshot;

    beforeEach(function () {
        env_snapshot = { ...process.env };
    });

    afterEach(function () {
        for (const key of Object.keys(process.env)) {
            if (!Object.hasOwn(env_snapshot, key)) {
                delete process.env[key];
            }
        }
        for (const [key, value] of Object.entries(env_snapshot)) {
            process.env[key] = value;
        }
    });

    describe('get()', function () {
        it('returns the value of an existing environment variable (Ruby: ENV["PATH"])', function () {
            process.env.RUBY_NICE_TEST_EXISTING = 'existing_val';
            expect(Env.get('RUBY_NICE_TEST_EXISTING')).toEqual('existing_val');
        });

        it('returns undefined for a missing environment variable (Difference to Ruby: Ruby ENV["MISSING"] returns nil)', function () {
            delete process.env.RUBY_NICE_MISSING_VAR;
            expect(Env.get('RUBY_NICE_MISSING_VAR')).toBeUndefined();
        });

        it('returns the value previously set via Env.set() (Ruby: ENV["RUBY_NICE_TEST"] = "hello"; ENV["RUBY_NICE_TEST"])', function () {
            Env.set('RUBY_NICE_TEST_VAR', 'hello');
            expect(Env.get('RUBY_NICE_TEST_VAR')).toEqual('hello');
        });
    });

    describe('set()', function () {
        it('sets a new environment variable in process.env (Ruby: ENV["RUBY_NICE_NEW"] = "abc")', function () {
            Env.set('RUBY_NICE_NEW_VAR', 'abc');
            expect(process.env.RUBY_NICE_NEW_VAR).toEqual('abc');
            expect(Env.get('RUBY_NICE_NEW_VAR')).toEqual('abc');
        });

        it('overwrites an existing environment variable (Ruby: ENV["RUBY_NICE_TEST"] = "world")', function () {
            Env.set('RUBY_NICE_OVERWRITE_VAR', 'initial');
            Env.set('RUBY_NICE_OVERWRITE_VAR', 'world');
            expect(Env.get('RUBY_NICE_OVERWRITE_VAR')).toEqual('world');
        });

        it('supports setting an empty string value', function () {
            Env.set('RUBY_NICE_EMPTY_VAR', '');
            expect(Env.get('RUBY_NICE_EMPTY_VAR')).toEqual('');
        });

        it('coerces numeric and boolean values to strings in process.env (Difference to Ruby: Ruby raises TypeError on non-string values and returns the assigned value instead of undefined)', function () {
            const num_ret = Env.set('RUBY_NICE_NUM_VAR', 42);
            expect(num_ret).toBeUndefined();
            expect(Env.get('RUBY_NICE_NUM_VAR')).toEqual('42');

            Env.set('RUBY_NICE_BOOL_VAR', true);
            expect(Env.get('RUBY_NICE_BOOL_VAR')).toEqual('true');
        });
    });
});
