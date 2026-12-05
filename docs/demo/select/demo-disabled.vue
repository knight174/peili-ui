<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const loadingVal = ref<SelectValue>('apple');

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSelect model-value="banana" :options="options" disabled placeholder="禁用状态" />
    <PlSelect v-model="loadingVal" :options="options" loading clearable placeholder="加载中状态" />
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
