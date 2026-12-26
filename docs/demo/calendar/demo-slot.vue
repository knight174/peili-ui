<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const value = ref<string | null>('2026-12-26');
const marks = new Set(['2026-12-08', '2026-12-18', '2026-12-26']);
</script>

<template>
  <div class="demo-stack">
    <PlCalendar v-model="value">
      <template #date="{ date, iso, selected }">
        <span class="day-cell" :class="{ 'is-selected': selected }">
          {{ date.day }}
          <i v-if="marks.has(iso)" class="day-dot" />
        </span>
      </template>
      <template #footer>
        <span class="footer-hint">圆点表示有安排的日期</span>
      </template>
    </PlCalendar>
    <span class="demo-hint">已选日期：{{ value ?? '（未选择）' }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}

.day-cell {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.day-dot {
  position: absolute;
  bottom: -6px;
  width: 4px;
  height: 4px;
  background: rgb(var(--pl-primary));
  border-radius: 999px;
}

.day-cell.is-selected .day-dot {
  background: rgb(var(--pl-primary-foreground));
}

.footer-hint,
.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
