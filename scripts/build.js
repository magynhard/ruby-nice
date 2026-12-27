/**
 * release build script
 */
const fs = require('fs');
const chalk = require('chalk');
const { minify } = require('terser');

const build_destination_dir = './dist/';

const build_exclusion_markers = [
    /\/\/<!-- MODULE -->\/\/(.*?)\/\/<!-- \/MODULE -->\/\//gs,
    /\/\/<!-- DOC -->\/\/(.*?)\/\/<!-- \/DOC -->\/\//gs,
];

const version_regex = /"version":\s*"([^"]*)"/sm;

const release_header_template = `/**
 * ruby-nice
 *
 * The nice javascript library to rubynize your javascript to be a happy programmer again.
 *
 * @version {{version}}
 * @date {{date}}
 * @link https://github.com/magynhard/ruby-nice
 * @author Matthäus J. N. Beyrle
 * @copyright Matthäus J. N. Beyrle
 */
`;

const core_source_files = [
    './src/ruby-nice/ruby-nice-class.js',
    './src/ruby-nice/math.js',
    './src/ruby-nice/object.js',
    './src/ruby-nice/array.js',
    './src/ruby-nice/string.js',
    './src/ruby-nice/number.js',
    './src/ruby-nice/date.js',
    './src/ruby-nice/set.js',
    './src/ruby-nice/regexp.js',
    './src/ruby-nice/secure-random.js',
    './src/ruby-nice/shellwords.js',
    './src/ruby-nice/base64.js',
    './src/ruby-nice/range.js',
    './src/ruby-nice/csv.js',
    './src/ruby-nice/cgi.js',
    './src/ruby-nice/uri.js',
    './src/ruby-nice/ipaddr.js',
    './src/ruby-nice/stringio.js',
    './src/ruby-nice/benchmark.js',
    './src/ruby-nice/logger.js',
    './src/ruby-nice/string-scanner.js',
];

const builds = {
    default: {
        destination_file: build_destination_dir + 'ruby-nice.js',
        destination_min_file: build_destination_dir + 'ruby-nice.min.js',
        source_files: core_source_files,
    },
    bundle: {
        destination_file: build_destination_dir + 'ruby-nice.bundle.js',
        destination_min_file: build_destination_dir + 'ruby-nice.bundle.min.js',
        source_files: [
            './node_modules/typifier/dist/typifier.js',
            ...core_source_files,
        ],
    },
};

function version() {
    const package_json = fs.readFileSync('./package.json', 'utf8');
    const match = version_regex.exec(package_json);
    return match[1];
}

function releaseTemplate() {
    return release_header_template
        .replace('{{version}}', version())
        .replace('{{date}}', new Date().toISOString());
}

function updateJsRubyNiceVersion(minor_bump = false) {
    const split_version = version().split('.').map((part) => parseInt(part, 10));
    if (minor_bump) {
        split_version[1] += 1;
        split_version[2] = 0;
    } else {
        split_version[split_version.length - 1] += 1;
    }
    const new_version = split_version.join('.');

    // package.json
    let package_json = fs.readFileSync('./package.json', 'utf8');
    package_json = package_json.replace(version_regex, `"version": "${new_version}"`);
    fs.writeFileSync('./package.json', package_json, 'utf8');

    // RubyNice class
    let ruby_nice_js = fs.readFileSync('./src/ruby-nice/ruby-nice-class.js', 'utf8');
    ruby_nice_js = ruby_nice_js.replace(/RubyNiceClass\._version\s*=\s*"[^"]+";/gm, `RubyNiceClass._version = "${new_version}";`);
    fs.writeFileSync('./src/ruby-nice/ruby-nice-class.js', ruby_nice_js, 'utf8');

    return new_version;
}

function buildSource(source_files) {
    let final_file = '';
    for (const source_file of source_files) {
        final_file += fs.readFileSync(source_file, 'utf8') + '\n';
    }
    for (const regex of build_exclusion_markers) {
        final_file = final_file.replace(regex, '');
    }
    if (final_file.includes('require(') || final_file.includes('module.exports')) {
        throw new Error('Browser build still contains Node.js module syntax (require() or module.exports).');
    }
    return final_file;
}

async function main() {
    const no_bump = process.argv.includes('--no-bump');
    const minor_bump = process.argv.includes('--minor');

    console.log(chalk.yellow('##############################'));
    console.log(chalk.yellow('# RubyNice build script'));
    console.log(chalk.yellow('##############################'));

    if (no_bump) {
        console.log(`Skipping version bump (--no-bump), keeping ${version()} ...`);
    } else {
        console.log(`Updating version from ${version()}${minor_bump ? ' (--minor)' : ''} ...`);
        console.log(`... to version ${updateJsRubyNiceVersion(minor_bump)}`);
    }
    console.log();
    console.log('Building JS ...');

    fs.mkdirSync(build_destination_dir, { recursive: true });

    for (const build_key of Object.keys(builds)) {
        const build = builds[build_key];
        console.log(` ${chalk.yellow('-')} ${build_key} ...`);
        const raw_code = buildSource(build.source_files);
        const header = releaseTemplate();
        fs.writeFileSync(build.destination_file, header + raw_code, 'utf8');

        console.log(`${chalk.yellow('    - minify')} ...`);
        const minified = await minify(raw_code, {
            ecma: 2020,
            compress: true,
            mangle: true,
            format: { comments: false },
        });
        if (minified.error) {
            throw minified.error;
        }
        fs.writeFileSync(build.destination_min_file, header + minified.code, 'utf8');

        if (build_key === 'bundle') {
            console.log(`${chalk.yellow('    - browser ESM (.mjs)')} ...`);
            const mjs_exports = [
                '',
                'RubyNice.RubyNice = RubyNice;',
                'const _RubyNiceMath = RubyNice.Math;',
                'const _RubyNiceRegexp = RubyNice.Regexp;',
                'const _RubyNiceSecureRandom = RubyNice.SecureRandom;',
                'const _RubyNiceShellwords = RubyNice.Shellwords;',
                'const _RubyNiceBase64 = RubyNice.Base64;',
                'const _RubyNiceRange = RubyNice.Range;',
                'const _RubyNiceCSV = RubyNice.CSV;',
                'const _RubyNiceCGI = RubyNice.CGI;',
                'const _RubyNiceURI = RubyNice.URI;',
                'const _RubyNiceIPAddr = RubyNice.IPAddr;',
                'const _RubyNiceStringIO = RubyNice.StringIO;',
                'const _RubyNiceBenchmark = RubyNice.Benchmark;',
                'const _RubyNiceLogger = RubyNice.Logger;',
                'const _RubyNiceStringScanner = RubyNice.StringScanner;',
                'export default RubyNice;',
                'export {',
                '    RubyNice,',
                '    _RubyNiceMath as Math,',
                '    _RubyNiceRegexp as Regexp,',
                '    _RubyNiceSecureRandom as SecureRandom,',
                '    _RubyNiceShellwords as Shellwords,',
                '    _RubyNiceBase64 as Base64,',
                '    _RubyNiceRange as Range,',
                '    _RubyNiceCSV as CSV,',
                '    _RubyNiceCGI as CGI,',
                '    _RubyNiceURI as URI,',
                '    _RubyNiceIPAddr as IPAddr,',
                '    _RubyNiceStringIO as StringIO,',
                '    _RubyNiceBenchmark as Benchmark,',
                '    _RubyNiceLogger as Logger,',
                '    _RubyNiceStringScanner as StringScanner,',
                '};',
                '',
            ].join('\n');
            const mjs_code = header + raw_code + mjs_exports;
            fs.writeFileSync(build_destination_dir + 'ruby-nice.bundle.mjs', mjs_code, 'utf8');

            console.log(`${chalk.yellow('    - browser CJS (.cjs)')} ...`);
            const cjs_code = header + raw_code + "\nRubyNice.RubyNice = RubyNice;\nif (typeof module !== 'undefined' && module.exports) {\n    module.exports = RubyNice;\n}\n";
            fs.writeFileSync(build_destination_dir + 'ruby-nice.bundle.cjs', cjs_code, 'utf8');
        }
    }

    console.log(chalk.green('All done!'));
}

main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
