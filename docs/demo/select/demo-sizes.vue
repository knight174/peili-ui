<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const small = ref<SelectValue>('apple');
const medium = ref<SelectValue>('banana');
const large = ref<SelectValue>('orange');

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSelect v-model="small" :options="options" size="small" />
    <PlSelect v-model="medium" :options="options" size="default" />
    <PlSelect v-model="large" :options="options" size="large" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 280px;
}
</style>
