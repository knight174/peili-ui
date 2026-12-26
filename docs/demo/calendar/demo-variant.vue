<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const outlineValue = ref<string | null>('2026-12-26');
const filledValue = ref<string | null>('2026-12-26');
const ghostValue = ref<string | null>('2026-12-26');
const pickerOutline = ref<string | null>(null);
const pickerFilled = ref<string | null>(null);
const pickerGhost = ref<string | null>(null);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlCalendar v-model="outlineValue" variant="outline" />
      <PlCalendar v-model="filledValue" variant="filled" />
      <PlCalendar v-model="ghostValue" variant="ghost" />
    </div>
    <div class="demo-pickers">
      <PlCalendar v-model="pickerOutline" :inline="false" variant="outline" />
      <PlCalendar v-model="pickerFilled" :inline="false" variant="filled" />
      <PlCalendar v-model="pickerGhost" :inline="false" variant="ghost" />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
}

.demo-pickers {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 320px;
}
</style>
