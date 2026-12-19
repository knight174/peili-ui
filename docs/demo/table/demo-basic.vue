<script setup lang="ts">
import { PlTable, type TableColumn, type TableRecord } from 'peili-ui';

const columns: TableColumn[] = [
  { key: 'name', title: '姓名', dataIndex: 'name' },
  { key: 'role', title: '角色', dataIndex: 'role' },
  { key: 'city', title: '城市', dataIndex: 'city' },
  { key: 'score', title: '积分', dataIndex: 'score', align: 'end' },
];

const data: TableRecord[] = [
  { id: 1, name: '艾拉', role: '设计师', city: '杭州', score: 920 },
  { id: 2, name: '博文', role: '前端工程师', city: '上海', score: 880 },
  { id: 3, name: '楚楚', role: '产品经理', city: '深圳', score: 950 },
  { id: 4, name: '大伟', role: '后端工程师', city: '北京', score: 870 },
];
</script>

<template>
  <PlTable
    caption="团队成员基础名册"
    :columns="columns"
    :data="data"
    striped
  />
</template>
