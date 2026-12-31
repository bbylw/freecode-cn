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

const GROUPS = ['快速开始', '创建项目', '使用工作区', '分享作品', '本地开发', '账号与帮助'];

const DOCS: Doc[] = [
  { slug: 'index', title: '构建第一个项目', group: '快速开始', md: indexMd },
  { slug: 'capabilities', title: '浏览器还是桌面版', group: '快速开始', md: capabilitiesMd },
  { slug: 'browser-projects', title: '在浏览器里创建项目', group: '创建项目', md: browserProjectsMd },
  { slug: 'github-import', title: '导入 GitHub 仓库', group: '创建项目', md: githubImportMd },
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

/* ---------- 极简 Markdown 渲染 ---------- */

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

  out = out.replace(/`([^`]+)`/g, (_m, code: string) => {
    codes.push(code);
    return `\u0000${codes.length - 1}\u0000`;
  });

  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, alt: string, url: string) => {
    const cls = url.includes('/browsers/') ? 'doc-browser-icon' : 'doc-img';
    return `<img class="${cls}" src="${url}" alt="${alt}" loading="lazy" decoding="async" />`;
  });

  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, url: string) => {
    const external = /^https?:\/\//.test(url);
    const attrs = external ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${url}"${attrs}>${label}</a>`;
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  out = out.replace(/\u0000(\d+)\u0000/g, (_m, index: string) => `<code>${escapeHtml(codes[Number(index)])}</code>`);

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

function renderMarkdown(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;

  const isBlockStart = (line: string): boolean =>
    /^(#{1,4}\s|```|>|\||- |---+\s*$)/.test(line);

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith('```')) {
      i += 1;
      const buffer: string[] = [];
      while (i < lines.length && !lines[i].startsWith('```')) {
        buffer.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(`<div class="doc-code"><pre><code>${escapeHtml(buffer.join('\n'))}</code></pre></div>`);
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      out.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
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
        if (item.trim()) {
          current.push(item.trim());
        } else if (current.length) {
          paragraphs.push(current.join(''));
          current = [];
        }
      }
      if (current.length) paragraphs.push(current.join(''));
      const inner = paragraphs
        .map((p) => `<p>${renderInline(p)}</p>`)
        .join('');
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
      out.push(`<div class="doc-table"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) {
        items.push(lines[i].replace(/^- /, ''));
        i += 1;
      }
      out.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`);
      continue;
    }

    const buffer: string[] = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      buffer.push(lines[i].trim());
      i += 1;
    }
    if (buffer.length) {
      out.push(`<p>${renderInline(buffer.join(''))}</p>`);
    } else {
      out.push(`<p>${renderInline(line.trim())}</p>`);
      i += 1;
    }
  }

  return out.join('\n');
}

/* ---------- 构建页面 ---------- */

const navEl = document.querySelector<HTMLElement>('#docs-nav');
const articleEl = document.querySelector<HTMLElement>('#docs-article');
const pagerEl = document.querySelector<HTMLElement>('#docs-pager');
const searchInput = document.querySelector<HTMLInputElement>('#docs-search-input');
const searchEmpty = document.querySelector<HTMLElement>('#docs-search-empty');
const mobileCurrent = document.querySelector<HTMLElement>('#docs-mobile-current');
const menuBtn = document.querySelector<HTMLButtonElement>('#docs-menu-btn');
const backdrop = document.querySelector<HTMLButtonElement>('#docs-backdrop');
const sidebarEl = document.querySelector<HTMLElement>('#docs-sidebar');

const sections = new Map<string, HTMLElement>();
const navLinks = new Map<string, HTMLAnchorElement>();
const groupEls: HTMLElement[] = [];
const searchIndex = new Map<string, string>();

const plainText = (md: string): string =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|_\-]/g, ' ')
    .toLowerCase();

if (navEl && articleEl && pagerEl) {
  for (const group of GROUPS) {
    const groupWrap = document.createElement('div');
    groupWrap.className = 'docs-group';

    const title = document.createElement('p');
    title.className = 'docs-group-title';
    title.textContent = group;

    const list = document.createElement('ul');
    for (const doc of DOCS.filter((item) => item.group === group)) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${doc.slug}`;
      link.dataset.slug = doc.slug;
      link.textContent = doc.title;
      link.addEventListener('click', () => closeMobileNav());
      li.append(link);
      list.append(li);
      navLinks.set(doc.slug, link);
      searchIndex.set(doc.slug, `${doc.title} ${plainText(doc.md)}`);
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
    section.innerHTML = `<p class="doc-group">${doc.group}</p>${renderMarkdown(doc.md)}`;
    section.hidden = true;
    articleEl.append(section);
    sections.set(doc.slug, section);
  }
}

function slugFromHash(): string {
  const raw = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  const slug = raw.split('?')[0].split('&')[0];
  return DOCS.some((doc) => doc.slug === slug) ? slug : 'index';
}

function closeMobileNav() {
  document.body.classList.remove('docs-menu-open');
  if (backdrop) backdrop.hidden = true;
  menuBtn?.setAttribute('aria-expanded', 'false');
}

function renderPager(slug: string) {
  if (!pagerEl) return;
  const index = DOCS.findIndex((doc) => doc.slug === slug);
  const prev = DOCS[index - 1];
  const next = DOCS[index + 1];
  const parts: string[] = [];
  if (prev) {
    parts.push(
      `<a class="docs-pager-link docs-pager-prev" href="#${prev.slug}"><small>← 上一篇</small><strong>${prev.title}</strong></a>`,
    );
  }
  if (next) {
    parts.push(
      `<a class="docs-pager-link docs-pager-next" href="#${next.slug}"><small>下一篇 →</small><strong>${next.title}</strong></a>`,
    );
  }
  pagerEl.innerHTML = parts.join('');
}

function showDoc(slug: string, scroll: boolean) {
  const doc = DOCS.find((item) => item.slug === slug) ?? DOCS[0];

  sections.forEach((section, key) => {
    section.hidden = key !== doc.slug;
  });

  navLinks.forEach((link, key) => {
    const active = key === doc.slug;
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'page');
      link.scrollIntoView({ block: 'nearest' });
    } else {
      link.removeAttribute('aria-current');
    }
  });

  document.title = `${doc.title} · freecode 文档`;
  if (mobileCurrent) mobileCurrent.textContent = doc.title;
  renderPager(doc.slug);
  closeMobileNav();

  if (scroll) {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

window.addEventListener('hashchange', () => showDoc(slugFromHash(), true));

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    navLinks.forEach((link, slug) => {
      const haystack = searchIndex.get(slug) ?? '';
      const match = !query || haystack.includes(query);
      const li = link.parentElement;
      if (li) li.hidden = !match;
      if (match) visibleCount += 1;
    });

    groupEls.forEach((groupEl) => {
      const anyVisible = Array.from(groupEl.querySelectorAll('li')).some((li) => !(li as HTMLElement).hidden);
      groupEl.hidden = !anyVisible;
    });

    if (searchEmpty) searchEmpty.hidden = visibleCount > 0;
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const firstVisible = Array.from(navLinks.values()).find((link) => !link.parentElement?.hidden);
    if (firstVisible) {
      event.preventDefault();
      window.location.hash = `#${firstVisible.dataset.slug}`;
    }
  });
}

menuBtn?.addEventListener('click', () => {
  const open = document.body.classList.toggle('docs-menu-open');
  if (backdrop) backdrop.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    const active = navLinks.get(slugFromHash());
    active?.scrollIntoView({ block: 'center' });
  }
});

backdrop?.addEventListener('click', closeMobileNav);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMobileNav();
});

if (sidebarEl) {
  sidebarEl.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) closeMobileNav();
  });
}

showDoc(slugFromHash(), false);
