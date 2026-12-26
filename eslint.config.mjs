import globals from 'globals';

export default [
    {
        ignores: [
            'coverage/**',
            'dist/**',
            'doc/**',
            'node_modules/**',
            'spec/imports/node_modules/**',
            'tmp/**',
        ],
    },
    {
        files: ['src/ruby-nice/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'script',
            globals: {
                ...globals.node,
                ...globals.browser,
                Typifier: 'readonly',
            },
        },
        rules: {
            'no-undef': 'error',
            'no-unused-vars': ['error', { args: 'none', varsIgnorePattern: '^(self|Array|Object|String|Number)$' }],
        },
    },
    {
        files: ['src/esm/**/*.js', '**/*.mjs'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
        },
        rules: {
            'no-undef': 'error',
            'no-unused-vars': ['error', { args: 'none', varsIgnorePattern: '^(self|Array|Object|String|Number)$' }],
        },
    },
    {
        files: ['spec/**/*.js', 'spec/**/*.cjs', 'scripts/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: {
                ...globals.node,
                describe: 'readonly',
                it: 'readonly',
                expect: 'readonly',
                beforeEach: 'readonly',
                afterEach: 'readonly',
                beforeAll: 'readonly',
                afterAll: 'readonly',
                vi: 'readonly',
            },
        },
        rules: {
            'no-undef': 'error',
            'no-unused-vars': ['error', { args: 'none', varsIgnorePattern: '^(self|Array|Object|String|Number)$' }],
        },
    },
];
