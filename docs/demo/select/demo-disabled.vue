<script setup lang="ts">
import { PlSelect, type SelectOption } from 'peili-ui';

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
];
</script>

<template>
  <div class="demo-box">
    <PlSelect model-value="banana" :options="options" disabled />
  </div>
</template>

<style scoped>
.demo-box {
  max-width: 280px;
}
</style>
