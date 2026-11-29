(() => {
  const root = document.documentElement.dataset.root || "./";
  const guideAnchors = new Set(["learn-sysml-v2", "work-with-aliot-sysml-v2", "learn-by-doing", "language-reference", "using-an-ai-assistant"]);
  const hash = location.hash.slice(1);
  if (root === "./" && /\/(?:index\.html)?$/.test(location.pathname) &&
      guideAnchors.has(hash) && !document.getElementById(hash)) {
    location.replace(root + "guide.html#" + hash);
    return;
  }

  const dialog = document.getElementById("search-dialog");
  const input = document.getElementById("search-input");
  const results = document.getElementById("search-results");
  if (!dialog || !input || !results) return;

  const status = document.createElement("p");
  status.className = "search-status";
  status.setAttribute("role", "status");
  results.before(status);
  let index;
  let pending;

  const normalize = text => text.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "");
  const node = (tag, name, text) => {
    const element = document.createElement(tag);
    element.className = name;
    element.textContent = text;
    return element;
  };
  function showResults() {
    results.replaceChildren();
    if (!index) return;
    const query = normalize(input.value.trim());
    if (!query) {
      status.textContent = "Search by topic, keyword or model name.";
      return;
    }
    const terms = query.split(/\s+/);
    const matches = [];
    for (const entry of index) {
      if (!terms.every(term => entry.matcher.includes(term))) continue;
      const score = (entry.heading.includes(query) ? 20 : 0) +
        terms.filter(term => entry.heading.includes(term)).length * 4 +
        (entry.body.includes(query) ? 2 : 0);
      matches.push({ entry, score });
    }
    matches.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
    const visible = matches.slice(0, 12);
    status.textContent = !visible.length ? "No matches. Try a shorter search." :
      matches.length > visible.length ? `Showing ${visible.length} of ${matches.length} results` :
        `${visible.length} result${visible.length === 1 ? "" : "s"}`;
    for (const { entry } of visible) {
      const link = document.createElement("a");
      link.href = root + entry.url;
      const phrase = entry.body.indexOf(query);
      const offset = phrase >= 0 ? phrase : Math.max(0, entry.body.indexOf(terms[0]));
      const start = Math.max(0, offset - 42);
      const excerpt = (start ? "…" : "") + entry.text.slice(start, start + 145).trim() +
        (start + 145 < entry.text.length ? "…" : "");
      link.append(node("span", "search-result-section", entry.section),
                  node("strong", "search-result-title", entry.title),
                  node("span", "search-result-snippet", excerpt));
      results.append(link);
    }
  }
  async function openSearch() {
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
    if (!index) {
      status.textContent = "Loading search…";
      try {
        pending ??= fetch(root + "search-index.json").then(response => {
          if (!response.ok) throw new Error("Search index unavailable");
          return response.json();
        });
        index = (await pending).map(entry => {
          const heading = normalize(entry.title);
          const body = normalize(entry.text);
          return { ...entry, heading, body, matcher: heading + " " + normalize(entry.section) + " " + body };
        });
      } catch {
        pending = undefined;
        status.textContent = "Search could not load. Reopen it to try again, or browse the chapter navigation.";
        return;
      }
    }
    showResults();
  }
  for (const button of document.querySelectorAll("[data-search-open]")) {
    button.addEventListener("click", openSearch);
  }
  for (const button of document.querySelectorAll("[data-search-close]")) {
    button.addEventListener("click", () => dialog.close());
  }
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  input.addEventListener("input", showResults);
  dialog.addEventListener("keydown", event => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const items = [input, ...results.querySelectorAll("a")];
    const i = items.indexOf(document.activeElement);
    if (i < 0 || items.length === 1) return;
    event.preventDefault();
    items[(i + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
  });
  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.altKey || event.isComposing) return;
    const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    const typing = event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
    if (!shortcut && (event.key !== "/" || typing || event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    openSearch();
  });
})();
