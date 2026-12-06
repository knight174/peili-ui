<script setup lang="ts">
import { PlProgress } from 'peili-ui';
</script>

<template>
  <div class="progress-advanced-wrap">
    <PlProgress :percentage="70" text-inside label="内置百分比" />
    <PlProgress
      :percentage="80"
      variant="success"
      striped
      striped-flow
      text-inside
      label="斜纹流动进度"
    />
    <PlProgress :percentage="60" :steps="5" variant="primary" label="分段步骤进度">
      <template #label>
        五步引导（3 / 5）
      </template>
    </PlProgress>
    <PlProgress indeterminate variant="info" label="正在准备元数据">
      <template #label>
        不确定态（线形）
      </template>
    </PlProgress>
    <div class="progress-advanced-ring">
      <PlProgress type="circle" indeterminate size="small" variant="primary" label="正在同步" />
      <span class="progress-advanced-note">不确定态（环形）</span>
    </div>
  </div>
</template>

<style scoped>
.progress-advanced-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.progress-advanced-ring {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-advanced-note {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
