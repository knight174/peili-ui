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
    <div class="field">
      <label for="select-basic-fruit" class="field-label">喜爱的水果</label>
      <PlSelect
        id="select-basic-fruit"
        v-model="value"
        :options="options"
        placeholder="请选择水果"
      />
    </div>
    <span class="demo-hint">已选值：{{ value ?? '（未选择）' }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 320px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
