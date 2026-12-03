<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const value = ref<SelectValue>('apple');

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
];
</script>

<template>
  <div class="demo-box">
    <PlSelect v-model="value" :options="options" clearable placeholder="请选择水果" />
  </div>
</template>

<style scoped>
.demo-box {
  max-width: 280px;
}
</style>
