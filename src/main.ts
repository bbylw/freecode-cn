const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- helpers ---------- */
async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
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

type TablistOptions = {
  managePanels?: boolean;
};

function bindTablist(
  container: HTMLElement | null,
  onChange: (tab: HTMLButtonElement) => void,
  options: TablistOptions = {},
): void {
  if (!container) return;
  const tabs = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (!tabs.length) return;
  const managePanels = options.managePanels !== false;

  const activate = (tab: HTMLButtonElement, focus: boolean): void => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      if (managePanels) {
        const panel = document.getElementById(item.getAttribute('aria-controls') ?? '');
        if (panel) panel.hidden = !selected;
      }
    });
    if (focus) tab.focus();
    onChange(tab);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab, false));
    tab.addEventListener('keydown', (event) => {
      let next = -1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next < 0) return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  });
}

/* ---------- header, mobile menu, scrollspy ---------- */
const header = document.querySelector<HTMLElement>('.site-header');
const menuToggle = document.querySelector<HTMLButtonElement>('#menu-toggle');
const mobileMenu = document.querySelector<HTMLElement>('#mobile-menu');
const pageMain = document.querySelector<HTMLElement>('#main');
const pageFooter = document.querySelector<HTMLElement>('.footer');

let menuOpen = false;

function setMenu(open: boolean, returnFocus = true): void {
  if (!menuToggle || !mobileMenu || menuOpen === open) return;
  menuOpen = open;
  document.body.classList.toggle('menu-open', open);
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');

  [pageMain, pageFooter].forEach((el) => {
    if (!el) return;
    if (open) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  });

  if (open) {
    window.requestAnimationFrame(() => {
      mobileMenu.querySelector<HTMLAnchorElement>('a')?.focus();
    });
  } else if (returnFocus) {
    menuToggle.focus();
  }
}

menuToggle?.addEventListener('click', () => setMenu(!menuOpen));

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false, false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) setMenu(false);
});

window.addEventListener('resize', () => {
  if (menuOpen && window.innerWidth > 980) setMenu(false, false);
});

const spyLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a[data-spy]'));
const spySections = spyLinks.map((link) => link.dataset.spy ?? '').filter(Boolean);
let scrollTicking = false;

function onScrollFrame(): void {
  scrollTicking = false;
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

  let active = '';
  for (const id of spySections) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= 150 && rect.bottom > 150) {
      active = id;
      break;
    }
  }

  spyLinks.forEach((link) => {
    const on = link.dataset.spy === active;
    link.classList.toggle('is-active', on);
    if (on) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function requestScrollFrame(): void {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(onScrollFrame);
}

window.addEventListener('scroll', requestScrollFrame, { passive: true });
window.addEventListener('resize', requestScrollFrame);
onScrollFrame();

/* ---------- prompt press: one sentence becomes a working app ---------- */
type IdeaKey = 'packing' | 'vote' | 'water';

const IDEAS: Record<IdeaKey, { no: string; prompt: string; model: string; note: string; url: string }> = {
  packing: {
    no: '01',
    prompt: '做一个行李打包清单，能勾选、能新增，刷新以后还记得。',
    model: 'Muse Ember',
    note: '新对话默认 · 输入 /model 可切换',
    url: 'packing-list.freecode.page',
  },
  vote: {
    no: '02',
    prompt: '帮我写个小组投票页，大家点一下就能投，结果当场显示。',
    model: 'DeepSeek',
    note: '标准模型 · 游客可用',
    url: 'weekend-vote.freecode.page',
  },
  water: {
    no: '03',
    prompt: '做一个记录每天喝水杯数的小页面，再来点小统计。',
    model: 'Muse Ember',
    note: '新对话默认 · 输入 /model 可切换',
    url: 'water-today.freecode.page',
  },
};

const typedText = document.querySelector<HTMLElement>('#typed-text');
const sheetUrl = document.querySelector<HTMLElement>('#sheet-url');
const ideaNo = document.querySelector<HTMLElement>('#idea-no');
const ideaModel = document.querySelector<HTMLElement>('#idea-model');
const ideaModelNote = document.querySelector<HTMLElement>('#idea-model-note');
const stagePreview = document.querySelector<HTMLElement>('#stage-preview');
const ideaTabs = document.querySelector<HTMLElement>('.idea-tabs');
const pressSteps = Array.from(document.querySelectorAll<HTMLLIElement>('#press-steps li'));
const sheetBody = document.querySelector<HTMLElement>('#sheet-body');
const buildVeil = document.querySelector<HTMLElement>('#build-veil');
const buildVeilText = document.querySelector<HTMLElement>('#build-veil-text');
const demoApps = Array.from(document.querySelectorAll<HTMLElement>('.demo-app'));

let currentIdea: IdeaKey = 'packing';
let buildToken = 0;
let buildTimers: number[] = [];

function clearBuildTimers(): void {
  buildTimers.forEach((id) => window.clearTimeout(id));
  buildTimers = [];
}

function setPressStepState(state: number): void {
  pressSteps.forEach((li, index) => {
    li.classList.toggle('is-done', index < state);
    li.classList.toggle('is-active', index === state);
  });
}

function applyIdea(key: IdeaKey): void {
  const idea = IDEAS[key];
  if (typedText) typedText.textContent = idea.prompt;
  if (sheetUrl) sheetUrl.textContent = idea.url;
  if (ideaNo) ideaNo.textContent = idea.no;
  if (ideaModel) ideaModel.textContent = idea.model;
  if (ideaModelNote) ideaModelNote.textContent = idea.note;
  demoApps.forEach((app) => {
    app.hidden = app.dataset.app !== key;
  });
  setPressStepState(pressSteps.length);
  if (buildVeil) buildVeil.hidden = true;
  sheetBody?.removeAttribute('aria-busy');
}

function buildIdea(key: IdeaKey): void {
  const idea = IDEAS[key];
  const token = ++buildToken;
  clearBuildTimers();

  if (reducedMotion || !typedText || !sheetBody || !buildVeil || !buildVeilText) {
    applyIdea(key);
    return;
  }

  sheetBody.setAttribute('aria-busy', 'true');
  buildVeil.hidden = false;
  buildVeilText.textContent = '正在读懂这句话…';
  typedText.textContent = '';
  pressSteps.forEach((li) => li.classList.remove('is-done', 'is-active'));

  let char = 0;

  const typeNext = (): void => {
    if (token !== buildToken) return;
    char += 1;
    typedText.textContent = idea.prompt.slice(0, char);
    if (char < idea.prompt.length) {
      buildTimers.push(window.setTimeout(typeNext, 13 + Math.random() * 10));
      return;
    }
    buildTimers.push(
      window.setTimeout(() => {
        if (token !== buildToken) return;
        setPressStepState(0);
        buildVeilText.textContent = '正在写页面，接上数据…';
        buildTimers.push(
          window.setTimeout(() => {
            if (token !== buildToken) return;
            setPressStepState(1);
            buildVeilText.textContent = '正在运行预览…';
            buildTimers.push(
              window.setTimeout(() => {
                if (token !== buildToken) return;
                setPressStepState(2);
                buildTimers.push(
                  window.setTimeout(() => {
                    if (token !== buildToken) return;
                    applyIdea(key);
                  }, 300),
                );
              }, 280),
            );
          }, 250),
        );
      }, 80),
    );
  };

  buildTimers.push(window.setTimeout(typeNext, 70));
}

bindTablist(
  ideaTabs,
  (tab) => {
    const key = tab.dataset.idea as IdeaKey | undefined;
    if (stagePreview) stagePreview.setAttribute('aria-labelledby', tab.id);
    if (!key || key === currentIdea || !(key in IDEAS)) return;
    currentIdea = key;
    buildIdea(key);
  },
  { managePanels: false },
);

/* copy the demo address */
const copyDemoBtn = document.querySelector<HTMLButtonElement>('#copy-demo-url');
let copyDemoTimer = 0;
copyDemoBtn?.addEventListener('click', async () => {
  const url = sheetUrl?.textContent?.trim() ?? 'packing-list.freecode.page';
  const ok = await copyText(`https://${url}`);
  copyDemoBtn.textContent = ok ? '已复制' : '复制失败';
  window.clearTimeout(copyDemoTimer);
  copyDemoTimer = window.setTimeout(() => {
    copyDemoBtn.textContent = '复制地址';
  }, 1700);
});

/* ---------- packing list app ---------- */
type PackItem = { id: string; text: string; done: boolean };

const PACK_KEY = 'freecode.press.packing.v2';
const defaultPack: PackItem[] = [
  { id: 'passport', text: '护照和身份证', done: true },
  { id: 'charger', text: '充电器', done: false },
  { id: 'clothes', text: '换洗衣物', done: false },
  { id: 'earbuds', text: '耳机', done: true },
];

const packList = document.querySelector<HTMLUListElement>('#pack-list');
const packForm = document.querySelector<HTMLFormElement>('#pack-form');
const packInput = document.querySelector<HTMLInputElement>('#pack-input');
const packCount = document.querySelector<HTMLElement>('#pack-count');
const packMeter = document.querySelector<HTMLElement>('#pack-meter');
const packEmpty = document.querySelector<HTMLElement>('#pack-empty');
const packHint = document.querySelector<HTMLElement>('#pack-hint');

function loadPack(): PackItem[] {
  try {
    const raw = window.localStorage.getItem(PACK_KEY);
    if (!raw) return defaultPack.map((item) => ({ ...item }));
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultPack.map((item) => ({ ...item }));
    const clean: PackItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const item = entry as { id?: unknown; text?: unknown; done?: unknown };
      if (typeof item.id === 'string' && typeof item.text === 'string' && item.text.trim()) {
        clean.push({ id: item.id, text: item.text.slice(0, 18), done: Boolean(item.done) });
      }
    }
    return clean.slice(0, 7);
  } catch {
    return defaultPack.map((item) => ({ ...item }));
  }
}

let packItems: PackItem[] = loadPack();
let packHintTimer = 0;

function savePack(): void {
  try {
    window.localStorage.setItem(PACK_KEY, JSON.stringify(packItems));
  } catch {
    /* private mode or storage blocked: the demo still works in memory */
  }
}

function setPackHint(message: string, persist = false): void {
  if (!packHint) return;
  packHint.textContent = message;
  window.clearTimeout(packHintTimer);
  if (message && !persist) {
    packHintTimer = window.setTimeout(() => {
      if (packHint) packHint.textContent = '';
    }, 2600);
  }
}

function updatePackStats(): void {
  const total = packItems.length;
  const done = packItems.filter((item) => item.done).length;
  if (packCount) packCount.textContent = `${done} / ${total} 已装好`;
  if (packMeter) packMeter.style.width = total ? `${Math.round((done / total) * 100)}%` : '0%';
  if (packEmpty && packList) {
    packEmpty.hidden = total !== 0;
    packList.hidden = total === 0;
  }
}

function renderPack(): void {
  if (!packList) return;
  packList.replaceChildren();
  for (const item of packItems) {
    const li = document.createElement('li');
    li.className = 'pack-item';

    const label = document.createElement('label');
    label.className = 'pack-check';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = item.done;
    input.dataset.packId = item.id;

    const box = document.createElement('span');
    box.className = 'check-box';
    box.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.className = 'pack-text';
    text.textContent = item.text;

    label.append(input, box, text);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'pack-remove';
    remove.dataset.packRemove = item.id;
    remove.setAttribute('aria-label', `移除 ${item.text}`);
    remove.textContent = '×';

    li.append(label, remove);
    packList.append(li);
  }
}

packList?.addEventListener('change', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.dataset.packId) return;
  const item = packItems.find((entry) => entry.id === target.dataset.packId);
  if (!item) return;
  item.done = target.checked;
  updatePackStats();
  savePack();
});

packList?.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest<HTMLButtonElement>('[data-pack-remove]');
  if (!button) return;
  const id = button.dataset.packRemove;
  const removed = packItems.find((entry) => entry.id === id);
  packItems = packItems.filter((entry) => entry.id !== id);
  renderPack();
  updatePackStats();
  savePack();
  if (removed) setPackHint(`已把「${removed.text}」移出行李。`);
  packInput?.focus();
});

packForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!packInput) return;
  const value = packInput.value.replace(/\s+/g, ' ').trim();
  if (!value) {
    setPackHint('先写一件要带的东西。');
    packInput.focus();
    return;
  }
  if (packItems.some((item) => item.text.toLowerCase() === value.toLowerCase())) {
    setPackHint('这一件已经在清单里了。');
    packInput.select();
    return;
  }
  if (packItems.length >= 7) {
    setPackHint('演示清单最多放 7 件，先拿走一件吧。');
    return;
  }
  packItems.push({ id: `item-${Date.now()}`, text: value, done: false });
  savePack();
  renderPack();
  updatePackStats();
  packInput.value = '';
  setPackHint(`已把「${value}」放进行李。`);
  packInput.focus();
});

renderPack();
updatePackStats();

/* ---------- group vote app ---------- */
type VoteKey = 'beach' | 'hill' | 'home';
const voteLabels: Record<VoteKey, string> = { beach: '去看海', hill: '去爬山', home: '宅家看电影' };
const votes: Record<VoteKey, number> = { beach: 12, hill: 8, home: 5 };
const voteButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.vote-opt'));
const voteTotalEl = document.querySelector<HTMLElement>('#vote-total');
let myVote: VoteKey | null = null;
let voteTotal = 25;

function renderVote(): void {
  voteButtons.forEach((button) => {
    const key = button.dataset.vote as VoteKey;
    if (!(key in votes)) return;
    const count = votes[key];
    const isMine = myVote === key;
    button.classList.toggle('is-voted', isMine);
    button.setAttribute('aria-pressed', String(isMine));
    button.setAttribute('aria-label', `${voteLabels[key]}，${count} 票`);
    const countEl = button.querySelector<HTMLElement>('.vote-count b');
    const barEl = button.querySelector<HTMLElement>('.vote-bar i');
    if (countEl) countEl.textContent = String(count);
    if (barEl) barEl.style.width = `${Math.max(6, Math.round((count / voteTotal) * 100))}%`;
  });
  if (voteTotalEl) {
    voteTotalEl.textContent = `${voteTotal} 人已投票 · ${myVote ? `已投给 ${voteLabels[myVote]}` : '你还没投'}`;
  }
}

voteButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.vote as VoteKey;
    if (!(key in votes) || myVote === key) return;
    if (myVote) votes[myVote] -= 1;
    else voteTotal += 1;
    votes[key] += 1;
    myVote = key;
    renderVote();
  });
});

renderVote();

/* ---------- water tracker app ---------- */
const waterCups = Array.from(document.querySelectorAll<HTMLButtonElement>('.water-cup'));
const waterCountEl = document.querySelector<HTMLElement>('#water-count');
const waterNote = document.querySelector<HTMLElement>('#water-note');
const waterAdd = document.querySelector<HTMLButtonElement>('#water-add');
const waterReset = document.querySelector<HTMLButtonElement>('#water-reset');
let waterCount = 3;

function renderWater(): void {
  waterCups.forEach((cup, index) => {
    const n = index + 1;
    const filled = n <= waterCount;
    cup.classList.toggle('is-filled', filled);
    cup.setAttribute('aria-pressed', String(filled));
    cup.setAttribute('aria-label', `第 ${n} 杯，${filled ? '已喝' : '未喝'}`);
  });
  if (waterCountEl) waterCountEl.textContent = String(waterCount);
  if (waterNote) {
    if (waterCount >= 8) waterNote.textContent = '八杯达成，今天很棒。';
    else if (waterCount === 0) waterNote.textContent = '还没开始，先喝第一杯吧。';
    else waterNote.textContent = `今天还差 ${8 - waterCount} 杯，慢慢来。`;
  }
  if (waterAdd) {
    waterAdd.disabled = waterCount >= 8;
    waterAdd.textContent = waterCount >= 8 ? '今天喝够了' : '再喝一杯';
  }
}

waterCups.forEach((cup, index) => {
  cup.addEventListener('click', () => {
    const n = index + 1;
    waterCount = n === waterCount ? n - 1 : n;
    renderWater();
  });
});

waterAdd?.addEventListener('click', () => {
  waterCount = Math.min(8, waterCount + 1);
  renderWater();
});

waterReset?.addEventListener('click', () => {
  waterCount = 0;
  renderWater();
});

renderWater();

/* ---------- worklog replay ---------- */
const workSteps = Array.from(document.querySelectorAll<HTMLLIElement>('#worklog-steps li'));
const workStatus = document.querySelector<HTMLElement>('#worklog-status');
const workReplay = document.querySelector<HTMLButtonElement>('#worklog-replay');
const WORK_FINAL = '四步，一句需求就做完了。';
let workToken = 0;
let workTimers: number[] = [];

function setWorkState(state: number): void {
  workSteps.forEach((li, index) => {
    li.classList.toggle('is-done', index < state);
    li.classList.toggle('is-active', index === state);
    li.classList.toggle('is-pending', index > state);
  });
}

function clearWorkTimers(): void {
  workTimers.forEach((id) => window.clearTimeout(id));
  workTimers = [];
}

workReplay?.addEventListener('click', () => {
  if (reducedMotion || !workStatus) {
    setWorkState(workSteps.length);
    if (workStatus) workStatus.textContent = WORK_FINAL;
    return;
  }
  const token = ++workToken;
  clearWorkTimers();
  workReplay.disabled = true;
  setWorkState(0);
  workStatus.textContent = '正在读懂这句话和已有文件…';

  const timeline: Array<{ delay: number; run: () => void }> = [
    {
      delay: 620,
      run: () => {
        setWorkState(1);
        workStatus.textContent = '正在写页面，装上需要的依赖…';
      },
    },
    {
      delay: 1280,
      run: () => {
        setWorkState(2);
        workStatus.textContent = '正在运行，遇到报错就修好…';
      },
    },
    {
      delay: 2020,
      run: () => {
        setWorkState(3);
        workStatus.textContent = '马上就好，预览正在更新…';
      },
    },
    {
      delay: 2520,
      run: () => {
        setWorkState(workSteps.length);
        workStatus.textContent = WORK_FINAL;
        workReplay.disabled = false;
      },
    },
  ];

  timeline.forEach(({ delay, run }) => {
    workTimers.push(
      window.setTimeout(() => {
        if (token === workToken) run();
      }, delay),
    );
  });
});

/* ---------- live preview poster: change one line ---------- */
const posterEl = document.querySelector<HTMLElement>('#poster-demo');
const posterTitle = document.querySelector<HTMLElement>('#poster-title');
const posterInfo = document.querySelector<HTMLElement>('#poster-info');
const posterStatus = document.querySelector<HTMLElement>('#poster-status');
const posterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-poster]'));
const posterState = { title: false, info: false };

function renderPoster(): void {
  if (posterTitle) posterTitle.textContent = posterState.title ? '旧物交换市集' : '周末旧物交换市集';
  if (posterInfo) posterInfo.hidden = !posterState.info;
  posterButtons.forEach((button) => {
    const key = button.dataset.poster as 'title' | 'info';
    button.setAttribute('aria-pressed', String(Boolean(posterState[key])));
  });
  if (posterEl && !reducedMotion) {
    posterEl.classList.remove('is-updating');
    void posterEl.offsetWidth;
    posterEl.classList.add('is-updating');
  }
  if (posterStatus) {
    const changed = posterState.title || posterState.info;
    if (!changed) posterStatus.textContent = '预览已就绪，试着改一句';
    else if (posterState.title && posterState.info) posterStatus.textContent = '两处都改好了 · 预览已刷新';
    else if (posterState.title) posterStatus.textContent = '标题改短了 · 预览已刷新';
    else posterStatus.textContent = '补上了时间地点 · 预览已刷新';
  }
}

posterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.poster as 'title' | 'info';
    if (key !== 'title' && key !== 'info') return;
    posterState[key] = !posterState[key];
    renderPoster();
  });
});

/* ---------- publish address demo ---------- */
const pubInput = document.querySelector<HTMLInputElement>('#pub-slug');
const pubCopy = document.querySelector<HTMLButtonElement>('#pub-copy');
const pubStatus = document.querySelector<HTMLElement>('#pub-status');
const PUB_DEFAULT = '填入自己的域名并按提示添加 DNS 记录，检测通过后即可生效。';
let pubTimer = 0;

function pubSlug(): string {
  if (!pubInput) return 'your-app';
  const clean = pubInput.value
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 18);
  return clean || 'your-app';
}

function syncPubWidth(): void {
  if (!pubInput) return;
  pubInput.style.width = `${Math.max(8, pubInput.value.length + 1)}ch`;
}

function resetPubFeedback(): void {
  window.clearTimeout(pubTimer);
  if (pubCopy) pubCopy.textContent = '复制链接';
  if (pubStatus) pubStatus.textContent = PUB_DEFAULT;
}

pubInput?.addEventListener('input', () => {
  pubInput.value = pubInput.value
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+/, '');
  syncPubWidth();
  resetPubFeedback();
});

pubInput?.addEventListener('blur', () => {
  if (!pubInput) return;
  pubInput.value = pubInput.value.replace(/-+$/g, '');
  syncPubWidth();
});

pubCopy?.addEventListener('click', async () => {
  const url = `https://${pubSlug()}.freecode.page`;
  const ok = await copyText(url);
  if (pubCopy) pubCopy.textContent = ok ? '已复制' : '复制失败';
  if (pubStatus) {
    pubStatus.textContent = ok ? `已复制示例地址 ${url}，发布后就能这样分享。` : '没能写入剪贴板，请手动选中地址复制。';
  }
  window.clearTimeout(pubTimer);
  pubTimer = window.setTimeout(() => {
    if (pubCopy) pubCopy.textContent = '复制链接';
  }, 2200);
});

syncPubWidth();

/* ---------- import tabs & folder tabs ---------- */
bindTablist(document.querySelector<HTMLElement>('.import-tabs'), () => undefined);
bindTablist(document.querySelector<HTMLElement>('.folder-tabs'), () => undefined);

/* ---------- allowance ticket: model radio group ---------- */
const modelButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.ticket-models [role="radio"]'));
const allowancePct = document.querySelector<HTMLElement>('#allowance-pct');
const allowanceBar = document.querySelector<HTMLElement>('#allowance-bar');
const allowanceMeter = document.querySelector<HTMLElement>('#allowance-meter');
const allowanceNote = document.querySelector<HTMLElement>('#allowance-note');

const MODEL_PRESETS: Record<string, { pct: number; note: string }> = {
  deepseek: {
    pct: 72,
    note: '每日额度：标准模型共用这一份余额。首次向每日模型提问后开始计时，24 小时后重置。',
  },
  muse: {
    pct: 38,
    note: '推广额度：Muse Ember 是新对话的默认模型，作为限时推广模型，它有独立的计量条与重置时间。',
  },
  more: {
    pct: 100,
    note: '更多模型：其他模型需要登录后使用，阵容持续更新；覆盖范围以工作区显示为准。',
  },
};

let currentPct = 72;
let pctFrame = 0;

function setPct(value: number, animate: boolean): void {
  if (!allowancePct) return;
  window.cancelAnimationFrame(pctFrame);
  if (!animate || reducedMotion) {
    currentPct = value;
    allowancePct.textContent = String(value);
    return;
  }
  const start = currentPct;
  const t0 = performance.now();
  const frame = (now: number): void => {
    const progress = Math.min(1, (now - t0) / 460);
    const eased = 1 - Math.pow(1 - progress, 3);
    allowancePct.textContent = String(Math.round(start + (value - start) * eased));
    if (progress < 1) pctFrame = window.requestAnimationFrame(frame);
    else currentPct = value;
  };
  pctFrame = window.requestAnimationFrame(frame);
}

function selectModel(button: HTMLButtonElement, animate = true): void {
  const key = button.dataset.model ?? 'deepseek';
  const preset = MODEL_PRESETS[key] ?? MODEL_PRESETS.deepseek;
  modelButtons.forEach((item) => {
    const selected = item === button;
    item.setAttribute('aria-checked', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  setPct(preset.pct, animate);
  if (allowanceBar) allowanceBar.style.width = `${preset.pct}%`;
  if (allowanceMeter) allowanceMeter.setAttribute('aria-valuenow', String(preset.pct));
  if (allowanceNote) allowanceNote.textContent = preset.note;
}

modelButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectModel(button));
  button.addEventListener('keydown', (event) => {
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % modelButtons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + modelButtons.length) % modelButtons.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = modelButtons.length - 1;
    if (next < 0) return;
    event.preventDefault();
    modelButtons[next].focus();
    selectModel(modelButtons[next]);
  });
});

if (modelButtons.length) selectModel(modelButtons[0], false);
