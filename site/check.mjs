import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path/posix';
import { parseHTML } from 'linkedom';
import MarkdownIt from 'markdown-it';

const output = '_site';
const base = new URL('https://voidaliot.github.io/sysml-v2-docs/');
const markdown = new MarkdownIt({ html: true });
const read = path => readFileSync(path, 'utf8');
const normalize = value => value.replace(/\s+/g, ' ').trim();

function listFiles(directory, prefix = '') {
  return readdirSync(join(directory, prefix), { withFileTypes: true }).flatMap(entry => {
    const path = join(prefix, entry.name);
    return entry.isDirectory() ? listFiles(directory, path) : [path];
  });
}

const files = new Set(listFiles(output));
const pages = new Map();
for (const file of files) {
  if (file.endsWith('.html')) {
    const { document } = parseHTML(read(join(output, file)));
    assert.ok(document.title && document.querySelector('main'), `${file}: missing title or main`);
    pages.set(file, document);
  }
}

function localReference(from, ref) {
  const url = new URL(ref, new URL(from, base));
  if (url.origin !== base.origin) return;
  if (!url.pathname.startsWith(base.pathname)) {
    // Absolute links to other projects on the same host are external resources.
    assert.match(ref, /^https?:\/\//, `${from}: link leaves the Pages project: ${ref}`);
    return;
  }
  let path = decodeURIComponent(url.pathname.slice(base.pathname.length));
  if (!path || path.endsWith('/')) path += 'index.html';
  assert.ok(files.has(path), `${from}: missing target for ${ref}`);
  const id = decodeURIComponent(url.hash.slice(1));
  if (id && pages.has(path)) {
    assert.ok(pages.get(path).getElementById(id), `${from}: missing fragment for ${ref}`);
  }
  return path;
}

const outgoing = new Map();
for (const [file, document] of pages) {
  const links = new Set();
  outgoing.set(file, links);
  const ids = new Set();
  for (const el of document.querySelectorAll('[id]')) {
    assert.ok(!ids.has(el.id), `${file}: duplicate id ${el.id}`);
    ids.add(el.id);
  }
  for (const el of document.querySelectorAll('[href], [src]')) {
    for (const attr of ['href', 'src']) {
      if (!el.hasAttribute(attr)) continue;
      const path = localReference(file, el.getAttribute(attr));
      if (el.localName === 'a' && pages.has(path)) links.add(path);
    }
  }
}
for (const file of files) {
  if (!file.endsWith('.css')) continue;
  const css = read(join(output, file));
  for (const [, , ref] of css.matchAll(/url\(\s*(["']?)([^"')]+)\1\s*\)/g)) {
    if (!ref.startsWith('#')) localReference(file, ref.trim());
  }
}

const reachable = new Set(['index.html']);
for (const file of reachable) {
  for (const next of outgoing.get(file) ?? []) reachable.add(next);
}
assert.deepEqual([...pages.keys()].filter(file => !reachable.has(file)), [], 'Unreachable HTML pages');

const sources = [
  ...readdirSync('.').filter(file => file.endsWith('.md')),
  ...['learning', 'language', 'ai-agents'].flatMap(dir =>
    listFiles(dir).filter(file => file.endsWith('.md')).map(file => join(dir, file))),
];
let blocks = 0;
for (const source of sources) {
  const url = source === 'README.md' ? 'guide.html' : source.replace(/\.md$/, '.html');
  const main = pages.get(url)?.querySelector('main article');
  assert.ok(main, `${source}: missing content page ${url}`);
  const { document: expected } = parseHTML(`<html><body>${markdown.render(read(source))}</body></html>`);
  const body = normalize(main.textContent);
  for (const node of expected.querySelectorAll('p, li, h1, h2, h3, h4, th, td')) {
    // Task list checkboxes render as controls and have no visible text.
    const text = normalize(node.textContent).replace(/^\[[ xX]\]\s*/, '');
    assert.ok(body.includes(text), `${url}: missing source content: ${text.slice(0, 85)}`);
  }
  const pageURL = new URL(url, base);
  const renderedLinks = new Set([...main.querySelectorAll('a[href], img[src]')].map(el =>
    new URL(el.getAttribute('href') ?? el.getAttribute('src'), pageURL).href));
  for (const el of expected.querySelectorAll('a[href], img[src]')) {
    const ref = el.getAttribute('href') ?? el.getAttribute('src');
    const target = new URL(ref, new URL(source, base));
    if (target.origin === base.origin && target.pathname.startsWith(base.pathname)) {
      if (target.pathname === base.pathname + 'README.md') target.pathname = base.pathname + 'guide.html';
      else target.pathname = target.pathname.replace(/\.md$/, '.html');
    }
    const available = renderedLinks.has(target.href) ||
      (target.pathname.endsWith('.sysml') && renderedLinks.has(target.href.replace(/\.sysml$/, '.html')));
    assert.ok(available, `${url}: missing source reference: ${ref}`);
  }
  assert.equal(main.querySelectorAll('table').length, expected.querySelectorAll('table').length,
    `${url}: table count differs`);
  const codeBlocks = root => [...root.querySelectorAll('pre code')].map(el => el.textContent.trimEnd());
  const original = codeBlocks(expected);
  assert.deepEqual(codeBlocks(main), original, `${url}: code blocks differ`);
  blocks += original.length;
}

const examples = listFiles('examples').filter(file => /\.(sysml|svg)$/.test(file));
for (const file of examples) {
  const path = join('examples', file);
  assert.ok(readFileSync(path).equals(readFileSync(join(output, path))), `${path}: download differs`);
  if (file.endsWith('.sysml')) {
    const url = path.replace(/\.sysml$/, '.html');
    const source = pages.get(url)?.querySelector('main pre code');
    assert.equal(source?.textContent.trimEnd(), read(path).trimEnd(), `${url}: model source differs`);
  }
}
assert.ok(normalize(pages.get('license.html')?.querySelector('main')?.textContent ?? '')
  .includes(normalize(read('LICENSE'))), 'Missing license text');
const search = JSON.parse(read(join(output, 'search-index.json')));
const indexed = new Set(search.map(entry => entry.url));
for (const page of pages.keys()) {
  if (page !== 'index.html') assert.ok(indexed.has(page), `Missing search entry for ${page}`);
}
console.log(`Checked ${pages.size} reachable HTML pages, ${sources.length} Markdown documents, ${blocks} code blocks and ${examples.length} example downloads.`);
