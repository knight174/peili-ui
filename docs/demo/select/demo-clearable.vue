<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const value = ref<SelectValue>('apple');
const lastAction = ref('尚未清空');

const options: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
];

function handleClear() {
  lastAction.value = '已清空选中值';
}
</script>

<template>
  <div class="demo-stack">
    <PlSelect
      v-model="value"
      :options="options"
      clearable
      clear-label="清空水果选择"
      placeholder="请选择水果"
      @clear="handleClear"
    />
    <span class="demo-hint">当前值：{{ value ?? 'null' }}（{{ lastAction }}）</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 320px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
