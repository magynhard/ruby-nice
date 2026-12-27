/**
 * documentation generation script
 */
const fs = require("fs");
const {execSync} = require("child_process");

require("lucky-case/string");
const Glob = require("glob");

const Os = require("os");

require('./../src/ruby-nice/array');

if(Os.type().toLowerCase().includes("windows") || Os.release().toLowerCase().includes("microsoft") || Os.release().toLowerCase().includes("wsl")) {
    const message = `This doc generator can not be run on windows or windows subsystem for linux (wsl), but on linux. Skipping ...`;
    throw new Error(message);
}

const files_to_doc = Glob.sync('./src/ruby-nice/**/*.js').filter(file => !file.endsWith('ruby-nice.js') && !file.endsWith('ruby-nice.browser.js'));

function generateDoc() {
    const generated_files = [];
    for(let source_file of files_to_doc) {
        let doc_file = './doc/' + source_file.split('/').getLast().replace(/\.js$/gm,'.jsdoc.md');
        if(doc_file.endsWith('ruby-nice-class.jsdoc.md')) {
            doc_file = doc_file.replace("ruby-nice-class.jsdoc.md","ruby-nice.jsdoc.md");
        }
        execSync(`node ./node_modules/jsdoc-to-markdown/bin/cli.js --files ${source_file} > ${doc_file}`);
        beautifyDoc(doc_file);
        generated_files.push(doc_file);
    }
    for (const doc_file of generated_files) {
        const content = fs.readFileSync(doc_file, 'utf-8');
        if (/^## value\b/m.test(content)) {
            throw new Error(`Invalid JSDoc output in ${doc_file}: found stray "## value" heading`);
        }
    }
}

function beautifyDoc(file) {
    const kind_line_regex = /^[\n\r]\*\*Kind[^\n\r]*[\n\r]/gms;
    const arrow_right_char_regex = /⇒/g;
    const class_name = file.split('/').getLast().split('.').getFirst().toPascalCase();
    let anchor_name = class_name;
    if (file.endsWith("math.jsdoc.md")) {
        anchor_name = "RubyNice.Math";
    } else if (file.endsWith("range.jsdoc.md")) {
        anchor_name = "RubyNice.Range";
    } else if (file.endsWith("regexp.jsdoc.md")) {
        anchor_name = "RegExp";
    } else if (file.endsWith("csv.jsdoc.md")) {
        anchor_name = "CSV";
    } else if (file.endsWith("digest.jsdoc.md")) {
        anchor_name = "DigestBase";
    } else if (file.endsWith("cgi.jsdoc.md")) {
        anchor_name = "CGI";
    } else if (file.endsWith("uri.jsdoc.md")) {
        anchor_name = "URI";
    } else if (file.endsWith("ipaddr.jsdoc.md")) {
        anchor_name = "IPAddr";
    } else if (file.endsWith("stringio.jsdoc.md")) {
        anchor_name = "StringIO";
    } else if (file.endsWith("benchmark.jsdoc.md")) {
        anchor_name = "Benchmark";
    } else if (file.endsWith("logger.jsdoc.md")) {
        anchor_name = "Logger";
    } else if (file.endsWith("string-scanner.jsdoc.md")) {
        anchor_name = "StringScanner";
    } else if (file.endsWith("zlib.jsdoc.md")) {
        anchor_name = "Zlib";
    }
    const escaped_anchor_name = anchor_name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const function_description_regex = new RegExp(`## Classes.*<a name="${escaped_anchor_name}"><\\/a>`, 'gms');
    let data = fs.readFileSync(file, 'utf-8').toString();
    data = data.replace(kind_line_regex,'');
    data = data.replace(/^\*\*Example\*\*\s*$/gm,"\n**Example**");
    data = data.replace(/^\*\*Returns\*\*/gm,"\n**Returns**");
    data = data.replace(arrow_right_char_regex,'&rarr;');
    if(file.endsWith("ruby-nice.jsdoc.md")) {
        data = data.replace(/RubyNiceClass/g,'RubyNice');
    }
    if(file.endsWith("math.jsdoc.md")) {
        data = data.replace(/RubyNiceMath/g,'RubyNice.Math');
    }
    if(file.endsWith("regexp.jsdoc.md")) {
        data = data.replace(/RubyNiceRegexp/g,'RubyNice.Regexp');
    }
    if(file.endsWith("range.jsdoc.md")) {
        data = data.replace(/RubyNiceRange/g,'RubyNice.Range');
    }
    data = data.replace(function_description_regex, `<a name="${anchor_name}"></a>`);
    const member_names = new Set(['value']);
    const member_anchor_regex = new RegExp(`<a name="${escaped_anchor_name}\\+([^"]+)"><\\/a>`, 'g');
    let match;
    while ((match = member_anchor_regex.exec(data)) !== null) {
        member_names.add(match[1]);
    }
    data = data.replace(/<a name="([^"]+)"><\/a>[\s\S]*?(?=<a name="|$)/g, (section, section_anchor) => {
        return member_names.has(section_anchor) ? '' : section;
    });
    fs.writeFileSync(file, data, 'utf-8');
}

console.log("Generate documentation ...");
generateDoc();

