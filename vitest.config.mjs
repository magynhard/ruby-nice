import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        globals: true,
        include: ['spec/*-spec.js'],
        globalSetup: ['spec/helpers/global-setup.mjs'],
        pool: 'forks',          // specs use process.chdir(), not allowed in worker threads
        fileParallelism: false, // spec files share tmp/
        isolate: true,          // fresh process per file: catches missing requires
    },
});
