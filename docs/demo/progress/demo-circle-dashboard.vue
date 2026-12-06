<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlProgress } from 'peili-ui';

const value = ref(72);

function step(delta: number) {
  value.value = Math.min(100, Math.max(0, value.value + delta));
}
</script>

<template>
  <div class="progress-ring-demo">
    <div class="progress-ring-grid">
      <PlProgress type="circle" :percentage="value" label="环形进度" />
      <PlProgress type="circle" :percentage="100" variant="success" show-status-icon label="完成状态" />
      <PlProgress type="circle" :percentage="64" variant="warning" size="small" label="小尺寸环形" />
      <PlProgress type="dashboard" :percentage="value" variant="info" label="系统负载">
        <template #default="{ percentage }">
          <span class="ring-metric">{{ percentage }}%</span>
          <span class="ring-caption">CPU 负载</span>
        </template>
      </PlProgress>
    </div>

    <div class="progress-ring-actions">
      <PlButton variant="outline" size="small" :disabled="value <= 0" @click="step(-12)">
        -12%
      </PlButton>
      <PlButton variant="outline" size="small" :disabled="value >= 100" @click="step(12)">
        +12%
      </PlButton>
    </div>
  </div>
</template>

<style scoped>
.progress-ring-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.progress-ring-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.progress-ring-actions {
  display: flex;
  gap: 8px;
}

.ring-metric {
  font-size: 18px;
  font-weight: 600;
  color: rgb(var(--pl-foreground));
}

.ring-caption {
  margin-top: 2px;
  font-size: 12px;
  font-weight: 400;
  color: rgb(var(--pl-muted-foreground));
}
</style>
