<script setup lang="ts">
import { ref } from 'vue';
import { PlSegmented, type SegmentedValue } from 'peili-ui';

const layout = ref<SegmentedValue>('list');
const density = ref<SegmentedValue>('comfortable');

const iconOptions = [
  { value: 'list', icon: 'menu', ariaLabel: '列表视图' },
  { value: 'grid', icon: 'filter', ariaLabel: '筛选视图' },
  { value: 'calendar', icon: 'calendar', ariaLabel: '日历视图' },
];

const textOptions = [
  { label: '紧凑', value: 'compact' },
  { label: '适中', value: 'comfortable' },
  { label: '宽松', value: 'spacious' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSegmented
      v-model="layout"
      :options="iconOptions"
      aria-label="布局方式"
    />
    <PlSegmented
      v-model="density"
      block
      :options="textOptions"
      aria-label="内容密度"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>
