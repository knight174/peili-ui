<script setup lang="ts">
import { ref } from 'vue';
import {
  PlRadio,
  PlRadioGroup,
  PlTable,
  type TableColumn,
  type TableRecord,
  type TableRowKey,
} from 'peili-ui';

const columns: TableColumn[] = [
  { key: 'name', title: '任务名称', dataIndex: 'name', sortable: true },
  { key: 'owner', title: '负责人', dataIndex: 'owner' },
  { key: 'priority', title: '优先级', dataIndex: 'priority', sortable: true },
  { key: 'dueDate', title: '截止日期', dataIndex: 'dueDate', sortable: true, sortType: 'date' },
];

const data: TableRecord[] = [
  { id: 1, name: '完善表格固定列阴影', owner: '艾拉', priority: 'P0', dueDate: '2026-12-20' },
  { id: 2, name: '补充表单校验文档', owner: '博文', priority: 'P1', dueDate: '2026-12-22' },
  { id: 3, name: '主题暗色对比度验收', owner: '楚楚', priority: 'P2', dueDate: '2026-12-25' },
];

const containerWidth = ref<'narrow' | 'wide'>('narrow');
const selectedKeys = ref<TableRowKey[]>([1]);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-toolbar">
      <span class="demo-label">容器宽度：</span>
      <PlRadioGroup v-model="containerWidth" size="small">
        <PlRadio value="narrow">
          窄容器（360px 触发堆叠）
        </PlRadio>
        <PlRadio value="wide">
          宽容器（100% 常规表格）
        </PlRadio>
      </PlRadioGroup>
    </div>

    <div
      class="demo-frame"
      :class="{ 'demo-frame--narrow': containerWidth === 'narrow' }"
    >
      <PlTable
        v-model:selected-keys="selectedKeys"
        caption="响应式堆叠任务表"
        selectable
        stack
        stack-breakpoint="480px"
        variant="outline"
        :columns="columns"
        :data="data"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-frame {
  width: 100%;
  transition: max-width 200ms ease;
}

.demo-frame--narrow {
  max-width: 360px;
}
</style>
