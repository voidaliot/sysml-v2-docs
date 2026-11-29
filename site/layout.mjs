const repository = "https://github.com/voidaliot/sysml-v2-docs";
const sections = ["Start here", "Learning path", "Language reference", "Examples", "AI agents", "Project"];
const firstLesson = "learning/first-model.html";
const reference = "language/01-overview.html";
const agents = "ai-agents/01-modeling-guide.html";
const flashlight = "examples/flashlight.html";
const vehicle = "examples/vehicle-skeleton.html";
const edition = "language/12-sysml-2-1.html";

function escape(value = "") {
    return String(value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
}

const symbols = {
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m7 10 5 5 5-5"/>',
    book: '<path d="M3 4.5c3.4-.7 6.2-.1 9 2 2.8-2.1 5.6-2.7 9-2v14c-3.5-.7-6.3-.1-9 2-2.7-2.1-5.5-2.7-9-2zM12 6.5v14"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    terminal: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m6.5 9 3 3-3 3m5.8 0H17"/>',
    model: '<path d="M6 7v10h6m-6-5h12v5"/><rect x="3" y="2" width="6" height="5" rx="1"/><rect x="10" y="16" width="5" height="5" rx="1"/><rect x="16" y="16" width="5" height="5" rx="1"/>',
    file: '<path d="M5 3h9l5 5v13H5zM14 3v5h5M8 13h8M8 16h6"/>',
    bulb: '<path d="M8.5 15.5c-3.8-3.1-2.7-9.3 1.9-10.7 5.9-1.8 10.7 5.7 5.1 10.7l-1 1.7h-5zM9.5 20h5M11 22h2M12 1v1M2 10h1M21 10h1"/>',
    car: '<path d="m3 13 2-5h3l2-3h5l3 5 3 1v6h-3m-9 0h5m-11 0v-4h18"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/>',
    home: '<path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/>'
};

function icon(name, size = 20) {
    return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
}

function brand(root) {
    return `<a class="brand" href="${root}index.html" aria-label="SysML v2 learning guide home"><img src="${root}assets/mark.svg" alt="" width="33" height="33"><span>SysML <b>v2</b></span></a>`;
}

function directory(root, pages, current, mobile = false) {
    return `<nav class="directory" aria-label="${mobile ? "Mobile site navigation" : "Documentation navigation"}"><a class="home-nav" href="${root}index.html">${icon("home", 16)} Home</a>${sections.map(section => {
        const group = pages.filter(item => item.section === section);
        if (!group.length) return "";
        const open = group.some(item => item.url === current?.url) || (!current && section === "Learning path");
        return `<details class="nav-group"${open ? " open" : ""}><summary>${escape(section)}${icon("chevron", 15)}</summary><ul>${group.map(item => `<li><a href="${root}${escape(item.url)}"${item.url === current?.url ? ' aria-current="page"' : ""}>${escape(item.navTitle || item.title)}</a></li>`).join("")}</ul></details>`;
    }).join("")}</nav>`;
}

function header(root, pages, page) {
    const navigation = [["Learn", firstLesson, "Learning path"], ["Reference", reference, "Language reference"], ["Examples", flashlight, "Examples"], ["AI agents", agents, "AI agents"]];
    return `<header class="site-header"><div class="header-inner">${brand(root)}<nav class="top-nav" aria-label="Primary">${navigation.map(([name, url, section]) => `<a href="${root}${url}"${page?.section === section ? ' class="current-section"' : ""}>${name}</a>`).join("")}</nav><div class="header-tools"><button type="button" class="open-search" data-search-open aria-haspopup="dialog" aria-controls="search-dialog" aria-label="Search the guide">${icon("search", 17)}<span>Search the guide</span><kbd>/</kbd></button><details class="mobile-menu"><summary aria-label="Toggle navigation">${icon("menu", 22)}<span>Menu</span></summary><div class="mobile-panel">${directory(root, pages, page, true)}</div></details></div></div></header>`;
}

function searchDialog() {
    return `<dialog id="search-dialog" aria-labelledby="search-title"><div class="search-titlebar"><h2 id="search-title">Search the guide</h2><button type="button" data-search-close aria-label="Close search">${icon("close", 20)}</button></div><div class="search-field">${icon("search", 20)}<input id="search-input" type="search" autocomplete="off" placeholder="Search topics, syntax, or examples" aria-label="Search topics, syntax, or examples"></div><div id="search-results" aria-live="polite"></div></dialog>`;
}

function footer(root) {
    return `<footer class="site-footer"><div class="footer-inner">${brand(root)}<nav aria-label="Footer"><a href="${root}guide.html">Guide overview</a><a href="${root}license.html">License</a><a href="https://aliot.dev/sysml">Aliot SysML v2</a><a href="${repository}">GitHub repository</a></nav></div></footer>`;
}

function documentShell({ root, title, description, pages, page, body }) {
    return `<!doctype html>
<html lang="en" data-root="${root}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#102c40">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<link rel="icon" type="image/svg+xml" href="${root}assets/mark.svg">
<link rel="stylesheet" href="${root}assets/fonts/fonts.css"><link rel="stylesheet" href="${root}assets/site.css">
<noscript><style>[data-search-open]{display:none!important}</style></noscript>
<script defer src="${root}assets/site.js"></script>
</head><body><a class="skip" href="#main-content">Skip to content</a>${header(root, pages, page)}${body}${footer(root)}${searchDialog()}</body></html>`;
}

// A reading sketch of the three roles in Flashlight. The electrical path and
// port labels correspond to its two connect declarations in flashlight.sysml.
function flashlightSchematic() {
    return `<svg class="schematic" viewBox="0 0 500 214" role="img" aria-labelledby="schematic-title schematic-desc">
<title id="schematic-title">Flashlight power path</title><desc id="schematic-desc">A battery connects to a switch, whose output connects to a bulb.</desc>
<g fill="none" stroke="#517689" stroke-width="1" opacity=".85"><path d="M37 35v-7h7m412 0h7v7M37 146v7h7m412 0h7v-7"/><path d="M34 93h432" stroke-dasharray="3 5"/></g>
<g fill="none" stroke="#ffcf84" stroke-width="2.5" stroke-linejoin="round"><path d="M137 105h58M281 105h69"/><path d="m167 101 4 4-4 4m149-8 4 4-4 4"/></g>
<g fill="#173b4d" stroke="#a7dcd7" stroke-width="1.6" stroke-linejoin="round">
<path d="M55 83c0-10 5-17 10-17h56c7 0 13 10 13 23s-6 24-13 24H67c-7 0-12-11-12-24z"/>
<ellipse cx="121" cy="89.5" rx="11" ry="23.5"/><path d="M67 66c9 5 13 13 13 23s-4 20-11 24M72 66c9 5 13 13 13 23s-4 20-11 24M122 82l7-1c3 1 4 5 4 9s-2 6-4 6l-7 1z"/><path d="M93 77v10m-4-5h8" stroke="#ffcf84"/>
<path d="m201 92 20-12 42 2 16 12v17l-18 11-48-4-12-10z"/><path d="m201 92 14 11 46 3 18-12m-18 12v16m-46-19v15"/>
<path d="m224 88 6-14 12-7 9 5-6 15-13 7z"/><path d="m230 74 9 5 12-7m-12 7-7 15"/>
<path d="M361 89c0-15 11-27 26-27s26 12 26 27c0 9-5 15-10 21-4 4-5 7-5 11h-22c0-4-2-8-5-11-6-6-10-12-10-21z"/><path d="M376 121h22l-2 13-6 5h-7l-5-5zM377 126l20-3m-19 8 18-3"/>
<path d="m380 117-4-25 7 5 4-6 4 6 7-5-5 25" fill="none" stroke="#ffcf84"/>
<path d="M387 51v-8m-26 18-6-6m58 6 6-6m3 34h8m-87 0h8" stroke="#ffcf84"/>
</g>
<g fill="#ffcf84"><rect x="133" y="101" width="8" height="8"/><rect x="194" y="101" width="8" height="8"/><rect x="277" y="101" width="8" height="8"/><rect x="347" y="101" width="8" height="8"/></g>
<g fill="none" stroke="#69929d" stroke-width="1"><path d="M96 115v28l-10 8m148-26v19l-10 8m164-11v6l-8 7"/></g>
<g font-family="IBM Plex Mono,ui-monospace,monospace" font-size="14" fill="#deefed"><text x="53" y="177">battery</text><text x="190" y="177">powerSwitch</text><text x="361" y="177">bulb</text></g>
</svg>`;
}

function chapterLink(url, title, description, symbol, theme) {
    return `<a class="chapter-card ${theme}" href="${url}"><span class="card-icon">${icon(symbol, 25)}</span><h3>${title}</h3><p>${description}</p></a>`;
}

export function renderHome({ pages }) {
    const root = "./";
    const body = `<main id="main-content" class="home-main">
<section class="home-hero"><div class="hero-copy"><p class="overline">Systems Modeling Language</p><h1>Learn <br>SysML <span>v2.</span></h1><p class="hero-description">Build a system model, trace its requirements, and check design decisions with working examples.</p><div class="hero-actions"><a class="button button-primary" href="${firstLesson}">Start the first lesson</a><a class="text-action" href="guide.html">Guide overview</a></div></div>
<figure class="model-panel"><div class="panel-bar"><span>${icon("file", 15)} flashlight.sysml</span><a href="${flashlight}">View model</a></div><div class="diagram-stage">${flashlightSchematic()}</div><figcaption><span class="code-keyword">connect</span> battery.outputPort <span class="code-keyword">to</span><br><span class="code-indent">powerSwitch.inputPort;</span></figcaption></figure></section>
<section class="paths" aria-labelledby="paths-title"><h2 id="paths-title">Explore the guide</h2><div class="chapter-cards">
${chapterLink(firstLesson, "Hands-on lessons", "Create your first model, then work through structures, behavior, and verification.", "book", "green")}
${chapterLink(reference, "Language reference", "Look up notation, keywords, modeling concepts, and standard libraries.", "layers", "blue")}
${chapterLink(agents, "AI agent guides", "Use modeling patterns and validation rules when authoring with an assistant.", "terminal", "amber")}
</div></section>
<div class="home-lower"><section class="example-shelf" aria-labelledby="example-title"><h2 id="example-title">Example models</h2>
<a class="example-link" href="${flashlight}"><span class="example-icon">${icon("bulb", 23)}</span><span><strong>Flashlight</strong><small>Ports, states, and a brightness requirement</small></span><code>.sysml</code></a>
<a class="example-link" href="${vehicle}"><span class="example-icon">${icon("car", 23)}</span><span><strong>Electric vehicle</strong><small>Assembly masses and verification evidence</small></span><code>.sysml</code></a>
</section><aside class="edition-note"><h2>Which edition?</h2><div><span>Formal standard</span><strong>SysML 2.0</strong></div><div><span>Revision preview</span><strong>SysML 2.1 Beta 2</strong></div><a href="${edition}">Read the migration guide</a></aside></div>
</main>`;
    return documentShell({ root, title: "Learn SysML v2 · Modeling guide", description: "Hands-on SysML v2 lessons, language reference, models, and authoring guides for AI agents.", pages, body });
}

export function renderPage({ page, pages, content, headings }) {
    const root = "../".repeat(page.url.split("/").length - 1) || "./";
    const index = pages.findIndex(item => item.url === page.url);
    const edges = [[pages[index - 1], "Previous"], [pages[index + 1], "Next"]];
    const sectionPages = pages.filter(item => item.section === page.section);
    const sourceLink = `${repository}/blob/main/${page.source.split("/").map(encodeURIComponent).join("/")}`;
    const toc = headings.filter(heading => heading.level === 2 || heading.level === 3);
    const nav = toc.map(heading => `<li class="toc-depth-${heading.level}"><a href="#${escape(heading.id)}">${escape(heading.title)}</a></li>`).join("");
    const body = `<div class="reader-grid"><aside class="reader-sidebar">${directory(root, pages, page)}</aside>
<main class="reader-main" id="main-content"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${root}index.html">Home</a><span aria-hidden="true">/</span><a href="${root}${escape(sectionPages[0]?.url || "guide.html")}">${escape(page.section)}</a></nav>
<article class="prose"><h1 id="${escape(page.titleId)}">${escape(page.title)}</h1>
${toc.length ? `<details class="inline-toc"><summary>On this page${icon("chevron", 15)}</summary><ul>${nav}</ul></details>` : ""}
${content}</article><nav class="pager" aria-label="Reading order">${edges.map(([target, label]) => target ? `<a class="pager-${label.toLowerCase()}" href="${root}${escape(target.url)}"><small>${label}</small><strong>${escape(target.navTitle || target.title)}</strong></a>` : "").join("")}</nav></main>
<aside class="reader-toc">${toc.length ? `<nav aria-label="On this page"><h2>On this page</h2><ul>${nav}</ul></nav>` : ""}<a class="source-link" href="${escape(sourceLink)}">${icon("file", 15)} View source</a></aside></div>`;
    return documentShell({ root, title: `${page.navTitle || page.title} · SysML v2 guide`, description: page.description || page.title, pages, page, body });
}
