<script setup lang="ts">
import { ref } from 'vue';
import { PlSegmented, type SegmentedValue } from 'peili-ui';

const view = ref<SegmentedValue>('week');

const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSegmented
      v-model="view"
      :options="options"
      aria-label="时间粒度"
    />
    <span class="demo-hint">当前选中：{{ view }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
