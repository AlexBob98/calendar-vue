import { describe, it, expect, beforeEach } from '@jest/globals';
import { setActivePinia, createPinia } from 'pinia';
import { useUiStore } from '@/stores/ui';

describe('UI Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('начинается с русского языка', () => {
    const store = useUiStore();
    expect(store.locale).toBe('ru-RU');
  });

  it('можно переключить на английский', () => {
    const store = useUiStore();
    store.setLocale('en');
    expect(store.locale).toBe('en-US');
  });

  it('можно переключить на русский', () => {
    const store = useUiStore();
    store.setLocale('en');
    store.setLocale('ru');
    expect(store.locale).toBe('ru-RU');
  });
});