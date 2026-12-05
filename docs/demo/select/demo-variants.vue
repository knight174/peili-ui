<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const outlineVal = ref<SelectValue>('apple');
const filledVal = ref<SelectValue>('banana');
const ghostVal = ref<SelectValue>(null);

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSelect
      v-model="outlineVal"
      variant="outline"
      :options="options"
      placeholder="outline（默认描边）"
    />
    <PlSelect
      v-model="filledVal"
      variant="filled"
      :options="options"
      placeholder="filled（填充背景）"
    />
    <PlSelect
      v-model="ghostVal"
      variant="ghost"
      :options="options"
      placeholder="ghost（极简无框）"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 320px;
}
</style>
