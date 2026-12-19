<script setup lang="ts">
import { ref } from 'vue';
import {
  PlTable,
  type DropdownOption,
  type TableColumn,
  type TableRecord,
  type TableRowKey,
} from 'peili-ui';

const columns: TableColumn[] = [
  { key: 'code', title: '工号', dataIndex: 'code', width: 96, fixed: 'start' },
  { key: 'name', title: '姓名', dataIndex: 'name', width: 110, fixed: 'start', sortable: true },
  { key: 'department', title: '所属部门', dataIndex: 'department', width: 140 },
  { key: 'role', title: '岗位角色', dataIndex: 'role', width: 160 },
  { key: 'city', title: '工作城市', dataIndex: 'city', width: 120 },
  { key: 'joinedAt', title: '入职日期', dataIndex: 'joinedAt', width: 140, sortable: true, sortType: 'date' },
  { key: 'score', title: '年度评分', dataIndex: 'score', width: 120, align: 'end', sortable: true, sortType: 'number' },
  {
    key: 'actions',
    title: '操作',
    type: 'actions',
    width: 76,
    align: 'center',
    fixed: 'end',
    getActions: (): DropdownOption[] => [
      { label: '查看档案', value: 'view' },
      { label: '调整部门', value: 'transfer' },
    ],
  },
];

const data: TableRecord[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  code: `PL-${String(1001 + index)}`,
  name: ['艾拉', '博文', '楚楚', '大伟', '恩琪', '飞扬'][index % 6] + (index >= 6 ? ' II' : ''),
  department: ['设计系统组', '基础架构组', '数据平台组', '增长产品组'][index % 4],
  role: ['资深工程师', '体验设计师', '产品经理', '技术负责人'][index % 4],
  city: ['杭州', '上海', '深圳', '北京'][index % 4],
  joinedAt: `202${index % 5}-0${(index % 9) + 1}-15`,
  score: 82 + ((index * 7) % 18),
}));

const selectedKeys = ref<TableRowKey[]>([2, 4]);
</script>

<template>
  <PlTable
    v-model:selected-keys="selectedKeys"
    caption="吸顶表头与固定列演示"
    selectable
    striped
    sticky-header
    variant="bordered"
    :max-height="280"
    :min-width="960"
    :columns="columns"
    :data="data"
  />
</template>
