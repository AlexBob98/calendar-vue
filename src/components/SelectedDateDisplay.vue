<template>
  <p class="selected-date">{{ label }} {{ formattedDate }}</p>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useUiStore } from "@/stores/ui";
import { DATE_LABELS } from '@/constants/calendar';

const props = defineProps({ date: { type: Date, required: true } });
const uiStore = useUiStore();

const label = computed(() => uiStore.locale.startsWith("en") ? DATE_LABELS.en : DATE_LABELS.ru);
const formattedDate = computed(() => props.date.toLocaleDateString(uiStore.locale));
</script>

<style scoped>
.selected-date {
  background: #f7f7f7;
  border: 1px solid #e3e3e3;
  color: #333;
  display: flex;
  font-size: 1.1em;
  height: fit-content;
  padding: 0.5rem;
  align-items: center;
  justify-content: center;
  min-width: 14rem;
}
</style>
