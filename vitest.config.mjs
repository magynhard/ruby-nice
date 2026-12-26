import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        globals: true,
        include: ['spec/*-spec.js'],
        pool: 'forks',          // specs use process.chdir(), not allowed in worker threads
        isolate: true,          // fresh process per file: catches missing requires
        coverage: {
            provider: 'v8',
            include: ['src/ruby-nice/**/*.js'],
            reporter: ['text', 'html'],
            thresholds: {
                statements: 80,
                branches: 73,
                functions: 57,
                lines: 81,
            },
        },
    },
});
