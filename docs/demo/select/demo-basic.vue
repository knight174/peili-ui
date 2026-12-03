<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const value = ref<SelectValue>(null);

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄（已售罄）', value: 'grape', disabled: true },
];
</script>

<template>
  <div class="demo-stack">
    <PlSelect v-model="value" :options="options" placeholder="请选择水果" />
    <span class="demo-hint">已选值：{{ value ?? '（未选择）' }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 280px;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
