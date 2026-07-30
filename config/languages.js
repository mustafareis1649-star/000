export const SUPPORTED_LANGS = ['en', 'tr', 'es', 'de', 'fr', 'pt', 'ar', 'ru', 'hi'];

export const RTL_LANGS = ['ar'];

export const LANG_NAMES = {
  en: 'English',
  tr: 'Türkçe',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  pt: 'Português',
  ar: 'العربية',
  ru: 'Русский',
  hi: 'हिन्दी',
};

export function detectLang() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('lang');
  if (fromUrl && SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
  const nav = (navigator.language || 'en').slice(0, 2);
  return SUPPORTED_LANGS.includes(nav) ? nav : 'en';
}
