<template>
  <div class="calendar">
    <div class="lang-switcher">
      <button @click="setLocale('en')">EN</button>
      <button @click="setLocale('ru')">RU</button>
    </div>
    <div class="calendar-header">
      <button @click="calendarStore.previousMonth">‹</button>
      <h2>{{ currentMonthYear }}</h2>
      <button @click="calendarStore.nextMonth">›</button>
    </div>
    <div class="calendar-grid">
      <div class="day-name" v-for="day in dayNames" :key="day">
        {{ day }}
      </div>
      <div
        v-for="(day, index) in daysInMonth"
        :key="index"
        class="day"
        :class="{ 'empty-day': day === 0, 'selected-day': isActiveDay(day) }"
        @click="selectDay(day)"
      >
        <span v-if="day !== 0">{{ day }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { DATE_SHORT, WEEKDAYS_SHORT } from "@/constants/calendar";
import { useCalendarStore } from "@/stores/calendar";
import { useUiStore } from "@/stores/ui";

const calendarStore = useCalendarStore();
const uiStore = useUiStore();

const currentLang = computed(() =>
  uiStore.locale.startsWith("en") ? DATE_SHORT.en : DATE_SHORT.ru,
);
const dayNames = computed(() => WEEKDAYS_SHORT[currentLang.value]);
const locale = computed(() => uiStore.locale);
const daysInMonth = computed(() => {
  const date = calendarStore.currentDate;
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1);
  const daysCount = new Date(year, month + 1, 0).getDate();
  const startWeek = (firstDay.getDay() + 6) % 7;

  return [
    ...Array(startWeek).fill(0),
    ...Array.from({ length: daysCount }, (_, i) => i + 1),
  ];
});

const currentMonthYear = computed(() => {
  return calendarStore.currentDate.toLocaleDateString(locale.value, {
    month: "short",
    year: "numeric",
  });
});

if (calendarStore.selectedDate) {
  calendarStore.setDate(calendarStore.selectedDate);
}

const isActiveDay = (day: number): boolean => {
  if (day <= 0 || day > 31) return false;

  const target = calendarStore.selectedDate || new Date();

  return (
    day === target.getDate() &&
    calendarStore.currentDate.getMonth() === target.getMonth() &&
    calendarStore.currentDate.getFullYear() === target.getFullYear()
  );
};

const selectDay = (day: number) => {
  if (day !== 0) {
    const selected = new Date(
      calendarStore.currentDate.getFullYear(),
      calendarStore.currentDate.getMonth(),
      day,
    );
    calendarStore.selectedDate = selected;
  }
};

const setLocale = (lang: string) => {
  uiStore.setLocale(lang);
};
</script>

<style scoped>
.calendar {
  max-width: 30rem;
  margin: 0 auto;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.calendar-header button {
  background: #f7f7f7;
  color: #000000;
  border: none;
  padding: 0.4rem 1rem;
  border-radius: 0.4rem;
  cursor: pointer;
  font-size: 2rem;
  transition: background 0.3s ease-out;
}

.lang-switcher {
  display: flex;
  align-items: center;
  justify-content: unset;
  gap: 0.7rem;
}

.lang-switcher button {
  padding: 0.4rem;
  cursor: pointer;
}

.calendar-header button:hover {
  background: #aeaeae;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1rem;
}

.day-name {
  font-weight: bold;
  text-align: center;
}

.day {
  text-align: center;
  padding: 0.4rem;
  border: 0.1rem solid #ddd;
  border-radius: 0.4rem;
  cursor: pointer;
}

.day:not(.empty-day):not(.selected-day):hover {
  background-color: #f0f0f0;
}

.day.selected-day {
  background-color: #000;
  color: white;
  font-weight: bold;
}

.day.empty-day {
  border: 0;
  cursor: default;
}
</style>
