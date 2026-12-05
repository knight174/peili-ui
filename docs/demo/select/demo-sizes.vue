<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const xs = ref<SelectValue>('apple');
const small = ref<SelectValue>('banana');
const medium = ref<SelectValue>('orange');
const large = ref<SelectValue>('grape');

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSelect v-model="xs" :options="options" size="xs" placeholder="超小 xs（24px）" />
    <PlSelect v-model="small" :options="options" size="small" placeholder="小号 small（28px）" />
    <PlSelect v-model="medium" :options="options" size="default" placeholder="默认 default（32px）" />
    <PlSelect v-model="large" :options="options" size="large" placeholder="大号 large（40px）" />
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
