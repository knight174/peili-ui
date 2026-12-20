<script setup lang="ts">
import { ref } from 'vue';
import { PlSegmented, type SegmentedValue } from 'peili-ui';

const disabledValue = ref<SegmentedValue>('b');
const readonlyValue = ref<SegmentedValue>('b');
const errorValue = ref<SegmentedValue>('a');
const warningValue = ref<SegmentedValue>('a');
const successValue = ref<SegmentedValue>('a');
const mixedValue = ref<SegmentedValue>('a');

const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c' },
];

const mixedOptions = [
  { label: '可选', value: 'a' },
  { label: '禁用项', value: 'b', disabled: true },
  { label: '可选', value: 'c' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSegmented
      v-model="disabledValue"
      disabled
      :options="options"
      aria-label="禁用状态"
    />
    <PlSegmented
      v-model="readonlyValue"
      readonly
      :options="options"
      aria-label="只读状态"
    />
    <PlSegmented
      v-model="errorValue"
      status="error"
      :options="options"
      aria-label="错误状态"
    />
    <PlSegmented
      v-model="warningValue"
      status="warning"
      :options="options"
      aria-label="警告状态"
    />
    <PlSegmented
      v-model="successValue"
      status="success"
      :options="options"
      aria-label="成功状态"
    />
    <PlSegmented
      v-model="mixedValue"
      :options="mixedOptions"
      aria-label="单项禁用"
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
