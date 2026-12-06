<script setup lang="ts">
import { PlBadge } from 'peili-ui';
</script>

<template>
  <div class="badge-status-stack">
    <div class="badge-status-row">
      <PlBadge status="default" text="默认状态" />
      <PlBadge status="primary" text="部署中" processing />
      <PlBadge status="success" text="运行正常" />
      <PlBadge status="warning" text="负载偏高" />
      <PlBadge status="destructive" text="连接中断" />
      <PlBadge status="info" text="等待审批" />
    </div>

    <div class="badge-status-row">
      <PlBadge value="XS" size="xs" variant="primary" />
      <PlBadge value="Small" size="small" variant="primary" />
      <PlBadge value="Default" size="default" variant="primary" />
      <PlBadge value="Large" size="large" variant="primary" />
    </div>
  </div>
</template>

<style scoped>
.badge-status-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.badge-status-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>
