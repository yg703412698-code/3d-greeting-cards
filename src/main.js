import './style.css';
import {
  PALETTES,
  HEADLINES,
  TEMPLATES,
  decodeCardState,
  normalizeState,
  buildShareUrl
} from './cardState.js';
import { MusicBoxAudio } from './audio/MusicBoxAudio.js';
import { TreeScene } from './scene/TreeScene.js';

// =========================================
// DOM References
// =========================================
const canvasContainer = document.getElementById('canvas-container');
const introOverlay = document.getElementById('intro-overlay');
const introToEl = document.getElementById('intro-to');
const hudTop = document.getElementById('hud-top');
const headlineMainEl = document.getElementById('headline-main');
const headlineSubEl = document.getElementById('headline-sub');
const btnAudio = document.getElementById('btn-audio');
const btnCreate = document.getElementById('btn-create');

const blessingWrapper = document.getElementById('blessing-wrapper');
const btnToggleCard = document.getElementById('btn-toggle-card');
const toggleCardLabel = document.getElementById('toggle-card-label');
const cardToEl = document.getElementById('card-to');
const cardMsgEl = document.getElementById('card-msg');
const cardFromEl = document.getElementById('card-from');
const cardHintEl = document.getElementById('card-hint');

const creatorModal = document.getElementById('creator-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const btnCloseModal = document.getElementById('btn-close-modal');
const creatorForm = document.getElementById('creator-form');
const themePickerEl = document.getElementById('theme-picker');
const titleModePickerEl = document.getElementById('title-mode-picker');
const inputTo = document.getElementById('input-to');
const inputFrom = document.getElementById('input-from');
const inputMsg = document.getElementById('input-msg');
const btnRandomMsg = document.getElementById('btn-random-msg');
const btnPreviewCard = document.getElementById('btn-preview-card');
const shareLinkBox = document.getElementById('share-link-box');
const shareLinkInput = document.getElementById('share-link-input');
const btnSelectLink = document.getElementById('btn-select-link');
const toastEl = document.getElementById('toast');

// =========================================
// App State & Core Engines
// =========================================
let cardState = decodeCardState(window.location.search);
let draftTheme = cardState.theme;
let draftTitleMode = cardState.titleMode;
let templateCursor = 0;

let hasStarted = false;
let isCardVisible = false;
let isCardCollapsed = false;
let hudTimerId = null;
let cardTimerId = null;
let toastTimerId = null;

const audio = new MusicBoxAudio();
const treeScene = new TreeScene(canvasContainer, cardState.theme);

// =========================================
// UI Helpers
// =========================================
function applyThemeCss(themeIndex) {
  const palette = PALETTES[themeIndex] || PALETTES[0];
  const root = document.documentElement;
  root.style.setProperty('--accent', palette.cssAccent);
  root.style.setProperty('--accent-soft', palette.cssAccentSoft);
  root.style.setProperty('--accent-glow', palette.cssGlow);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', palette.bgTop);
}

function renderCardContent(state, animateLines = true) {
  const headline = HEADLINES[state.titleMode] || HEADLINES[0];

  introToEl.textContent = state.to;
  headlineMainEl.textContent = headline.main;
  headlineSubEl.textContent = headline.sub;
  cardToEl.textContent = state.to;
  cardFromEl.textContent = state.from;

  // XSS-safe line-by-line staggered rendering using textContent only
  cardMsgEl.textContent = '';
  const lines = state.msg.split('\n');
  lines.forEach((line, idx) => {
    const p = document.createElement('p');
    p.className = 'msg-line';
    p.textContent = line || '\u00A0';
    if (animateLines) {
      p.style.animationDelay = `${idx * 240}ms`;
    } else {
      p.style.animation = 'none';
      p.style.opacity = '1';
      p.style.transform = 'none';
    }
    cardMsgEl.appendChild(p);
  });

  applyThemeCss(state.theme);
  treeScene.setTheme(state.theme);
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  if (toastTimerId) clearTimeout(toastTimerId);
  toastTimerId = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2800);
}

function setCardCollapsed(collapsed) {
  isCardCollapsed = collapsed;
  blessingWrapper.classList.toggle('is-collapsed', collapsed);
  btnToggleCard.setAttribute('aria-expanded', String(!collapsed));
  toggleCardLabel.textContent = collapsed ? '✉️ 展开专属祝福' : '收起信笺';
  treeScene.setCardExpanded(isCardVisible && !collapsed);
}

function clearCeremonyTimers() {
  if (hudTimerId) {
    clearTimeout(hudTimerId);
    hudTimerId = null;
  }
  if (cardTimerId) {
    clearTimeout(cardTimerId);
    cardTimerId = null;
  }
}

// =========================================
// Opening Ceremony & Timeline
// =========================================
function startCeremony() {
  if (hasStarted) return;
  hasStarted = true;
  clearCeremonyTimers();

  // Synchronous Web Audio unlock inside user tap gesture
  audio.unlockAndPlay();
  audio.playIgniteGlissando();

  introOverlay.classList.add('is-leaving');

  // Reveal top headline & controls as tree nears completion
  hudTimerId = setTimeout(() => {
    hudTop.classList.remove('is-hidden');
  }, 2400);

  // Trigger 3.2s spiral particle assembly; reveal bottom greeting card 2.0s after assembly finishes
  treeScene.triggerAssembly(() => {
    cardTimerId = setTimeout(() => {
      isCardVisible = true;
      renderCardContent(cardState, true);
      blessingWrapper.classList.remove('is-hidden');
      setCardCollapsed(false);
    }, 2000);
  });
}

function replayIntroWithState(nextState) {
  clearCeremonyTimers();
  cardState = normalizeState(nextState);
  hasStarted = false;
  isCardVisible = false;
  isCardCollapsed = false;

  renderCardContent(cardState, false);
  treeScene.resetToIntro();

  hudTop.classList.add('is-hidden');
  blessingWrapper.classList.add('is-hidden');
  blessingWrapper.classList.remove('is-collapsed');
  introOverlay.classList.remove('is-leaving');
}

introOverlay.addEventListener('click', startCeremony);
introOverlay.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    startCeremony();
  }
});

// =========================================
// HUD & Card Controls
// =========================================
btnAudio.addEventListener('click', () => {
  const muted = audio.toggleMute();
  btnAudio.classList.toggle('is-muted', muted);
  showToast(muted ? '已静音 🔇' : '音乐已开启 🎵');
});

btnToggleCard.addEventListener('click', () => {
  setCardCollapsed(!isCardCollapsed);
});

// =========================================
// Canvas Interactions: Tap Fireworks & Fingertip Stardust Trail
// =========================================
const canvasEl = treeScene.getDomElement();
let pointerDownX = 0;
let pointerDownY = 0;
let pointerDownTime = 0;
let isPointerDown = false;
let lastTrailTime = 0;

canvasEl.addEventListener('pointerdown', (e) => {
  isPointerDown = true;
  pointerDownX = e.clientX;
  pointerDownY = e.clientY;
  pointerDownTime = performance.now();
});

canvasEl.addEventListener('pointermove', (e) => {
  if (!hasStarted) return;
  const now = performance.now();
  // Emit stardust trail while dragging on touch or moving mouse
  if ((isPointerDown || e.pointerType === 'mouse') && now - lastTrailTime > 24) {
    lastTrailTime = now;
    treeScene.emitTrailAtClientPoint(e.clientX, e.clientY);
  }
});

canvasEl.addEventListener('pointerup', (e) => {
  if (!isPointerDown) return;
  isPointerDown = false;
  if (!hasStarted) return;

  const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
  const duration = performance.now() - pointerDownTime;
  if (dist < 8 && duration < 300) {
    treeScene.spawnFireworkAtClientPoint(e.clientX, e.clientY);
    audio.playFireworkChime();
    cardHintEl.classList.add('is-faded');
  }
});

canvasEl.addEventListener('pointercancel', () => {
  isPointerDown = false;
});

// =========================================
// Creator Modal (制作同款)
// =========================================
function buildCreatorControls() {
  themePickerEl.textContent = '';
  PALETTES.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-chip';
    btn.dataset.theme = String(idx);

    const swatch = document.createElement('span');
    swatch.className = 'theme-swatch';
    swatch.style.background = p.swatch;

    const label = document.createElement('span');
    label.textContent = p.name;

    btn.appendChild(swatch);
    btn.appendChild(label);
    btn.addEventListener('click', () => {
      draftTheme = idx;
      syncPickerStates();
      applyThemeCss(draftTheme);
      treeScene.setTheme(draftTheme);
    });
    themePickerEl.appendChild(btn);
  });

  titleModePickerEl.textContent = '';
  HEADLINES.forEach((h, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'segment-chip';
    btn.dataset.titleMode = String(idx);
    btn.textContent = h.label;
    btn.addEventListener('click', () => {
      draftTitleMode = idx;
      syncPickerStates();
      const chosen = HEADLINES[draftTitleMode];
      headlineMainEl.textContent = chosen.main;
      headlineSubEl.textContent = chosen.sub;
    });
    titleModePickerEl.appendChild(btn);
  });
}

function syncPickerStates() {
  themePickerEl.querySelectorAll('.theme-chip').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.theme) === draftTheme);
  });
  titleModePickerEl.querySelectorAll('.segment-chip').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.titleMode) === draftTitleMode);
  });
}

function openCreatorModal() {
  draftTheme = cardState.theme;
  draftTitleMode = cardState.titleMode;
  inputTo.value = cardState.to;
  inputFrom.value = cardState.from;
  inputMsg.value = cardState.msg;
  shareLinkBox.classList.add('is-hidden');
  syncPickerStates();

  creatorModal.classList.add('is-open');
  creatorModal.setAttribute('aria-hidden', 'false');
}

function closeCreatorModal(revertUnsaved = true) {
  creatorModal.classList.remove('is-open');
  creatorModal.setAttribute('aria-hidden', 'true');
  if (revertUnsaved) {
    renderCardContent(cardState, false);
  }
}

function readDraftState() {
  return normalizeState({
    to: inputTo.value,
    msg: inputMsg.value,
    from: inputFrom.value,
    theme: draftTheme,
    titleMode: draftTitleMode
  });
}

async function copyTextWithFallback(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

btnCreate.addEventListener('click', openCreatorModal);
btnCloseModal.addEventListener('click', () => closeCreatorModal(true));
modalBackdrop.addEventListener('click', () => closeCreatorModal(true));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && creatorModal.classList.contains('is-open')) {
    closeCreatorModal(true);
  }
});

btnRandomMsg.addEventListener('click', () => {
  const list = TEMPLATES[draftTitleMode] || TEMPLATES[0];
  templateCursor = (templateCursor + 1) % list.length;
  inputMsg.value = list[templateCursor];
  showToast('已切换一条灵感祝福 ✨');
});

btnPreviewCard.addEventListener('click', () => {
  const nextState = readDraftState();
  const shareUrl = buildShareUrl(nextState, window.location.href);
  window.history.replaceState(null, '', shareUrl);
  closeCreatorModal(false);
  replayIntroWithState(nextState);
  showToast('已切换为收件人视角，轻触屏幕体验开场 ✨');
});

creatorForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nextState = readDraftState();
  cardState = nextState;
  renderCardContent(cardState, false);

  const shareUrl = buildShareUrl(cardState, window.location.href);
  window.history.replaceState(null, '', shareUrl);

  shareLinkInput.value = shareUrl;
  shareLinkBox.classList.remove('is-hidden');

  const copied = await copyTextWithFallback(shareUrl);
  if (copied) {
    showToast('专属链接已复制！快去微信粘贴发给朋友吧 ✨');
  } else {
    shareLinkInput.focus();
    shareLinkInput.select();
    showToast('链接已生成，请长按上方输入框复制 ✨');
  }
});

btnSelectLink.addEventListener('click', async () => {
  const url = shareLinkInput.value;
  if (!url) return;
  const copied = await copyTextWithFallback(url);
  shareLinkInput.focus();
  shareLinkInput.select();
  showToast(copied ? '已再次复制到剪贴板 ✨' : '已选中链接，请手动复制');
});

// =========================================
// Initial Bootstrap
// =========================================
buildCreatorControls();
renderCardContent(cardState, false);
