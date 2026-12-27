/**
 * Generates Ruby 4.0 coverage matrix markdown tables in doc/coverage/.
 *
 * Usage:
 *   node scripts/coverage-matrix.js           # reads committed doc/coverage/ruby-4.0-methods.json
 *   node scripts/coverage-matrix.js --refresh # refreshes method list via Docker ruby:4.0
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const COVERAGE_DIR = path.resolve(__dirname, '../doc/coverage');
const SRC_DIR = path.resolve(__dirname, '../src/ruby-nice');
const METHODS_JSON = path.join(COVERAGE_DIR, 'ruby-4.0-methods.json');
const OVERRIDES_JSON = path.join(COVERAGE_DIR, 'overrides.json');

const CLASSES = [
    { name: 'String', file: 'string.md', separator: '#' },
    { name: 'Array', file: 'array.md', separator: '#' },
    { name: 'Hash', file: 'hash.md', separator: '#' },
    { name: 'Enumerable', file: 'enumerable.md', separator: '#' },
    { name: 'Integer', file: 'integer.md', separator: '#' },
    { name: 'Float', file: 'float.md', separator: '#' },
    { name: 'Math', file: 'math.md', separator: '.' },
    { name: 'Time', file: 'time.md', separator: '#' },
    { name: 'Date', file: 'date.md', separator: '#' },
    { name: 'Set', file: 'set.md', separator: '#' },
    { name: 'Regexp', file: 'regexp.md', separators: ['.', '#'] },
    { name: 'File', file: 'file.md', separator: '.' },
    { name: 'Dir', file: 'dir.md', separator: '.' },
    { name: 'FileUtils', file: 'file-utils.md', separator: '.' },
    { name: 'ENV', file: 'env.md', separator: '.' },
    { name: 'SecureRandom', file: 'secure-random.md', separator: '.' },
    { name: 'Shellwords', file: 'shellwords.md', separator: '.' },
    { name: 'Base64', file: 'base64.md', separator: '.' },
    { name: 'Digest', file: 'digest.md', separators: ['.', '#'] },
    { name: 'Range', file: 'range.md', separator: '#' },
    { name: 'Pathname', file: 'pathname.md', separators: ['.', '#'] },
    { name: 'CSV', file: 'csv.md', separators: ['.', '#'] },
    { name: 'Tempfile', file: 'tempfile.md', separators: ['.', '#'] },
    { name: 'Process', file: 'process.md', separator: '.' },
    { name: 'CGI', file: 'cgi.md', separator: '.' },
    { name: 'URI', file: 'uri.md', separators: ['.', '#'] },
    { name: 'IPAddr', file: 'ipaddr.md', separators: ['.', '#'] },
    { name: 'Zlib', file: 'zlib.md', separator: '.' },
    { name: 'StringIO', file: 'stringio.md', separators: ['.', '#'] },
    { name: 'Benchmark', file: 'benchmark.md', separators: ['.', '#'] },
    { name: 'Logger', file: 'logger.md', separators: ['.', '#'] },
    { name: 'StringScanner', file: 'string-scanner.md', separators: ['.', '#'] },
];

const WORLD_1_CLASSES = new Set([
    'String', 'Array', 'Hash', 'Enumerable', 'Integer', 'Float', 'Math',
    'Time', 'Date', 'Set', 'Regexp',
]);

const IO_METHODS_FOR_FILE = new Set([
    'read', 'write', 'binread', 'binwrite', 'readlines', 'foreach', 'copy_stream',
]);

const FORBIDDEN_OBJECT_NAMES = new Set([
    'then', 'catch', 'finally', 'get', 'set', 'has', 'delete', 'clear', 'add',
    'size', 'length', 'count', 'keys', 'values', 'entries', 'forEach', 'each',
    'map', 'filter', 'find', 'select', 'reject', 'toJSON', 'toString', 'valueOf',
    'constructor', 'next', 'done', 'value', 'on', 'emit', 'pipe', 'call', 'apply', 'bind',
]);

const STATUS_ORDER = {
    ported: 0,
    ported_differs: 0,
    open: 1,
    native: 2,
    not_portable: 3,
};

function decodeRDocMethodName(anchor) {
    return anchor.replace(/(?:^|-)([0-9A-F]{2})(?=-|$)/g, (_, hex) => {
        return String.fromCharCode(parseInt(hex, 16));
    });
}

function refreshRubyMethods() {
    const ruby_script = [
        'require "json"',
        'require "fileutils"',
        'io_file_methods = %w[read write binread binwrite readlines foreach copy_stream].map(&:to_sym)',
        'core_classes = {',
        '  "String" => String.public_instance_methods(false).map(&:to_s).sort,',
        '  "Array" => Array.public_instance_methods(false).map(&:to_s).sort,',
        '  "Hash" => Hash.public_instance_methods(false).map(&:to_s).sort,',
        '  "Enumerable" => Enumerable.public_instance_methods(false).map(&:to_s).sort,',
        '  "Integer" => Integer.public_instance_methods(false).map(&:to_s).sort,',
        '  "Float" => Float.public_instance_methods(false).map(&:to_s).sort,',
        '  "Math" => Math.singleton_methods(false).map(&:to_s).sort,',
        '  "File" => (File.singleton_methods(false) | (IO.singleton_methods(false) & io_file_methods)).map(&:to_s).sort,',
        '  "Dir" => Dir.singleton_methods(false).map(&:to_s).sort,',
        '  "FileUtils" => FileUtils.singleton_methods(false).map(&:to_s).sort,',
        '  "ENV" => ENV.singleton_methods(false).map(&:to_s).sort,',
        '}',
        'require "time"',
        'require "date"',
        'require "securerandom"',
        'require "shellwords"',
        'require "base64"',
        'require "digest"',
        'require "pathname"',
        'require "csv"',
        'require "tempfile"',
        'require "cgi/escape"',
        'require "uri"',
        'require "ipaddr"',
        'require "zlib"',
        'require "stringio"',
        'require "benchmark"',
        'require "logger"',
        'require "strscan"',
        'tempfile_io_delegated = %w[read write puts print gets readlines each_line rewind seek tell pos flush fsync truncate eof? closed? stat chmod to_path]',
        'tempfile_own_i = Tempfile.instance_methods(false).select { |m| Tempfile.instance_method(m).owner == Tempfile }.map(&:to_s)',
        'data = {',
        '  "ruby_version" => RUBY_VERSION,',
        '  "classes" => core_classes.merge({',
        '    "Time" => Time.public_instance_methods(false).map(&:to_s).sort,',
        '    "Date" => Date.public_instance_methods(false).map(&:to_s).sort,',
        '    "Set" => Set.public_instance_methods(false).map(&:to_s).sort,',
        '    "Regexp" => { "singleton" => Regexp.singleton_methods(false).map(&:to_s).sort, "instance" => Regexp.public_instance_methods(false).map(&:to_s).sort },',
        '    "SecureRandom" => (SecureRandom.singleton_methods(false) | Random::Formatter.public_instance_methods(false)).map(&:to_s).sort,',
        '    "Shellwords" => Shellwords.singleton_methods(false).map(&:to_s).sort,',
        '    "Base64" => Base64.singleton_methods(false).map(&:to_s).sort,',
        '    "Digest" => { "singleton" => (Digest.singleton_methods(false) | Digest::Class.singleton_methods(false)).map(&:to_s).sort, "instance" => Digest::Instance.public_instance_methods(false).map(&:to_s).sort },',
        '    "Range" => Range.public_instance_methods(false).map(&:to_s).sort,',
        '    "Pathname" => { "singleton" => Pathname.singleton_methods(false).map(&:to_s).sort, "instance" => Pathname.public_instance_methods(false).map(&:to_s).sort },',
        '    "CSV" => { "singleton" => CSV.singleton_methods(false).map(&:to_s).sort, "instance" => CSV.public_instance_methods(false).map(&:to_s).sort },',
        '    "Tempfile" => { "singleton" => Tempfile.singleton_methods(false).map(&:to_s).sort, "instance" => (tempfile_own_i | tempfile_io_delegated).sort },',
        '    "Process" => Process.singleton_methods(false).map(&:to_s).sort,',
        '    "CGI" => CGI::Escape.instance_methods(false).map(&:to_s).sort,',
        '    "URI" => { "singleton" => (URI.singleton_methods(false) | URI.private_instance_methods(false)).map(&:to_s).sort, "instance" => URI::Generic.public_instance_methods(false).map(&:to_s).sort },',
        '    "IPAddr" => { "singleton" => IPAddr.singleton_methods(false).map(&:to_s).sort, "instance" => IPAddr.public_instance_methods(false).map(&:to_s).sort },',
        '    "Zlib" => Zlib.singleton_methods(false).map(&:to_s).sort,',
        '    "StringIO" => { "singleton" => StringIO.singleton_methods(false).map(&:to_s).sort, "instance" => StringIO.public_instance_methods(false).map(&:to_s).sort },',
        '    "Benchmark" => { "singleton" => Benchmark.singleton_methods(false).map(&:to_s).sort, "instance" => Benchmark::Tms.public_instance_methods(false).map(&:to_s).sort },',
        '    "Logger" => { "singleton" => Logger.singleton_methods(false).map(&:to_s).sort, "instance" => Logger.public_instance_methods(false).map(&:to_s).sort },',
        '    "StringScanner" => { "singleton" => StringScanner.singleton_methods(false).map(&:to_s).sort, "instance" => StringScanner.public_instance_methods(false).map(&:to_s).sort },',
        '  })',
        '}',
        'puts JSON.pretty_generate(data)',
    ].join('\n');

    const output = execFileSync('docker', ['run', '--rm', 'ruby:4.0', 'ruby', '-e', ruby_script], {
        encoding: 'utf8',
    });
    fs.mkdirSync(COVERAGE_DIR, { recursive: true });
    fs.writeFileSync(METHODS_JSON, output.trim() + '\n', 'utf8');
    console.log(`Updated ${path.relative(process.cwd(), METHODS_JSON)}`);
}

function scanPortedMethods() {
    const ported = new Map();
    const files = fs.readdirSync(SRC_DIR).filter((file) => file.endsWith('.js')).sort();
    const doc_regex = /\/\*\*([\s\S]*?)\*\/\s*(?:static\s+([A-Za-z0-9_]+)\s*\(|value:\s*function\s+([A-Za-z0-9_]+)\s*\(|([A-Za-z0-9_]+)\s*\()/g;
    const see_regex = /@see\s+https:\/\/docs\.ruby-lang\.org\/en\/4\.0\/([A-Za-z0-9_\/]+)\.html#method-([ic])-([A-Za-z0-9_-]+)/g;

    for (const file of files) {
        const content = fs.readFileSync(path.join(SRC_DIR, file), 'utf8');
        let doc_match;
        while ((doc_match = doc_regex.exec(content)) !== null) {
            const block = doc_match[1];
            const js_name = doc_match[2] || doc_match[3] || doc_match[4];
            if (!js_name || !block.includes('@see')) {
                continue;
            }
            const differs = block.includes('**Difference to Ruby:**');
            let see_match;
            see_regex.lastIndex = 0;
            while ((see_match = see_regex.exec(block)) !== null) {
                const raw_class = see_match[1];
                const kind = see_match[2];
                const ruby_method = decodeRDocMethodName(see_match[3]);

                // Only array.js / object.js document World 1 Enumerable# methods
                if (raw_class === 'Enumerable' && file !== 'array.js' && file !== 'object.js') {
                    continue;
                }

                const target_keys = [];
                if (raw_class === 'Random/Formatter') {
                    target_keys.push(`SecureRandom.${ruby_method}`);
                } else if (raw_class === 'Digest/Class') {
                    target_keys.push(`Digest.${ruby_method}`);
                } else if (raw_class === 'Digest/Instance') {
                    target_keys.push(`Digest#${ruby_method}`);
                } else if (raw_class === 'CGI/Escape') {
                    target_keys.push(`CGI.${ruby_method}`);
                } else if (raw_class === 'URI/Generic') {
                    target_keys.push(kind === 'c' ? `URI.${ruby_method}` : `URI#${ruby_method}`);
                } else if (raw_class === 'Zlib/Deflate' || raw_class === 'Zlib/Inflate') {
                    target_keys.push(`Zlib.${ruby_method}`);
                } else if (raw_class === 'Benchmark/Tms') {
                    target_keys.push(`Benchmark#${ruby_method}`);
                } else {
                    const separator = kind === 'c' ? '.' : '#';
                    target_keys.push(`${raw_class}${separator}${ruby_method}`);
                    if (raw_class === 'IO' && kind === 'c' && IO_METHODS_FOR_FILE.has(ruby_method)) {
                        target_keys.push(`File.${ruby_method}`);
                    }
                }

                for (const key of target_keys) {
                    const existing = ported.get(key);
                    if (existing) {
                        if (existing.js_name === 'constructor' && js_name !== 'constructor') {
                            existing.js_name = js_name;
                        }
                        existing.differs = existing.differs || differs;
                    } else {
                        ported.set(key, { js_name, file, differs });
                    }
                }
            }
        }
    }

    return ported;
}

function snakeToCamel(name) {
    return name.replace(/_([a-zA-Z0-9])/g, (_, ch) => ch.toUpperCase());
}

function toRubyMethodName(ruby_name) {
    if (ruby_name.endsWith('?')) {
        return `rb_${ruby_name.slice(0, -1)}__q`;
    }
    if (ruby_name.endsWith('!')) {
        return `rb_${ruby_name.slice(0, -1)}__b`;
    }
    return `rb_${ruby_name}`;
}

function suggestJsName(ruby_class, ruby_method, planned_names) {
    if (planned_names && planned_names[ruby_method]) {
        return `${planned_names[ruby_method]}()`;
    }
    let name = ruby_method;
    let prefix = '';
    let suffix = '';
    if (name.endsWith('?')) {
        name = name.slice(0, -1);
        prefix = 'is';
    } else if (name.endsWith('!')) {
        name = name.slice(0, -1);
        suffix = 'Bang';
    }
    let camel = snakeToCamel(name);
    if (prefix) {
        camel = prefix + camel.charAt(0).toUpperCase() + camel.slice(1);
    }
    camel += suffix;
    if (ruby_class === 'Hash' && FORBIDDEN_OBJECT_NAMES.has(camel)) {
        camel += 'Object';
    }
    return `${camel}()`;
}

function escapeCell(text) {
    return String(text).replace(/\|/g, '\\|');
}

function lookupOverride(map, sep, method, is_dual) {
    if (!map) {
        return { found: false, value: undefined };
    }
    if (is_dual) {
        const qualified = `${sep}${method}`;
        if (Object.prototype.hasOwnProperty.call(map, qualified)) {
            return { found: true, value: map[qualified] };
        }
    }
    if (Object.prototype.hasOwnProperty.call(map, method)) {
        return { found: true, value: map[method] };
    }
    return { found: false, value: undefined };
}

function buildClassMatrix(class_info, methods_data, ported, overrides) {
    const class_overrides = overrides[class_info.name] || {};
    const native = class_overrides.native || {};
    const not_portable = class_overrides.not_portable || {};
    const planned_names = class_overrides.planned_names || {};
    const is_world_1 = WORLD_1_CLASSES.has(class_info.name);
    const is_math = class_info.name === 'Math';
    const is_dual = Array.isArray(class_info.separators);

    const groups = is_dual
        ? [
            { sep: '.', list: (methods_data && methods_data.singleton) || [] },
            { sep: '#', list: (methods_data && methods_data.instance) || [] },
        ]
        : [
            { sep: class_info.separator, list: Array.isArray(methods_data) ? methods_data : [] },
        ];

    const rows = [];
    const counts = { total: 0, ported: 0, ported_differs: 0, open: 0, native: 0, not_portable: 0 };

    for (const group of groups) {
        const sep = group.sep;
        for (const method of group.list) {
            counts.total += 1;
            const key = `${class_info.name}${sep}${method}`;
            const ruby_label = `\`${key}\``;
            const ported_info = ported.get(key);
            const native_entry = lookupOverride(native, sep, method, is_dual);
            const not_portable_entry = lookupOverride(not_portable, sep, method, is_dual);
            const is_regexp_singleton = class_info.name === 'Regexp' && sep === '.';

            if (ported_info) {
                let js_cell;
                let ruby_mirror_cell = '–';
                let note_prefix = '';

                if (is_math) {
                    const is_native_math = Object.prototype.hasOwnProperty.call(globalThis.Math, method);
                    js_cell = is_native_math
                        ? `\`RubyNice.Math.${ported_info.js_name}()\``
                        : `\`RubyNice.Math.${ported_info.js_name}()\` / \`Math.${ported_info.js_name}()\``;
                    ruby_mirror_cell = `\`Math.${toRubyMethodName(method)}()\``;
                    note_prefix = is_native_math
                        ? `Native \`Math.${method}()\` untouched`
                        : 'Patched on `globalThis.Math`';
                } else if (is_regexp_singleton) {
                    const is_native_regexp = Object.prototype.hasOwnProperty.call(globalThis.RegExp, ported_info.js_name);
                    js_cell = is_native_regexp
                        ? `\`RubyNice.Regexp.${ported_info.js_name}()\``
                        : `\`RubyNice.Regexp.${ported_info.js_name}()\` / \`RegExp.${ported_info.js_name}()\``;
                    ruby_mirror_cell = `\`RegExp.${toRubyMethodName(method)}()\``;
                    note_prefix = is_native_regexp
                        ? `Native \`RegExp.${ported_info.js_name}()\` untouched`
                        : 'Patched on `globalThis.RegExp`';
                } else {
                    js_cell = `\`${ported_info.js_name}()\``;
                    if (is_world_1) {
                        ruby_mirror_cell = `\`${toRubyMethodName(method)}()\``;
                    }
                }

                if (ported_info.differs) {
                    counts.ported_differs += 1;
                    const differs_note = `See \`src/ruby-nice/${ported_info.file}\``;
                    rows.push({
                        ruby: ruby_label,
                        sep,
                        method,
                        js: js_cell,
                        ruby_mirror: ruby_mirror_cell,
                        status_key: 'ported_differs',
                        status: '⚠️ ported (differs)',
                        note: note_prefix ? `${note_prefix}. ${differs_note}` : differs_note,
                    });
                } else {
                    counts.ported += 1;
                    rows.push({
                        ruby: ruby_label,
                        sep,
                        method,
                        js: js_cell,
                        ruby_mirror: ruby_mirror_cell,
                        status_key: 'ported',
                        status: '✅ ported',
                        note: note_prefix,
                    });
                }
            } else if (native_entry.found) {
                counts.native += 1;
                rows.push({
                    ruby: ruby_label,
                    sep,
                    method,
                    js: '–',
                    ruby_mirror: '–',
                    status_key: 'native',
                    status: '🟰 native',
                    note: `\`${native_entry.value}\``,
                });
            } else if (not_portable_entry.found) {
                counts.not_portable += 1;
                rows.push({
                    ruby: ruby_label,
                    sep,
                    method,
                    js: '–',
                    ruby_mirror: '–',
                    status_key: 'not_portable',
                    status: '🚫 not portable',
                    note: not_portable_entry.value,
                });
            } else if (/^[^a-zA-Z_]/.test(method)) {
                counts.not_portable += 1;
                rows.push({
                    ruby: ruby_label,
                    sep,
                    method,
                    js: '–',
                    ruby_mirror: '–',
                    status_key: 'not_portable',
                    status: '🚫 not portable',
                    note: 'Ruby operator',
                });
            } else if (class_info.name === 'String' && method.endsWith('!')) {
                counts.not_portable += 1;
                rows.push({
                    ruby: ruby_label,
                    sep,
                    method,
                    js: '–',
                    ruby_mirror: '–',
                    status_key: 'not_portable',
                    status: '🚫 not portable',
                    note: 'JS strings are immutable',
                });
            } else {
                counts.open += 1;
                const planned_lookup = lookupOverride(planned_names, sep, method, is_dual);
                const suggested = suggestJsName(
                    class_info.name,
                    method,
                    planned_lookup.found ? { [method]: planned_lookup.value } : null
                );
                let js_open = `\`${suggested}\``;
                if (is_math) {
                    js_open = `\`RubyNice.Math.${suggested}\``;
                } else if (is_regexp_singleton) {
                    js_open = `\`RubyNice.Regexp.${suggested}\``;
                }
                rows.push({
                    ruby: ruby_label,
                    sep,
                    method,
                    js: js_open,
                    ruby_mirror: '–',
                    status_key: 'open',
                    status: '❌ open',
                    note: '',
                });
            }
        }
    }

    rows.sort((a, b) => {
        const order_diff = STATUS_ORDER[a.status_key] - STATUS_ORDER[b.status_key];
        if (order_diff !== 0) {
            return order_diff;
        }
        if (a.sep !== b.sep) {
            return a.sep === '.' ? -1 : 1;
        }
        return a.method.localeCompare(b.method);
    });

    const total_ported = counts.ported + counts.ported_differs;
    const portable_total = total_ported + counts.open;
    const pct = portable_total === 0 ? 100 : Math.round((total_ported / portable_total) * 1000) / 10;

    const lines = [
        `# ${class_info.name} Coverage Matrix`,
        '',
        `Generated from Ruby 4.0 method list. **Ported:** ${total_ported} (${counts.ported} exact, ${counts.ported_differs} differs) | **Open:** ${counts.open} | **Native:** ${counts.native} | **Not portable:** ${counts.not_portable} | **Portable coverage:** ${pct}%`,
        '',
        '| Ruby | JS | Ruby mirror | Status | Note |',
        '| --- | --- | --- | --- | --- |',
        ...rows.map((row) => `| ${escapeCell(row.ruby)} | ${escapeCell(row.js)} | ${escapeCell(row.ruby_mirror)} | ${row.status} | ${escapeCell(row.note)} |`),
        '',
    ];

    fs.writeFileSync(path.join(COVERAGE_DIR, class_info.file), lines.join('\n'), 'utf8');
    return { class_info, counts, total_ported, portable_total, pct };
}

function main() {
    if (process.argv.includes('--refresh')) {
        refreshRubyMethods();
    }

    const ruby_data = JSON.parse(fs.readFileSync(METHODS_JSON, 'utf8'));
    const overrides = JSON.parse(fs.readFileSync(OVERRIDES_JSON, 'utf8'));
    const ported = scanPortedMethods();

    const summaries = CLASSES.map((class_info) => {
        const methods_data = ruby_data.classes[class_info.name] || [];
        return buildClassMatrix(class_info, methods_data, ported, overrides);
    });

    const totals = summaries.reduce(
        (acc, item) => {
            acc.total += item.counts.total;
            acc.ported += item.total_ported;
            acc.open += item.counts.open;
            acc.native += item.counts.native;
            acc.not_portable += item.counts.not_portable;
            acc.portable_total += item.portable_total;
            return acc;
        },
        { total: 0, ported: 0, open: 0, native: 0, not_portable: 0, portable_total: 0 }
    );
    const total_pct = totals.portable_total === 0 ? 100 : Math.round((totals.ported / totals.portable_total) * 1000) / 10;

    const readme_lines = [
        '# Ruby 4.0 Coverage Matrix',
        '',
        `Generated from Ruby **${ruby_data.ruby_version}** (\`doc/coverage/ruby-4.0-methods.json\`), JSDoc \`@see\` tags in \`src/ruby-nice/\`, and hand-maintained decisions in \`doc/coverage/overrides.json\`.`,
        '',
        'Regenerate with:',
        '',
        '```bash',
        'yarn coverage:matrix                      # rebuild tables from committed Ruby method list',
        'node scripts/coverage-matrix.js --refresh # refresh Ruby 4.0 method list via Docker first',
        '```',
        '',
        '> **Note:** *Portable coverage %* = `Ported / (Ported + Open)`. `Native` and `Not portable` methods are excluded from the denominator.',
        '',
        '| Class | Ruby methods | Ported | Open | Native | Not portable | Portable coverage % |',
        '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
        ...summaries.map((item) => {
            return `| [${item.class_info.name}](${item.class_info.file}) | ${item.counts.total} | ${item.total_ported} | ${item.counts.open} | ${item.counts.native} | ${item.counts.not_portable} | ${item.pct}% |`;
        }),
        `| **Total** | **${totals.total}** | **${totals.ported}** | **${totals.open}** | **${totals.native}** | **${totals.not_portable}** | **${total_pct}%** |`,
        '',
    ];

    fs.writeFileSync(path.join(COVERAGE_DIR, 'README.md'), readme_lines.join('\n'), 'utf8');
    console.log(`Generated coverage matrix for ${summaries.length} classes in doc/coverage/`);
}

main();
