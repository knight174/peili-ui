<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const framework = ref<SelectValue>(null);
const selectedList = ref<SelectValue>(['vue']);

const options: SelectOption[] = [
  { label: 'Vue 3', value: 'vue', description: '渐进式前端框架' },
  { label: 'Nuxt', value: 'nuxt', description: 'Vue 全栈框架' },
  { label: 'Vite', value: 'vite', description: '下一代前端构建工具' },
  { label: 'Vitest', value: 'vitest', description: '由 Vite 驱动的单元测试框架' },
  { label: 'VitePress', value: 'vitepress', description: '静态文档站点生成器' },
];
</script>

<template>
  <div class="demo-stack">
    <div class="field">
      <label for="select-filter-single" class="field-label">单选筛选</label>
      <PlSelect
        id="select-filter-single"
        v-model="framework"
        :options="options"
        filterable
        clearable
        placeholder="输入名称或描述筛选"
      />
    </div>

    <div class="field">
      <label for="select-filter-multi" class="field-label">多选筛选（支持退格删除末尾标签）</label>
      <PlSelect
        id="select-filter-multi"
        v-model="selectedList"
        :options="options"
        multiple
        filterable
        clearable
        placeholder="输入关键词并回车添加"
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
