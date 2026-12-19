<script setup lang="ts">
import { ref } from 'vue';
import {
  PlTable,
  type TableColumn,
  type TableRecord,
  type TableRowKey,
  type TableSortOrder,
} from 'peili-ui';

const columns: TableColumn[] = [
  { key: 'name', title: '姓名', dataIndex: 'name', sortable: true },
  { key: 'department', title: '部门', dataIndex: 'department' },
  {
    key: 'score',
    title: '绩效分',
    dataIndex: 'score',
    sortable: true,
    sortType: 'number',
    align: 'end',
  },
];

const data: TableRecord[] = [
  { id: 'a1', name: '艾拉', department: '设计', score: 92 },
  { id: 'a2', name: '博文', department: '研发', score: 88, locked: true },
  { id: 'a3', name: '楚楚', department: '产品', score: 95 },
  { id: 'a4', name: '大伟', department: '研发', score: 86 },
  { id: 'a5', name: '恩琪', department: '设计', score: 91 },
];

const selectedKeys = ref<TableRowKey[]>(['a1', 'a4']);
const sortKey = ref<string | null>(null);
const sortOrder = ref<TableSortOrder | null>(null);

function getCheckboxProps(row: TableRecord) {
  return {
    disabled: Boolean(row.locked),
    ariaLabel: row.locked ? `${String(row.name)}（不可选择）` : `选择 ${String(row.name)}`,
  };
}
</script>

<template>
  <div class="demo-stack">
    <PlTable
      v-model:selected-keys="selectedKeys"
      v-model:sort-key="sortKey"
      v-model:sort-order="sortOrder"
      selectable
      striped
      :get-checkbox-props="getCheckboxProps"
      caption="可排序与多选的成员表"
      :columns="columns"
      :data="data"
      hoverable
    />
    <p class="demo-status">
      已选 {{ selectedKeys.length }} 项（第 2 行「博文」通过 getCheckboxProps 禁用勾选）
      <template v-if="sortKey">
        · 排序：{{ sortKey }} / {{ sortOrder }}
      </template>
    </p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
