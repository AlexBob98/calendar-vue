export const WEEKDAYS_SHORT = {
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
} as const;

export const DATE_LABELS = {
  ru: 'Выбрана дата:',
  en: 'Date selected:',
} as const;

export const DATE_SHORT = {
  ru: 'ru',
  en: 'en',
} as const;

export type SupportedLang = keyof typeof WEEKDAYS_SHORT;