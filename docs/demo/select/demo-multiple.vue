<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const tags = ref<SelectValue>(['vue', 'ts']);
const collapsedTags = ref<SelectValue>(['vue', 'ts', 'vite', 'unocss']);

const options: SelectOption[] = [
  { label: 'Vue 3', value: 'vue' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'Vite', value: 'vite' },
  { label: 'UnoCSS', value: 'unocss' },
  { label: 'Vitest', value: 'vitest' },
];
</script>

<template>
  <div class="demo-stack">
    <div class="field">
      <label for="select-multi-default" class="field-label">基础多选</label>
      <PlSelect
        id="select-multi-default"
        v-model="tags"
        :options="options"
        multiple
        clearable
        placeholder="请选择技术栈"
      />
    </div>

    <div class="field">
      <label for="select-multi-collapse" class="field-label">折叠超出标签（max-tag-count = 2）</label>
      <PlSelect
        id="select-multi-collapse"
        v-model="collapsedTags"
        :options="options"
        multiple
        clearable
        :max-tag-count="2"
        placeholder="请选择技术栈"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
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
</style>
