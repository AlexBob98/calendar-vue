// stores/calendar.ts
import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export interface CalendarState {
  currentDate: Date;
  selectedDate: Date | null;
}

const STORAGE_KEY = 'calendar-state';

const parseDate = (str: string | null): Date | null => {
  if (str) {
    const d = new Date(str);
    return isNaN(d.getTime()) ? null : d;
  }

  return null;
};

export const useCalendarStore = defineStore('calendar', () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  let initialState = { currentDate: new Date(), selectedDate: null as Date | null };

  if (saved) {
    try {
      const { currentDate, selectedDate } = JSON.parse(saved) || {};
      initialState = {
        currentDate: parseDate(currentDate) || new Date(),
        selectedDate: parseDate(selectedDate),
      };
    } catch (e) {
      console.warn('Не удалось восстановить состояние календаря');
    }
  }

  const currentDate = ref(initialState.currentDate);
  const selectedDate = ref(initialState.selectedDate);

  watch([currentDate, selectedDate], () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentDate: currentDate.value.toISOString(),
      selectedDate: selectedDate.value?.toISOString() || null
    }));
  }, { deep: true });

  const previousMonth = () => {
    currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1);
  };

  const nextMonth = () => {
    currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1);
  };

  const setDate = (date: Date) => {
    currentDate.value = new Date(date.getFullYear(), date.getMonth(), 1);
  };

  return {
    currentDate,
    selectedDate,
    previousMonth,
    nextMonth,
    setDate,
  };
});