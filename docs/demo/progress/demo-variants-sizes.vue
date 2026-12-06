<script setup lang="ts">
import { PlProgress } from 'peili-ui';
</script>

<template>
  <div class="progress-variants-wrap">
    <div class="progress-section">
      <p class="progress-section-title">
        语义状态变体与状态图标
      </p>
      <PlProgress :percentage="60" variant="primary" label="主要进度" />
      <PlProgress :percentage="100" variant="success" show-status-icon label="已完成" />
      <PlProgress :percentage="78" variant="warning" show-status-icon label="容量预警" />
      <PlProgress :percentage="36" variant="destructive" show-status-icon label="任务失败" />
      <PlProgress :percentage="52" variant="info" label="同步信息" />
      <PlProgress :percentage="40" variant="secondary" label="次要进度" />
    </div>

    <div class="progress-section">
      <p class="progress-section-title">
        四档尺寸预设
      </p>
      <PlProgress :percentage="65" size="xs" label="超小尺寸" />
      <PlProgress :percentage="65" size="small" label="小尺寸" />
      <PlProgress :percentage="65" size="default" label="默认尺寸" />
      <PlProgress :percentage="65" size="large" label="大尺寸" />
    </div>
  </div>
</template>

<style scoped>
.progress-variants-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.progress-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: rgb(var(--pl-muted-foreground));
}
</style>
