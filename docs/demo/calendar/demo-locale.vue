<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const zhValue = ref<string | null>('2026-12-26');
const enValue = ref<string | null>('2026-12-26');
</script>

<template>
  <div class="demo-row">
    <div class="demo-stack">
      <span class="demo-label">zh-CN，周一为一周起始</span>
      <PlCalendar v-model="zhValue" locale="zh-CN" :first-day-of-week="1" />
    </div>
    <div class="demo-stack">
      <span class="demo-label">en-US，周日为一周起始</span>
      <PlCalendar
        v-model="enValue"
        locale="en-US"
        :first-day-of-week="0"
        aria-label="Calendar"
        prev-month-label="Previous month"
        next-month-label="Next month"
        today-text="Today"
        clear-label="Clear date"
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
