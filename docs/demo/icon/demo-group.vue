<script setup lang="ts">
import { PlIcon, PlIconGroup } from 'peili-ui';
</script>

<template>
  <div class="demo-group">
    <div class="group-block">
      <span class="group-title">水平继承（variant / size / strokeWidth）与子项覆盖</span>
      <PlIconGroup variant="primary" size="large" :stroke-width="2" gap="default" aria-label="快捷工具">
        <PlIcon name="home" label="首页" />
        <PlIcon name="search" label="搜索" />
        <PlIcon name="bell" variant="warning" label="通知" />
        <PlIcon name="settings" size="xl" variant="muted" label="设置" />
      </PlIconGroup>
    </div>

    <div class="group-block">
      <span class="group-title">垂直排列与统一禁用</span>
      <PlIconGroup orientation="vertical" gap="small" size="large" disabled aria-label="状态列表">
        <PlIcon name="lock" label="已锁定" />
        <PlIcon name="eye-off" label="已隐藏" />
        <PlIcon name="unlock" variant="success" :disabled="false" label="可解锁" />
      </PlIconGroup>
    </div>
  </div>
</template>

<style scoped>
.demo-group {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.group-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.group-title {
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
