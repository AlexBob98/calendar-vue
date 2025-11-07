import { describe, it, expect, beforeEach } from '@jest/globals';
import { setActivePinia, createPinia } from 'pinia';
import { useCalendarStore } from '@/stores/calendar';


describe('Calendar Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('инициализируется с текущей датой по умолчанию', () => {
    const store = useCalendarStore();
    expect(store.currentDate).toBeInstanceOf(Date);
    expect(store.selectedDate).toBeNull();
  });

  it('устанавливает дату на первое число месяца', () => {
    const store = useCalendarStore();
    const newDate = new Date(2024, 5, 15);

    store.setDate(newDate);

    expect(store.currentDate.getFullYear()).toBe(2024);
    expect(store.currentDate.getMonth()).toBe(5);
    expect(store.currentDate.getDate()).toBe(1);
  });

  it('можно выбрать дату', () => {
    const store = useCalendarStore();
    const date = new Date(2025, 10, 7);

    store.selectedDate = date;

    expect(store.selectedDate).toBe(date);
  });
});