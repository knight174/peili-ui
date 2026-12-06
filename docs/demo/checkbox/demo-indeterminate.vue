<script setup lang="ts">
import { computed, ref } from 'vue';
import { PlCheckbox, PlCheckboxGroup, type CheckboxValue } from 'peili-ui';

const allItems: { value: CheckboxValue; label: string }[] = [
  { value: 'read', label: '查看文档' },
  { value: 'edit', label: '编辑内容' },
  { value: 'comment', label: '发表评论' },
  { value: 'export', label: '导出数据' },
];

const selected = ref<CheckboxValue[]>(['read', 'comment']);

const isAllChecked = computed(() => selected.value.length === allItems.length);
const isIndeterminate = computed(
  () => selected.value.length > 0 && selected.value.length < allItems.length,
);

function handleCheckAll(next: CheckboxValue) {
  selected.value = next ? allItems.map((item) => item.value) : [];
}
</script>

<template>
  <div class="demo-stack">
    <PlCheckbox
      :model-value="isAllChecked"
      :indeterminate="isIndeterminate"
      @update:model-value="handleCheckAll"
    >
      全选权限（{{ selected.length }} / {{ allItems.length }}）
    </PlCheckbox>

    <div class="demo-divider" />

    <PlCheckboxGroup v-model="selected" aria-label="权限列表">
      <PlCheckbox v-for="item in allItems" :key="String(item.value)" :value="item.value">
        {{ item.label }}
      </PlCheckbox>
    </PlCheckboxGroup>

    <span class="demo-hint">
      已选权限：{{ selected.join('、') || '无' }}
    </span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-divider {
  border-top: 1px solid rgb(var(--pl-border));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
