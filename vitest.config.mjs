import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        globals: true,
        include: ['spec/*-spec.js'],
        globalSetup: ['spec/helpers/global-setup.mjs'],
        pool: 'forks',          // specs use process.chdir(), not allowed in worker threads
        fileParallelism: false, // spec files share tmp/
        isolate: true,          // fresh process per file: catches missing requires
        coverage: {
            provider: 'v8',
            include: ['src/ruby-nice/**/*.js'],
            reporter: ['text', 'html'],
            thresholds: {
                statements: 78,
                branches: 70,
                functions: 57,
                lines: 79,
            },
        },
    },
});
