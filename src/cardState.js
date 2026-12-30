export const DEFAULT_STATE = {
  to: '闪闪发光的你',
  msg: '愿这棵由万千星尘汇聚的圣诞树，\n照亮你岁末的每一个夜晚。\n圣诞喜乐，2027 万事胜意，\n新的一年我们继续并肩看遍星河！',
  from: '惦记你的朋友',
  theme: 0,
  titleMode: 0
};

export const PALETTES = [
  {
    id: 'nebula',
    name: '玫瑰粉金',
    swatch: 'linear-gradient(135deg, #ff5fa2, #ffe29a, #8b6cff)',
    bgTop: '#050210',
    bgBottom: '#160830',
    primary: '#ff5fa2',
    secondary: '#9670ff',
    gold: '#ffe29a',
    accent: '#6be8ff',
    ribbonA: '#ffe099',
    ribbonB: '#ff88cb',
    ring: '#c682ff',
    starCore: '#fff6db',
    starGlow: '#ff96ce',
    cssAccent: '#ff8ac4',
    cssAccentSoft: '#ffe29a',
    cssGlow: 'rgba(255, 110, 180, 0.36)',
    fireworks: ['#ff6eb4', '#ffe29a', '#a582ff', '#6be8ff', '#ffb8dc']
  },
  {
    id: 'aurora',
    name: '极光冰蓝',
    swatch: 'linear-gradient(135deg, #5cf2ff, #4c8dff, #b47cff)',
    bgTop: '#020612',
    bgBottom: '#0a1b3d',
    primary: '#5cf2ff',
    secondary: '#4c8dff',
    gold: '#e8f8ff',
    accent: '#ba82ff',
    ribbonA: '#8cf8ff',
    ribbonB: '#c594ff',
    ring: '#68b4ff',
    starCore: '#f2fcff',
    starGlow: '#78e6ff',
    cssAccent: '#7ceeff',
    cssAccentSoft: '#d8f6ff',
    cssGlow: 'rgba(92, 242, 255, 0.34)',
    fireworks: ['#5cf2ff', '#7aa7ff', '#c58fff', '#eef9ff', '#53ffd8']
  },
  {
    id: 'emerald',
    name: '森绿暖金',
    swatch: 'linear-gradient(135deg, #19c37d, #ffd166, #ff4d6d)',
    bgTop: '#030a08',
    bgBottom: '#0a2219',
    primary: '#1ec87f',
    secondary: '#0d8a55',
    gold: '#ffd166',
    accent: '#ff5c7a',
    ribbonA: '#ffe18c',
    ribbonB: '#ff9e64',
    ring: '#d8b05c',
    starCore: '#fff7de',
    starGlow: '#ffd166',
    cssAccent: '#ffd97d',
    cssAccentSoft: '#ffe8a8',
    cssGlow: 'rgba(255, 209, 102, 0.34)',
    fireworks: ['#ffd166', '#2ee59d', '#ff5c7a', '#fff3d1', '#ff9e64']
  }
];

export const HEADLINES = [
  {
    id: 'dual',
    label: '双旦联动',
    main: 'Merry Christmas',
    sub: '& HAPPY NEW YEAR 2027'
  },
  {
    id: 'xmas',
    label: '纯粹圣诞',
    main: 'Merry Christmas',
    sub: 'STARLIGHT WISHES FOR YOU'
  },
  {
    id: 'ny',
    label: '跨年迎新',
    main: 'Happy New Year',
    sub: 'WELCOME TO A BRIGHT 2027'
  }
];

export const TEMPLATES = {
  0: [
    '愿这棵由万千星尘汇聚的圣诞树，\n照亮你岁末的每一个夜晚。\n圣诞喜乐，2027 万事胜意，\n新的一年我们继续并肩看遍星河！',
    '铃铛响起，旧岁温柔落幕。\n把冬日最浪漫的星光送给你，\n愿你圣诞有惊喜，跨年有烟火，\n2027 每一天都自由、炽热、闪闪发光！',
    '这一年辛苦啦，谢谢你一直都在。\n送你一棵永不凋落的星尘圣诞树，\n祝你平安喜乐，钱包鼓鼓，\n2027 所有心愿都能如期而至！'
  ],
  1: [
    '窗外或许没有落雪，\n但想把一整片浪漫星河送给你。\n愿你的圣诞夜温暖又松弛，\nMerry Christmas，永远平安喜乐！',
    '驯鹿穿过夜空，星尘落在树梢。\n祝你圣诞快乐，不止今天，\n愿此后岁岁年年，\n都有好心情、好天气和好运气撞满怀！',
    '点亮这棵专属星尘圣诞树，\n替我把温柔与好运装进礼物盒。\n圣诞快乐呀，愿你被世界温柔偏爱，\n眼里有星光，心里常欢喜！'
  ],
  2: [
    '星河滚烫，2027 如约而至。\n愿你在新的一年里所行皆坦途，\n所遇皆温柔，所念皆如愿，\n我们继续一起去更大的世界闪闪发光！',
    '把 2026 的烦恼都交给风雪，\n把最亮的新年烟火留给此刻的你。\n祝你 2027 暴富、暴美、超开心，\n每一天都比昨天更靠近梦想！',
    '岁末星光为你而亮，\n新年的第一份好运正在派送。\n祝你 2027 身体健康、万事胜意，\n平安顺遂，永远做自由快乐的大人！'
  ]
};

function clampInt(value, min, max, fallback) {
  const n = Number.parseInt(value, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeText(value, maxLen, fallback) {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.replace(/\r\n/g, '\n').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

export function normalizeState(raw = {}) {
  return {
    to: sanitizeText(raw.to, 24, DEFAULT_STATE.to),
    msg: sanitizeText(raw.msg, 220, DEFAULT_STATE.msg),
    from: sanitizeText(raw.from, 24, DEFAULT_STATE.from),
    theme: clampInt(raw.theme, 0, PALETTES.length - 1, DEFAULT_STATE.theme),
    titleMode: clampInt(raw.titleMode, 0, HEADLINES.length - 1, DEFAULT_STATE.titleMode)
  };
}

function bytesToBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 =
    typeof btoa === 'function'
      ? btoa(binary)
      : Buffer.from(bytes).toString('base64');
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(str) {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  if (typeof atob === 'function') {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(padded, 'base64'));
}

export function encodeCardState(state) {
  const clean = normalizeState(state);
  const compact = [clean.to, clean.msg, clean.from, clean.theme, clean.titleMode];
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

export function decodeCardState(searchString = '') {
  try {
    const params = new URLSearchParams(searchString);
    const encoded = params.get('c');
    if (encoded) {
      const bytes = base64UrlToBytes(encoded);
      const json = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed)) {
        return normalizeState({
          to: parsed[0],
          msg: parsed[1],
          from: parsed[2],
          theme: parsed[3],
          titleMode: parsed[4]
        });
      }
      if (parsed && typeof parsed === 'object') {
        return normalizeState(parsed);
      }
    }

    if (
      params.has('to') ||
      params.has('msg') ||
      params.has('from') ||
      params.has('t') ||
      params.has('h')
    ) {
      return normalizeState({
        to: params.get('to') ?? DEFAULT_STATE.to,
        msg: params.get('msg') ?? DEFAULT_STATE.msg,
        from: params.get('from') ?? DEFAULT_STATE.from,
        theme: params.get('t') ?? DEFAULT_STATE.theme,
        titleMode: params.get('h') ?? DEFAULT_STATE.titleMode
      });
    }
  } catch {
    // Gracefully fall back to defaults if query string is malformed
  }
  return { ...DEFAULT_STATE };
}

export function buildShareUrl(state, baseHref) {
  const url = new URL(baseHref);
  url.search = '';
  url.hash = '';
  url.searchParams.set('c', encodeCardState(state));
  return url.toString();
}
