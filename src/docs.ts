import indexMd from './content/docs/index.md?raw';
import capabilitiesMd from './content/docs/capabilities.md?raw';
import browserProjectsMd from './content/docs/browser-projects.md?raw';
import githubImportMd from './content/docs/github-import.md?raw';
import projectsMd from './content/docs/projects.md?raw';
import projectChatMd from './content/docs/project-chat.md?raw';
import modelsMd from './content/docs/models.md?raw';
import projectInstructionsMd from './content/docs/project-instructions.md?raw';
import previewMd from './content/docs/preview.md?raw';
import reviewChangesMd from './content/docs/review-changes.md?raw';
import filesMd from './content/docs/files.md?raw';
import workspaceTerminalMd from './content/docs/workspace-terminal.md?raw';
import downloadSourceMd from './content/docs/download-source.md?raw';
import publishMd from './content/docs/publish.md?raw';
import desktopMd from './content/docs/desktop.md?raw';
import desktopWorktreesMd from './content/docs/desktop-worktrees.md?raw';
import terminalInstallMd from './content/docs/terminal-install.md?raw';
import usageLimitsMd from './content/docs/usage-limits.md?raw';
import allowAdsMd from './content/docs/allow-ads.md?raw';

type Doc = {
  slug: string;
  title: string;
  group: string;
  md: string;
};

type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
  index: number;
};

type SearchHit = {
  doc: Doc;
  score: number;
  order: number;
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobileQuery = window.matchMedia('(max-width: 980px)');

const GROUPS = ['快速开始', '创建项目', '使用工作区', '分享作品', '本地开发', '账号与帮助'];

const DOCS: Doc[] = [
  { slug: 'index', title: '构建第一个项目', group: '快速开始', md: indexMd },
  { slug: 'capabilities', title: '浏览器还是桌面版', group: '快速开始', md: capabilitiesMd },
  { slug: 'browser-projects', title: '在浏览器里创建项目', group: '创建项目', md: browserProjectsMd },
  { slug: 'github-import', title: '导入 GitHub 代码库', group: '创建项目', md: githubImportMd },
  { slug: 'projects', title: '查找和管理项目', group: '创建项目', md: projectsMd },
  { slug: 'project-chat', title: '在项目对话里协作', group: '使用工作区', md: projectChatMd },
  { slug: 'models', title: '选择模型', group: '使用工作区', md: modelsMd },
  { slug: 'project-instructions', title: '项目指令与技能', group: '使用工作区', md: projectInstructionsMd },
  { slug: 'preview', title: '预览你的应用', group: '使用工作区', md: previewMd },
  { slug: 'review-changes', title: '查看和恢复文件更改', group: '使用工作区', md: reviewChangesMd },
  { slug: 'files', title: '浏览和编辑项目文件', group: '使用工作区', md: filesMd },
  { slug: 'workspace-terminal', title: '在工作区运行命令', group: '使用工作区', md: workspaceTerminalMd },
  { slug: 'download-source', title: '下载项目文件', group: '分享作品', md: downloadSourceMd },
  { slug: 'publish', title: '发布和更新站点', group: '分享作品', md: publishMd },
  { slug: 'desktop', title: '安装 freecode Desktop', group: '本地开发', md: desktopMd },
  { slug: 'desktop-worktrees', title: '在桌面版里使用 Git worktree', group: '本地开发', md: desktopWorktreesMd },
  { slug: 'terminal-install', title: '终端版（已暂停）', group: '本地开发', md: terminalInstallMd },
  { slug: 'usage-limits', title: '免费使用与每日额度', group: '账号与帮助', md: usageLimitsMd },
  { slug: 'allow-ads', title: '允许 freecode 展示广告', group: '账号与帮助', md: allowAdsMd },
];

/* ---------- lightweight markdown renderer ---------- */

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInline(text: string): string {
  const codes: string[] = [];
  let out = escapeHtml(text);

  out = out.replace(/`([^`]+)`/g, (_match, code: string) => {
    codes.push(code);
    return `\uE000${codes.length - 1}\uE000`;
  });

  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_match, alt: string, url: string) => {
    const cls = url.includes('/browsers/') ? 'doc-browser-icon' : 'doc-img';
    return `<img class="${cls}" src="${url}" alt="${alt}" loading="lazy" decoding="async" />`;
  });

  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, url: string) => {
    const external = /^https?:\/\//.test(url);
    const attrs = external ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${url}"${attrs}>${label}</a>`;
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  out = out.replace(/\uE000(\d+)\uE000/g, (_match, index: string) => `<code>${escapeHtml(codes[Number(index)])}</code>`);

  return out;
}

function splitTableRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function renderMarkdown(md: string, slug: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;
  let headingIndex = 0;

  const isBlockStart = (line: string): boolean => /^(#{1,4}\s|```|>|\||- |\d+\.\s|---+\s*$)/.test(line);

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const lang = line.slice(3).trim() || 'code';
      i += 1;
      const buffer: string[] = [];
      while (i < lines.length && !lines[i].startsWith('```')) {
        buffer.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(
        `<div class="doc-code"><div class="doc-code-bar"><span>${escapeHtml(lang)}</span><button class="doc-code-copy" type="button">复制代码</button></div><pre><code>${escapeHtml(buffer.join('\n'))}</code></pre></div>`,
      );
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      if (level >= 2) headingIndex += 1;
      const id = level >= 2 ? ` id="${slug}-h-${headingIndex}"` : '';
      out.push(`<h${level}${id}>${renderInline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      out.push('<hr />');
      i += 1;
      continue;
    }

    if (line.startsWith('>')) {
      const buffer: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        buffer.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      const paragraphs: string[] = [];
      let current: string[] = [];
      for (const item of buffer) {
        if (item.trim()) current.push(item.trim());
        else if (current.length) {
          paragraphs.push(current.join(''));
          current = [];
        }
      }
      if (current.length) paragraphs.push(current.join(''));
      const inner = paragraphs.map((p) => `<p>${renderInline(p)}</p>`).join('');
      out.push(`<blockquote>${inner}</blockquote>`);
      continue;
    }

    if (line.trim().startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i]);
        i += 1;
      }
      const head = splitTableRow(rows[0]);
      const body = rows.slice(2).map(splitTableRow);
      const thead = `<thead><tr>${head.map((cell) => `<th>${renderInline(cell)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${body
        .map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      out.push(
        `<div class="doc-table" role="region" aria-label="表格，可横向滚动" tabindex="0"><table>${thead}${tbody}</table></div>`,
      );
      continue;
    }

    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].replace(/^- /, ''));
        i += 1;
      }
      out.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''));
        i += 1;
      }
      out.push(`<ol>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ol>`);
      continue;
    }

    const buffer: string[] = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      buffer.push(lines[i].trim());
      i += 1;
    }
    if (buffer.length) out.push(`<p>${renderInline(buffer.join(''))}</p>`);
    else {
      out.push(`<p>${renderInline(line.trim())}</p>`);
      i += 1;
    }
  }

  return out.join('\n');
}

/* ---------- build docs ---------- */

const navEl = document.querySelector<HTMLElement>('#docs-nav');
const resultsEl = document.querySelector<HTMLElement>('#docs-results');
const articleEl = document.querySelector<HTMLElement>('#docs-article');
const pagerEl = document.querySelector<HTMLElement>('#docs-pager');
const tocNavEl = document.querySelector<HTMLElement>('#docs-toc-nav');
const tocEl = document.querySelector<HTMLElement>('#docs-toc');
const searchInput = document.querySelector<HTMLInputElement>('#docs-search-input');
const searchCount = document.querySelector<HTMLElement>('#docs-search-count');
const searchEmpty = document.querySelector<HTMLElement>('#docs-search-empty');
const mobileCurrent = document.querySelector<HTMLElement>('#docs-mobile-current');
const menuBtn = document.querySelector<HTMLButtonElement>('#docs-menu-btn');
const closeBtn = document.querySelector<HTMLButtonElement>('#docs-close');
const backdrop = document.querySelector<HTMLButtonElement>('#docs-backdrop');
const sidebarEl = document.querySelector<HTMLElement>('#docs-sidebar');
const docsMain = document.querySelector<HTMLElement>('#docs-main');
const progressBar = document.querySelector<HTMLElement>('#docs-progress-bar');
const mobileProgressBar = document.querySelector<HTMLElement>('#docs-mobile-progress-bar');

const sections = new Map<string, HTMLElement>();
const navLinks = new Map<string, HTMLAnchorElement>();
const tocMap = new Map<string, TocItem[]>();
const searchBodies = new Map<string, string>();
const groupEls: HTMLElement[] = [];
const DOC_INDEX = new Map(DOCS.map((doc, index) => [doc.slug, index + 1]));

const plainText = (md: string): string =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|_-]/g, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

function readingMinutes(md: string): number {
  const plain = plainText(md);
  const cjk = (plain.match(/[\u3400-\u9fff]/g) ?? []).length;
  const words = (plain.replace(/[\u3400-\u9fff]/g, ' ').match(/[a-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 280 + words / 180));
}

function tocText(node: HTMLElement): string {
  return (node.textContent ?? '').replace(/\s+/g, ' ').trim();
}

if (navEl && articleEl && pagerEl) {
  for (const group of GROUPS) {
    const groupWrap = document.createElement('div');
    groupWrap.className = 'docs-group';

    const title = document.createElement('p');
    title.className = 'docs-group-title';
    const groupDocs = DOCS.filter((item) => item.group === group);
    const titleLabel = document.createElement('span');
    titleLabel.textContent = group;
    const titleCount = document.createElement('span');
    titleCount.textContent = String(groupDocs.length).padStart(2, '0');
    title.append(titleLabel, titleCount);

    const list = document.createElement('ul');
    for (const doc of groupDocs) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${doc.slug}`;
      link.dataset.slug = doc.slug;
      const num = document.createElement('span');
      num.className = 'doc-index';
      num.textContent = String(DOC_INDEX.get(doc.slug) ?? '').padStart(2, '0');
      const label = document.createElement('span');
      label.className = 'doc-label';
      label.textContent = doc.title;
      link.append(num, label);
      li.append(link);
      list.append(li);
      navLinks.set(doc.slug, link);
      searchBodies.set(doc.slug, plainText(doc.md));
    }

    groupWrap.append(title, list);
    navEl.append(groupWrap);
    groupEls.push(groupWrap);
  }

  for (const doc of DOCS) {
    const section = document.createElement('section');
    section.className = 'doc-section';
    section.id = `doc-${doc.slug}`;
    section.dataset.slug = doc.slug;
    section.innerHTML = `<div class="doc-meta"><span class="doc-group">${doc.group}</span><span>${String(
      DOC_INDEX.get(doc.slug) ?? '',
    ).padStart(2, '0')} / ${DOCS.length} · 约 ${readingMinutes(doc.md)} 分钟</span></div>${renderMarkdown(
      doc.md,
      doc.slug,
    )}`;
    section.hidden = true;
    articleEl.append(section);
    sections.set(doc.slug, section);

    const toc: TocItem[] = [];
    let h2Index = 0;
    section.querySelectorAll<HTMLElement>('h2, h3').forEach((heading) => {
      if (!heading.id) return;
      const level = heading.tagName === 'H2' ? 2 : 3;
      if (level === 2) h2Index += 1;
      toc.push({ id: heading.id, text: tocText(heading), level, index: level === 2 ? h2Index : 0 });
    });
    tocMap.set(doc.slug, toc);
  }
}

/* ---------- routing, pager, toc ---------- */

let activeTocButtons: HTMLButtonElement[] = [];
let activeHeadings: HTMLElement[] = [];
let tocButtonsAll: HTMLButtonElement[] = [];

function slugFromHash(): string {
  const raw = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  const slug = raw.split('?')[0].split('&')[0];
  return DOCS.some((doc) => doc.slug === slug) ? slug : 'index';
}

function renderPager(slug: string): void {
  if (!pagerEl) return;
  const index = DOCS.findIndex((doc) => doc.slug === slug);
  const prev = DOCS[index - 1];
  const next = DOCS[index + 1];
  const parts: string[] = [];
  if (prev) {
    parts.push(
      `<a class="docs-pager-link docs-pager-prev" href="#${prev.slug}"><small>上一章 · ${String(index).padStart(
        2,
        '0',
      )}</small><strong>${prev.title}</strong></a>`,
    );
  }
  if (next) {
    parts.push(
      `<a class="docs-pager-link docs-pager-next" href="#${next.slug}"><small>下一章 · ${String(index + 2).padStart(
        2,
        '0',
      )}</small><strong>${next.title}</strong></a>`,
    );
  }
  pagerEl.innerHTML = parts.join('');
}

function renderToc(slug: string): void {
  if (!tocNavEl) return;
  tocNavEl.replaceChildren();
  const items = tocMap.get(slug) ?? [];
  activeTocButtons = [];
  activeHeadings = [];

  items.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.target = item.id;
    button.dataset.level = String(item.level);

    if (item.level === 2) {
      const num = document.createElement('span');
      num.className = 'toc-num';
      num.textContent = String(item.index).padStart(2, '0');
      button.append(num);
    }
    const label = document.createElement('span');
    label.textContent = item.text;
    button.append(label);

    button.addEventListener('click', () => {
      const heading = document.getElementById(item.id);
      if (!heading) return;
      heading.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    });

    tocNavEl.append(button);
    activeTocButtons.push(button);
    const heading = document.getElementById(item.id);
    if (heading) activeHeadings.push(heading);
  });

  tocButtonsAll = activeTocButtons;
  if (tocEl) tocEl.hidden = items.length === 0;
}

function updateScrollUI(): void {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
  if (mobileProgressBar) mobileProgressBar.style.transform = `scaleX(${ratio})`;

  if (!activeHeadings.length) return;
  let activeId = activeHeadings[0].id;
  for (const heading of activeHeadings) {
    if (heading.getBoundingClientRect().top <= 150) activeId = heading.id;
  }
  tocButtonsAll.forEach((button) => {
    const on = button.dataset.target === activeId;
    button.classList.toggle('is-active', on);
    if (on) button.setAttribute('aria-current', 'location');
    else button.removeAttribute('aria-current');
  });
}

/* ---------- mobile drawer ---------- */
let docsMenuOpen = false;

function syncSidebarInert(): void {
  if (!sidebarEl) return;
  const hidden = mobileQuery.matches && !docsMenuOpen;
  if (hidden) {
    sidebarEl.setAttribute('inert', '');
    sidebarEl.setAttribute('aria-hidden', 'true');
  } else {
    sidebarEl.removeAttribute('inert');
    sidebarEl.removeAttribute('aria-hidden');
  }
}

function setDocsMenu(open: boolean, returnFocus = true, focusSearch = false): void {
  if (!menuBtn || !backdrop) return;
  docsMenuOpen = open;
  document.body.classList.toggle('docs-menu-open', open);
  backdrop.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  syncSidebarInert();

  [docsMain, tocEl, document.querySelector<HTMLElement>('.site-header')].forEach((el) => {
    if (!el) return;
    if (open) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  });

  if (open) {
    window.setTimeout(() => {
      const active = navLinks.get(slugFromHash());
      if (active && !focusSearch) active.scrollIntoView({ block: 'center' });
      if (focusSearch && searchInput) {
        searchInput.focus();
        searchInput.select();
      } else {
        closeBtn?.focus();
      }
    }, 60);
  } else if (returnFocus) {
    menuBtn.focus();
  }
}

function focusArticleSoon(): void {
  if (!articleEl) return;
  window.setTimeout(() => articleEl.focus({ preventScroll: true }), 80);
}

menuBtn?.addEventListener('click', () => setDocsMenu(true));
closeBtn?.addEventListener('click', () => setDocsMenu(false));
backdrop?.addEventListener('click', () => setDocsMenu(false));

mobileQuery.addEventListener('change', () => {
  if (!mobileQuery.matches && docsMenuOpen) setDocsMenu(false, false);
  syncSidebarInert();
});

syncSidebarInert();

/* ---------- show a doc ---------- */
function showDoc(slug: string, scroll: boolean): void {
  const doc = DOCS.find((item) => item.slug === slug) ?? DOCS[0];

  sections.forEach((section, key) => {
    section.hidden = key !== doc.slug;
  });

  navLinks.forEach((link, key) => {
    const active = key === doc.slug;
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'page');
      if (!mobileQuery.matches || docsMenuOpen) link.scrollIntoView({ block: 'nearest' });
    } else {
      link.removeAttribute('aria-current');
    }
  });

  document.title = `${doc.title} · freecode 文档`;
  if (mobileCurrent) mobileCurrent.textContent = doc.title;
  renderPager(doc.slug);
  renderToc(doc.slug);
  if (docsMenuOpen) setDocsMenu(false, false);

  if (scroll) window.scrollTo(0, 0);
  window.requestAnimationFrame(updateScrollUI);
}

window.addEventListener('hashchange', () => {
  clearSearch(false);
  showDoc(slugFromHash(), true);
});

/* ---------- sidebar links: clear search on navigation ---------- */
navEl?.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (!target.closest('a')) return;
  if (searchInput?.value.trim()) clearSearch(false);
  if (docsMenuOpen) {
    setDocsMenu(false, false);
    focusArticleSoon();
  }
});

/* ---------- search ---------- */
let currentMatches: Doc[] = [];
let resultLinks: HTMLAnchorElement[] = [];
let resultIndex = -1;

function setResultIndex(next: number, scroll = false): void {
  if (!resultLinks.length) {
    resultIndex = -1;
    searchInput?.removeAttribute('aria-activedescendant');
    return;
  }
  resultIndex = ((next % resultLinks.length) + resultLinks.length) % resultLinks.length;
  resultLinks.forEach((link, index) => {
    link.classList.toggle('is-active', index === resultIndex);
  });
  const active = resultLinks[resultIndex];
  searchInput?.setAttribute('aria-activedescendant', active.id);
  if (scroll) active.scrollIntoView({ block: 'nearest' });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightHtml(text: string, query: string): string {
  const safe = escapeHtml(text);
  if (!query) return safe;
  try {
    return safe.replace(new RegExp(`(${escapeRegExp(escapeHtml(query))})`, 'gi'), '<mark>$1</mark>');
  } catch {
    return safe;
  }
}

function makeSnippet(body: string, query: string): string {
  const index = body.indexOf(query);
  if (index < 0) return body.slice(0, 78) + (body.length > 78 ? '…' : '');
  const start = Math.max(0, index - 26);
  const end = Math.min(body.length, index + query.length + 62);
  return `${start > 0 ? '…' : ''}${body.slice(start, end)}${end < body.length ? '…' : ''}`;
}

function runSearch(raw: string): void {
  if (!navEl || !resultsEl) return;
  const query = raw.trim().toLowerCase();
  resultsEl.replaceChildren();
  resultLinks = [];
  resultIndex = -1;
  searchInput?.removeAttribute('aria-activedescendant');

  if (!query) {
    navEl.hidden = false;
    resultsEl.hidden = true;
    if (searchCount) searchCount.textContent = '';
    if (searchEmpty) searchEmpty.hidden = true;
    groupEls.forEach((groupEl) => {
      groupEl.hidden = false;
    });
    currentMatches = [];
    return;
  }

  const hits: SearchHit[] = [];
  DOCS.forEach((doc, order) => {
    const titleHit = doc.title.toLowerCase().includes(query);
    const body = searchBodies.get(doc.slug) ?? '';
    const bodyHit = body.includes(query);
    if (titleHit || bodyHit) hits.push({ doc, score: titleHit ? 0 : 1, order });
  });
  hits.sort((a, b) => a.score - b.score || a.order - b.order);

  currentMatches = hits.map((hit) => hit.doc);
  navEl.hidden = true;
  resultsEl.hidden = hits.length === 0;
  if (searchEmpty) searchEmpty.hidden = hits.length !== 0;
  if (searchCount) searchCount.textContent = hits.length ? `${hits.length} 篇匹配` : '没有匹配的章节';

  hits.forEach(({ doc }, index) => {
    const body = searchBodies.get(doc.slug) ?? '';
    const link = document.createElement('a');
    link.className = 'docs-result';
    link.id = `docs-result-${index}`;
    link.href = `#${doc.slug}`;

    const meta = document.createElement('span');
    meta.className = 'docs-result-meta';
    meta.textContent = `${String(DOC_INDEX.get(doc.slug) ?? '').padStart(2, '0')} · ${doc.group}`;

    const title = document.createElement('strong');
    title.innerHTML = highlightHtml(doc.title, query);

    const snippet = document.createElement('p');
    snippet.innerHTML = highlightHtml(makeSnippet(body, query), query);

    link.append(meta, title, snippet);
    link.addEventListener('mouseenter', () => setResultIndex(index));
    link.addEventListener('click', () => {
      clearSearch(false);
      if (docsMenuOpen) {
        setDocsMenu(false, false);
        focusArticleSoon();
      }
    });
    resultsEl.append(link);
    resultLinks.push(link);
  });

  if (resultLinks.length) setResultIndex(0);
}

function clearSearch(focus: boolean): void {
  if (!searchInput) return;
  if (searchInput.value) {
    searchInput.value = '';
    runSearch('');
  }
  if (focus) searchInput.focus();
}

searchInput?.addEventListener('input', () => {
  if (searchInput) runSearch(searchInput.value);
});
searchInput?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown' && resultLinks.length) {
    event.preventDefault();
    setResultIndex(resultIndex + 1, true);
  } else if (event.key === 'ArrowUp' && resultLinks.length) {
    event.preventDefault();
    setResultIndex(resultIndex - 1, true);
  } else if (event.key === 'Enter') {
    const chosen = currentMatches[resultIndex] ?? currentMatches[0];
    if (chosen) {
      event.preventDefault();
      const slug = chosen.slug;
      clearSearch(false);
      window.location.hash = `#${slug}`;
      if (slugFromHash() === slug) showDoc(slug, true);
    }
  } else if (event.key === 'Escape') {
    if (searchInput.value) {
      event.preventDefault();
      event.stopPropagation();
      clearSearch(true);
    } else {
      searchInput.blur();
    }
  }
});

/* ---------- keyboard shortcuts, drawer focus trap & global escape ---------- */
function docsMenuFocusables(): HTMLElement[] {
  const items: HTMLElement[] = [];
  if (closeBtn) items.push(closeBtn);
  if (sidebarEl) {
    sidebarEl
      .querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')
      .forEach((el) => {
        if (el === closeBtn) return;
        if (el.closest('[hidden]')) return;
        if (el.getClientRects().length === 0) return;
        items.push(el);
      });
  }
  return items;
}

document.addEventListener('keydown', (event) => {
  const target = event.target;
  const typing =
    target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable);

  if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    if (mobileQuery.matches) {
      if (!docsMenuOpen) setDocsMenu(true, true, true);
      window.setTimeout(() => {
        searchInput?.focus();
        searchInput?.select();
      }, 90);
    } else {
      searchInput?.focus();
      searchInput?.select();
    }
    return;
  }

  if (event.key === 'Escape' && docsMenuOpen) {
    event.preventDefault();
    setDocsMenu(false);
    return;
  }

  if (event.key === 'Tab' && docsMenuOpen) {
    const items = docsMenuFocusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const inside = active ? items.includes(active) : false;
    if (event.shiftKey) {
      if (!inside || active === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (!inside || active === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* ---------- copy code blocks ---------- */
function legacyCopy(value: string): boolean {
  try {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function copyText(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(value).then(
      () => true,
      () => legacyCopy(value),
    );
  }
  return Promise.resolve(legacyCopy(value));
}

articleEl?.addEventListener('click', async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest<HTMLButtonElement>('.doc-code-copy');
  if (!button) return;
  const code = button.closest('.doc-code')?.querySelector('code');
  if (!code) return;
  const ok = await copyText(code.textContent ?? '');
  button.textContent = ok ? '已复制' : '复制失败';
  window.setTimeout(() => {
    button.textContent = '复制代码';
  }, 1600);
});

/* ---------- scroll progress & toc highlight ---------- */
let scrollTicking = false;

function onScroll(): void {
  scrollTicking = false;
  updateScrollUI();
}

window.addEventListener(
  'scroll',
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(onScroll);
  },
  { passive: true },
);
window.addEventListener('resize', () => window.requestAnimationFrame(updateScrollUI));

showDoc(slugFromHash(), false);
