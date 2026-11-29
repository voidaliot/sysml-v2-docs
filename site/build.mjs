import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import GithubSlugger from 'github-slugger';
import { renderHome, renderPage } from './layout.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, '_site');
const md = new MarkdownIt();
const escape = md.utils.escapeHtml;
const keywords = new Set(('about abstract accept action actor after alias all allocate allocation analysis and as assert assign assume at attribute bind binding by calc case comment concern connect connection constant constraint crosses decide def default defined dependency derived do doc else end entry enum event exhibit exit expose false filter first flow for fork frame from hastype if implies import in include individual inout interface istype item join language library locale loop merge message meta metadata new nonunique not null objective occurrence of or ordered out package parallel part perform port private protected public redefines ref references render rendering rep require requirement return satisfy send snapshot specializes stakeholder standard state subject subsets succession terminate then timeslice to transition true until use variant variation verification verify via view viewpoint when while xor').split(' '));

// Tokenize before escaping so highlighted models retain the exact downloadable text.
md.options.highlight = (code, language) => {
    if (language !== 'sysml' && language !== 'kerml') return '';
    const lexemes = /\/\/\*[\s\S]*?\*\/|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*/g;
    let html = '';
    let offset = 0;
    for (const match of code.matchAll(lexemes)) {
        const word = match[0];
        let kind;
        if (word[0] === '/') kind = 'comment';
        else if (word[0] === '"' || word[0] === "'") kind = 'string';
        else if (/^\d/.test(word)) kind = 'number';
        else if (keywords.has(word)) kind = 'keyword';
        html += escape(code.slice(offset, match.index));
        html += kind ? `<span class="tok-${kind}">${escape(word)}</span>` : escape(word);
        offset = match.index + word.length;
    }
    return html + escape(code.slice(offset));
};
md.renderer.rules.table_open = () => '<div class="table-scroll"><table>\n';
md.renderer.rules.table_close = () => '</table></div>\n';

function filesUnder(directory) {
    return readdirSync(join(root, directory), { withFileTypes: true })
        .sort((a, b) => a.name.localeCompare(b.name, 'en'))
        .flatMap(entry => {
            const path = posix.join(directory, entry.name);
            return entry.isDirectory() ? filesUnder(path) : entry.isFile() ? [path] : [];
        });
}

function plain(token) {
    if (token.children) return token.children.map(plain).join('');
    if (token.type === 'html_inline') return '';
    if (token.type === 'softbreak' || token.type === 'hardbreak') return ' ';
    return token.content;
}

const sections = [
    ['learning', 'Learning path'], ['language', 'Language reference'], ['ai-agents', 'AI agents'],
];
const lessons = ['first-model.md', 'model-lab.md', 'advanced-modeling.md', 'migration-and-api.md'];
const modelInfo = {
    'examples/flashlight.sysml': ['Flashlight', 'Trace electrical connections, switch states and a luminous flux requirement.', 'diagrams/flashlight-iv.svg'],
    'examples/vehicle-skeleton.sysml': ['Electric vehicle', 'Inspect the configured assemblies and review their contributions to the vehicle mass budget.', 'diagrams/vehicle-mass-iv.svg'],
};
const labels = {
    'README.md': 'Repository guide',
    'AGENTS.md': 'Repository instructions',
    'language/GLOSSARY.md': 'Glossary',
    'learning/model-lab.md': 'Flashlight and vehicle lab',
    'learning/advanced-modeling.md': 'Configurations and individuals',
    'learning/migration-and-api.md': 'Migration and API',
};

const pages = [];
const documents = new Map();
const assets = new Set();
function addMarkdown(source, section) {
    const raw = readFileSync(join(root, source), 'utf8');
    const tokens = md.parse(raw, {});
    const titleToken = tokens[0];
    if (titleToken?.type !== 'heading_open' || titleToken.tag !== 'h1') {
        throw new Error(`${source} must begin with a page title`);
    }
    const title = plain(tokens[1]);
    const slugger = new GithubSlugger();
    const titleId = slugger.slug(title);
    const body = tokens.slice(3);
    const headings = [];
    for (const [i, token] of body.entries()) {
        if (token.type === 'heading_open') {
            const name = plain(body[i + 1]);
            const id = slugger.slug(name);
            token.attrSet('id', id);
            headings.push({ id, title: name, level: Number(token.tag.slice(1)) });
        }
    }
    const firstParagraph = body.findIndex(t => t.type === 'paragraph_open');
    const description = firstParagraph < 0 ? title : plain(body[firstParagraph + 1]);
    const url = source === 'README.md' ? 'guide.html' : source.replace(/\.md$/i, '.html');
    pages.push({ url, title, titleId, navTitle: labels[source] || title.replace(/^\d+\s+—\s+/, ''), section, source, description });
    documents.set(source, { body, headings });
}

addMarkdown('README.md', 'Start here');
for (const [directory, section] of sections) {
    const entries = filesUnder(directory).filter(path => path.endsWith('.md'));
    if (directory === 'learning') {
        const order = path => {
            const rank = lessons.indexOf(posix.basename(path));
            return rank < 0 ? lessons.length : rank;
        };
        entries.sort((a, b) => order(a) - order(b));
    }
    for (const source of entries) addMarkdown(source, section);
}
for (const source of filesUnder('examples')) {
    assets.add(source);
    if (!/\.(sysml|kerml)$/.test(source)) continue;
    const [title, description] = modelInfo[source] || [posix.basename(source), 'Complete model source.'];
    pages.push({
        url: source.replace(/\.(sysml|kerml)$/, '.html'), source, section: 'Examples',
        title, titleId: new GithubSlugger().slug(title), navTitle: title, description,
    });
}
addMarkdown('AGENTS.md', 'Project');
pages.push({ url: 'license.html', title: 'License', titleId: 'license', navTitle: 'License', section: 'Project', source: 'LICENSE', description: 'Creative Commons CC0 1.0 Universal' });
const pageBySource = new Map(pages.map(page => [page.source, page]));

// Resolve links using source locations, then rebase them into the output tree.
// Relative URLs keep nested articles usable under the GitHub Pages project path.
function publicHref(page, href) {
    if (!href || /^[?#]|^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) return href;
    const [, pathname, suffix] = href.match(/^([^?#]*)(.*)$/);
    const decoded = decodeURIComponent(pathname);
    const source = decoded.startsWith('/') ? posix.normalize(decoded.slice(1)) :
        posix.normalize(posix.join(posix.dirname(page.source), decoded));
    if (source.split('/').some(part => part.startsWith('.'))) throw new Error(`Invalid site link in ${page.source}: ${href}`);
    const target = pageBySource.get(source);
    if (!target) {
        if (!statSync(join(root, source), { throwIfNoEntry: false })?.isFile()) {
            throw new Error(`Missing local link in ${page.source}: ${href}`);
        }
        assets.add(source);
    }
    const relative = posix.relative(posix.dirname(page.url), target?.url || source);
    return relative.split('/').map(encodeURIComponent).join('/') + suffix;
}

function renderMarkdown(page) {
    const { body, headings } = documents.get(page.source);
    for (const [i, token] of body.entries()) {
        if (token.type !== 'inline') continue;
        for (const child of token.children) {
            const attr = child.type === 'link_open' ? 'href' : child.type === 'image' ? 'src' : null;
            if (attr) child.attrSet(attr, publicHref(page, child.attrGet(attr)));
        }
        // Markdown-it leaves GFM task list prefixes as text.
        const first = token.children[0];
        if (body[i - 2]?.type === 'list_item_open' && first?.type === 'text' && /^\[[ xX]\] /.test(first.content)) {
            const checked = first.content[1].toLowerCase() === 'x';
            first.content = first.content.slice(4);
            const marker = new token.constructor('html_inline', '', 0);
            marker.content = `<input type="checkbox" disabled aria-label="${checked ? 'Complete' : 'Incomplete'}"${checked ? ' checked' : ''}> `;
            token.children.unshift(marker);
        }
        // Omit a standalone Markdown source comment from the visible documentation.
        if (/^<!--[\s\S]*-->$/.test(token.content.trim()) && body[i - 1]?.type === 'paragraph_open') {
            token.children = [];
            body[i - 1].hidden = true;
            body[i + 1].hidden = true;
        }
    }
    const text = body.filter(t => t.type === 'inline' || t.type === 'fence').map(plain).join('\n');
    return { headings, text, content: md.renderer.render(body, md.options, {}) };
}

function renderSource(page) {
    const source = readFileSync(join(root, page.source), 'utf8');
    const rawLink = posix.basename(page.source);
    assets.add(page.source);
    if (page.source === 'LICENSE') {
        return {
            headings: [{ id: 'website-fonts', level: 2, title: 'Website fonts' }], text: source + ' Website fonts DM Sans and IBM Plex Mono',
            content: `<p><a href="${rawLink}" download>Download license text</a></p>
                <pre class="license-text">${escape(source)}</pre>
                <h2 id="website-fonts">Website fonts</h2>
                <p>The site uses DM Sans and IBM Plex Mono under the SIL Open Font License.
                <a href="assets/fonts/DM-Sans-OFL.txt">DM Sans license</a> · <a href="assets/fonts/IBM-Plex-Mono-OFL.txt">IBM Plex Mono license</a></p>`,
        };
    }
    const diagram = modelInfo[page.source]?.[2];
    const language = posix.extname(page.source).slice(1);
    const content = [
        `<p>${escape(page.description)}</p>`,
        `<p><a class="model-download" href="${escape(rawLink)}" download>Download ${escape(rawLink)}</a></p>`,
        diagram ? `<p><a href="${diagram}"><img src="${diagram}" alt="Aliot interconnection view of the ${escape(page.title.toLowerCase())}"></a></p>` : '',
        '<h2 id="model-source">Model source</h2>',
        `<pre><code class="language-${language}">${md.options.highlight(source, language)}</code></pre>`,
    ].join('\n');
    return { headings: [{ id: 'model-source', title: 'Model source', level: 2 }], text: source, content };
}

function write(path, data) {
    const target = join(output, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, data);
}

rmSync(output, { recursive: true, force: true });
const search = [];
for (const page of pages) {
    const { content, headings, text } = documents.has(page.source) ? renderMarkdown(page) : renderSource(page);
    write(page.url, renderPage({ page, pages, content, headings }));
    search.push({ url: page.url, title: page.title, section: page.section, text: text.replace(/\s+/g, ' ').trim() });
}
write('index.html', renderHome({ pages }));
write('search-index.json', JSON.stringify(search));
write('.nojekyll', '');
for (const source of assets) {
    mkdirSync(dirname(join(output, source)), { recursive: true });
    cpSync(join(root, source), join(output, source));
}
for (const file of ['site.css', 'site.js', 'mark.svg', 'fonts']) {
    cpSync(join(root, 'site', file), join(output, 'assets', file), { recursive: true });
}
console.log(`Built the documentation home and ${pages.length} content pages in _site/.`);
