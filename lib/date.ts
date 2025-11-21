import { Language } from './store';

const months = {
  en: {
    long: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  },
  ru: {
    long: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    short: ['янв.', 'февр.', 'марта', 'апр.', 'мая', 'июня', 'июля', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.']
  }
};

export type DateVariant = 'long' | 'short';

export function formatDate(dateStr: string, language: Language, variant: DateVariant = 'long'): string {
  if (!dateStr) return '—';
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  const lang = language === 'ru' ? 'ru' : 'en';
  const monthList = months[lang][variant];
  const day = parsed.getUTCDate();
  const month = monthList[parsed.getUTCMonth()];
  const year = parsed.getUTCFullYear();

  return lang === 'en' ? `${month} ${day}, ${year}` : `${day} ${month} ${year} г.`;
}
