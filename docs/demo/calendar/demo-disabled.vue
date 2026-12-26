<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const disabledValue = ref<string | null>('2026-12-26');
const readonlyValue = ref<string | null>('2026-12-26');
const loadingValue = ref<string | null>('2026-12-26');
const rangedValue = ref<string | null>('2026-12-10');

function disableWeekend(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return weekday === 0 || weekday === 6;
}
</script>

<template>
  <div class="demo-row">
    <div class="demo-stack">
      <span class="demo-label">禁用</span>
      <PlCalendar v-model="disabledValue" disabled />
    </div>
    <div class="demo-stack">
      <span class="demo-label">只读</span>
      <PlCalendar v-model="readonlyValue" readonly />
    </div>
    <div class="demo-stack">
      <span class="demo-label">加载中</span>
      <PlCalendar v-model="loadingValue" loading />
    </div>
    <div class="demo-stack">
      <span class="demo-label">禁用周末，范围 12-05 ~ 12-28</span>
      <PlCalendar
        v-model="rangedValue"
        min="2026-12-05"
        max="2026-12-28"
        :disabled-date="disableWeekend"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
}

.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-label {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
