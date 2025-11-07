import { ref, watch } from 'vue';
import { defineStore } from 'pinia';

const STORAGE_KEY = 'ui-preferences';

const savedLocale = localStorage.getItem(STORAGE_KEY);
const initialLocale = savedLocale && ['ru-RU', 'en-US'].includes(savedLocale)
  ? savedLocale
  : 'ru-RU';

export const useUiStore = defineStore('ui', () => {
  const locale = ref<string>(initialLocale);

  watch(locale, (newLocale) => {
    localStorage.setItem(STORAGE_KEY, newLocale);
  });

  const setLocale = (lang: string) => {
    locale.value = lang === 'en' ? 'en-US' : 'ru-RU';
  };

  return { locale, setLocale };
});