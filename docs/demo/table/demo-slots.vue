<script setup lang="ts">
import {
  PlBadge,
  PlTable,
  PlTag,
  type TableColumn,
  type TableRecord,
} from 'peili-ui';

const columns: TableColumn[] = [
  { key: 'name', title: '服务名称', dataIndex: 'name' },
  { key: 'env', title: '环境', dataIndex: 'env', width: 110 },
  { key: 'health', title: '运行状态', dataIndex: 'health', width: 130 },
  { key: 'latency', title: 'P95 延迟', dataIndex: 'latency', align: 'end', width: 120 },
];

const data: TableRecord[] = [
  { id: 1, name: 'gateway-edge', env: '生产', health: 'online', latency: '28 ms' },
  { id: 2, name: 'billing-worker', env: '生产', health: 'warning', latency: '142 ms' },
  { id: 3, name: 'search-indexer', env: '预发', health: 'offline', latency: '—' },
];

const healthMap: { [key: string]: { label: string; variant: 'success' | 'warning' | 'destructive' } } = {
  online: { label: '运行正常', variant: 'success' },
  warning: { label: '高延迟', variant: 'warning' },
  offline: { label: '已下线', variant: 'destructive' },
};
</script>

<template>
  <PlTable
    caption="服务健康度监控表"
    variant="outline"
    :columns="columns"
    :data="data"
  >
    <template #header-latency="{ column }">
      <span class="demo-header-tip">
        {{ column.title }}
        <span class="demo-header-unit">(ms)</span>
      </span>
    </template>

    <template #cell-env="{ value }">
      <PlTag :variant="value === '生产' ? 'primary' : 'secondary'" size="small">
        {{ value }}
      </PlTag>
    </template>

    <template #cell-health="{ value }">
      <PlBadge
        :status="healthMap[String(value)]?.variant ?? 'default'"
        :text="healthMap[String(value)]?.label ?? String(value)"
      />
    </template>

    <template #footer>
      <div class="demo-footer-note">
        共监控 {{ data.length }} 个核心服务 · 异常 1 项
      </div>
    </template>
  </PlTable>
</template>

<style scoped>
.demo-header-tip {
  display: inline-flex;
  gap: 4px;
  align-items: baseline;
}

.demo-header-unit {
  font-size: 12px;
  font-weight: 400;
  color: rgb(var(--pl-muted-foreground));
}

.demo-footer-note {
  width: 100%;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
