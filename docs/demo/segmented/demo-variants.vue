<script setup lang="ts">
import { ref } from 'vue';
import { PlSegmented, type SegmentedValue } from 'peili-ui';

const defaultValue = ref<SegmentedValue>('list');
const outlineValue = ref<SegmentedValue>('list');

const options = [
  { label: '列表', value: 'list' },
  { label: '卡片', value: 'card' },
  { label: '表格', value: 'table' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSegmented
      v-model="defaultValue"
      :options="options"
      aria-label="默认外观"
    />
    <PlSegmented
      v-model="outlineValue"
      variant="outline"
      :options="options"
      aria-label="描边外观"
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
