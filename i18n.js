/**
 * i18n.js
 * Lightweight, dependency-free localization layer (no build step, works on file://).
 *
 * - Each language lives in /locales/<code>.js and registers itself with I18n.register(code, resources).
 *   To add a language: create locales/<code>.js (copy en.js), then add its <script> tag in index.html
 *   and its path to service-worker.js. The language selector is populated automatically.
 * - Keys are dot-separated ("form.calculate"); "{{name}}" placeholders are interpolated (i18next-style).
 * - Missing keys fall back to English, then to the key itself (or params.defaultValue).
 * - Language resolution order:
 *     1. explicitly saved preference (localStorage "numerology-lang")
 *     2. browser languages (navigator.languages, in priority order): exact match → language-family match
 *     3. English
 * - Static markup is translated through attributes:
 *     data-i18n="key"                 → textContent
 *     data-i18n-html="key"            → innerHTML (trusted locale strings containing <strong> etc.)
 *     data-i18n-attr="attr:key;attr2:key2" → attributes (aria-label, title, placeholder…)
 */
(function () {
  const STORAGE_KEY = 'numerology-lang';
  const DEFAULT_LANG = 'en';
  const resources = {};
  const order = [];
  const listeners = [];
  let current = null;
  let explicit = false; // true once the user picks a language in this session

  /* ---------------- registry ---------------- */

  function register(code, data) {
    if (!resources[code]) order.push(code);
    resources[code] = data;
    // A newly registered locale may be a better match than one resolved earlier — re-resolve lazily
    if (!explicit) current = null;
  }

  function getSupportedLanguages() {
    return order.map((code) => ({ code, name: lookup(code, 'meta.name') || code }));
  }

  /* ---------------- lookup / interpolation ---------------- */

  function lookup(code, key) {
    let node = resources[code];
    const parts = key.split('.');
    for (let i = 0; i < parts.length; i++) {
      if (node == null || typeof node !== 'object') return undefined;
      node = node[parts[i]];
    }
    return node;
  }

  function interpolate(str, params) {
    if (!params) return str;
    return str.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name) =>
      (params[name] != null ? String(params[name]) : match));
  }

  /** Raw resource (string, array or object) for the active language, falling back to English */
  function raw(key) {
    const lang = getLanguage();
    let value = lookup(lang, key);
    if (value === undefined && lang !== DEFAULT_LANG) value = lookup(DEFAULT_LANG, key);
    return value;
  }

  /** Translate a key. params may include interpolation values and an optional defaultValue. */
  function t(key, params) {
    const value = raw(key);
    if (typeof value === 'string') return interpolate(value, params);
    if (params && params.defaultValue != null) return String(params.defaultValue);
    return key;
  }

  /* ---------------- language detection ---------------- */

  function isSupported(code) {
    return Object.prototype.hasOwnProperty.call(resources, code);
  }

  /**
   * Map one BCP-47 tag (e.g. "en-GB", "zh-Hant-HK", "ms_MY") to a supported language code, or null.
   * Exact match first, then Chinese script/region handling, then language-family match.
   */
  function matchLanguage(tag) {
    if (!tag || typeof tag !== 'string') return null;
    const normalized = tag.trim().replace(/_/g, '-').toLowerCase();
    if (!normalized) return null;

    const exact = order.find((code) => code.toLowerCase() === normalized);
    if (exact) return exact;

    const parts = normalized.split('-');
    const base = parts[0];

    if (base === 'zh') {
      let traditional;
      if (parts.includes('hans')) traditional = false;
      else if (parts.includes('hant')) traditional = true;
      else traditional = parts.some((p) => p === 'tw' || p === 'hk' || p === 'mo');
      const preferred = traditional ? 'zh-TW' : 'zh-CN';
      if (isSupported(preferred)) return preferred;
    }

    if (isSupported(base)) return base;
    return order.find((code) => code.split('-')[0].toLowerCase() === base) || null;
  }

  function getBrowserLanguages() {
    const nav = window.navigator || {};
    if (nav.languages && nav.languages.length) return Array.from(nav.languages);
    return [nav.language || nav.userLanguage].filter(Boolean);
  }

  /** Resolve the best supported language for a list of browser language tags (defaults to navigator's) */
  function detectBrowserLanguage(tags) {
    const list = tags || getBrowserLanguages();
    for (let i = 0; i < list.length; i++) {
      const match = matchLanguage(list[i]);
      if (match) return match;
    }
    return DEFAULT_LANG;
  }

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved && isSupported(saved) ? saved : null;
    } catch (e) {
      return null; // localStorage unavailable (private browsing) — fall back to detection
    }
  }

  function getLanguage() {
    if (!current) current = getSavedLanguage() || detectBrowserLanguage();
    return current;
  }

  /** Change the active language, persist it as an explicit preference, and re-translate the page */
  function setLanguage(code) {
    if (!isSupported(code)) return;
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {
      // localStorage unavailable — language still changes for this visit
    }
    explicit = true;
    if (code === current) return;
    current = code;
    applyTranslations();
    listeners.forEach((fn) => {
      try { fn(code); } catch (err) { console.error(err); }
    });
  }

  /** Subscribe to language changes (used to re-render dynamic report content) */
  function onChange(fn) {
    listeners.push(fn);
  }

  /* ---------------- DOM translation ---------------- */

  function applyTranslations(root) {
    const scope = root || document;
    const lang = getLanguage();

    document.documentElement.lang = lookup(lang, 'meta.htmlLang') || lang;
    document.title = t('page.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('page.description'));

    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    scope.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    scope.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const idx = pair.indexOf(':');
        if (idx < 1) return;
        const attr = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        el.setAttribute(attr, t(key));
      });
    });

    const select = document.getElementById('langSelect');
    if (select && select.value !== lang) select.value = lang;
  }

  function initSelector() {
    const select = document.getElementById('langSelect');
    if (!select) return;
    select.innerHTML = '';
    getSupportedLanguages().forEach(({ code, name }) => {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = name; // language names are always shown in their own language
      opt.lang = lookup(code, 'meta.htmlLang') || code;
      select.appendChild(opt);
    });
    select.value = getLanguage();
    select.addEventListener('change', () => setLanguage(select.value));
  }

  /* ---------------- content helpers (presentation layer only) ---------------- */

  /**
   * Return a localized copy of a NUMBER_MEANINGS record. The engine's English dictionary is never
   * modified; translated fields from locales/<code>.js "meanings" overlay it, with English fallback.
   */
  function localizeMeaning(meaning) {
    const lang = getLanguage();
    if (!meaning || lang === DEFAULT_LANG) return meaning;
    const dict = window.Numerology && window.Numerology.NUMBER_MEANINGS;
    const key = dict ? Object.keys(dict).find((k) => dict[k] === meaning) : null;
    const overlay = (key && lookup(lang, 'meanings.' + key)) || {};
    const mapList = (list, ns) => (list || []).map((item) => {
      const v = lookup(lang, ns + '.' + item);
      return typeof v === 'string' ? v : item;
    });
    return Object.assign({}, meaning, overlay, {
      luckyColors: mapList(meaning.luckyColors, 'colors'),
      luckyDays: mapList(meaning.luckyDays, 'weekdays')
    });
  }

  /** Localized copy of a KARMIC_DEBT_MEANINGS record ({theme, lessons}) */
  function localizeKarmicDebt(number, record) {
    if (!record) return record;
    const lang = getLanguage();
    if (lang === DEFAULT_LANG) return record;
    const overlay = lookup(lang, 'karmicDebt.' + number) || {};
    return Object.assign({}, record, overlay);
  }

  /* ---------------- bootstrap ---------------- */

  function boot() {
    initSelector();
    applyTranslations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    setTimeout(boot, 0); // let locale scripts that follow register first
  }

  window.I18n = {
    register, t, raw,
    getLanguage, setLanguage, onChange,
    getSupportedLanguages, matchLanguage, detectBrowserLanguage, getSavedLanguage,
    applyTranslations, localizeMeaning, localizeKarmicDebt,
    STORAGE_KEY, DEFAULT_LANG
  };
})();
