<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  PlTable,
  type DropdownOption,
  type TableActionCommandPayload,
  type TableColumn,
  type TableRecord,
} from 'peili-ui';

const allRows = Array.from({ length: 37 }, (_, index) => ({
  id: index + 1,
  name: `成员 ${index + 1}`,
  title: index % 3 === 0 ? '负责人' : '协作者',
  email: `engineering-member-${String(index + 1).padStart(2, '0')}@design-systems.peili-cloud.example.com`,
  status: index % 4 === 0 ? '停用' : '正常',
}));

const currentPage = ref(1);
const pageSize = ref(10);
const lastAction = ref('尚未触发行操作');

const columns = computed<TableColumn[]>(() => [
  { key: 'name', title: '姓名', dataIndex: 'name', width: 120 },
  { key: 'title', title: '职位', dataIndex: 'title', width: 120 },
  {
    key: 'email',
    title: '邮箱',
    dataIndex: 'email',
    ellipsis: true,
    minWidth: 180,
  },
  { key: 'status', title: '状态', dataIndex: 'status', width: 88 },
  {
    key: 'actions',
    title: '操作',
    type: 'actions',
    width: 72,
    align: 'center',
    getActions: (row): DropdownOption[] => [
      { label: '查看详情', value: 'view' },
      { label: '编辑资料', value: 'edit', icon: 'edit' },
      {
        label: row.status === '停用' ? '启用' : '停用',
        value: 'toggle',
        divided: true,
      },
      {
        label: '删除',
        value: 'delete',
        icon: 'trash',
        variant: 'destructive',
        divided: true,
      },
    ],
  },
]);

const pageData = computed<TableRecord[]>(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return allRows.slice(start, start + pageSize.value);
});

function onAction(payload: TableActionCommandPayload) {
  lastAction.value = `对「${String(payload.row.name)}」执行了 ${payload.command}`;
}
</script>

<template>
  <div class="demo-stack">
    <PlTable
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      caption="带分页与行操作的成员表"
      remote
      :columns="columns"
      :data="pageData"
      :total="allRows.length"
      :pagination="{
        showTotal: true,
        showSizeChanger: true,
        showQuickJumper: true,
        align: 'end',
      }"
      variant="outline"
      @action-command="onAction"
    />
    <p class="demo-status">
      {{ lastAction }}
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
