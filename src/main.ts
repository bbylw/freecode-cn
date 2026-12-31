const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 打字机：轮播示例需求 ---------- */
const typedEl = document.querySelector<HTMLElement>('#typed-text');
const modelChip = document.querySelector<HTMLElement>('#model-chip');

const prompts: { text: string; model: string }[] = [
  { text: '做一个行李打包清单，能勾选、刷新后还记得', model: 'DeepSeek · 默认模型' },
  { text: '帮我写个小组投票页面，大家点一下就能投', model: 'Muse Ember · 限时推广' },
  { text: '把这张活动海报做成能报名的落地页', model: 'DeepSeek · 默认模型' },
  { text: '做一个记录每天喝水次数的页面，带个小统计', model: '更多模型 · 持续更新' },
];

function startTyping() {
  if (!typedEl) return;

  if (reducedMotion) {
    typedEl.textContent = prompts[0].text;
    return;
  }

  let index = 0;
  let char = 0;
  let deleting = false;

  const tick = () => {
    const current = prompts[index];
    if (modelChip) modelChip.textContent = current.model;

    if (!deleting) {
      char += 1;
      typedEl.textContent = current.text.slice(0, char);
      if (char >= current.text.length) {
        deleting = true;
        window.setTimeout(tick, 2200);
        return;
      }
      window.setTimeout(tick, 55 + Math.random() * 55);
    } else {
      char -= 1;
      typedEl.textContent = current.text.slice(0, char);
      if (char <= 0) {
        deleting = false;
        index = (index + 1) % prompts.length;
        window.setTimeout(tick, 420);
        return;
      }
      window.setTimeout(tick, 22);
    }
  };

  window.setTimeout(tick, 500);
}

startTyping();

/* ---------- 预览里的打包清单 ---------- */
const packingForm = document.querySelector<HTMLFormElement>('#packing-form');
const packingInput = document.querySelector<HTMLInputElement>('#packing-input');
const packingList = document.querySelector<HTMLUListElement>('#packing-list');

packingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!packingInput || !packingList) return;
  const value = packingInput.value.trim();
  if (!value) return;

  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const text = document.createElement('span');
  text.textContent = value;
  label.append(checkbox, text);
  item.append(label);
  packingList.append(item);

  packingInput.value = '';
  packingInput.focus();
});

/* ---------- 模型选择演示 ---------- */
const modelOptions = document.querySelectorAll<HTMLLIElement>('#model-list li');
const allowancePct = document.querySelector<HTMLElement>('#allowance-pct');
const allowanceBar = document.querySelector<HTMLElement>('#allowance-bar');
const allowanceMeter = document.querySelector<HTMLElement>('.meter');
const allowanceNote = document.querySelector<HTMLElement>('#allowance-note');

const allowancePresets: Record<string, { pct: number; note: string }> = {
  DeepSeek: { pct: 72, note: '首次向每日模型提问后开始计时，24 小时后重置。' },
  'Muse Ember': { pct: 38, note: '限时推广额度单独计算，每日重置不会让它回满。' },
  更多模型: { pct: 100, note: '新模型上线时可能附带短期推广额度，具体以工作台显示为准。' },
};

function applyAllowance(name: string) {
  const preset = allowancePresets[name] ?? allowancePresets.DeepSeek;
  if (allowancePct) allowancePct.textContent = `${preset.pct}%`;
  if (allowanceBar) allowanceBar.style.width = `${preset.pct}%`;
  if (allowanceMeter) allowanceMeter.setAttribute('aria-valuenow', String(preset.pct));
  if (allowanceNote) allowanceNote.textContent = preset.note;
}

modelOptions.forEach((option) => {
  const select = () => {
    modelOptions.forEach((other) => other.setAttribute('aria-selected', 'false'));
    option.setAttribute('aria-selected', 'true');
    applyAllowance(option.dataset.name ?? 'DeepSeek');
  };
  option.addEventListener('click', select);
  option.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select();
    }
  });
});

/* ---------- 滚动显现 ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('.reveal');

if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
    observer.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}
