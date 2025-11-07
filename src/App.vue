<template>
  <section class="calendar-container">
    <div class="calendar-block">
      <SelectedDateDisplay :date="displayedDate" :locale="uiStore.locale" />
      <Calendar :initial-date="initialDate" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useCalendarStore } from "@/stores/calendar";
import { useUiStore } from "@/stores/ui";
import Calendar from "./components/Calendar.vue";
import SelectedDateDisplay from "./components/SelectedDateDisplay.vue";

const calendarStore = useCalendarStore();
const uiStore = useUiStore();

const displayedDate = computed(() => calendarStore.selectedDate || new Date());
const initialDate = new Date().toISOString().slice(0, 10);
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  color: #2c3e50;
}

.calendar-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 2rem;
}

.calendar-block {
  display: flex;
  gap: 2rem;
  flex-direction: row-reverse;
}
</style>
