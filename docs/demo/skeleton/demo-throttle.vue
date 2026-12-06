<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { PlButton, PlSkeleton } from 'peili-ui';

const loading = ref(false);
const statusText = ref('点击按钮模拟不同耗时的接口加载');
let timer: number | null = null;

function clearTimer() {
  if (timer !== null && typeof window !== 'undefined') {
    window.clearTimeout(timer);
    timer = null;
  }
}

function simulate(duration: number, label: string) {
  clearTimer();
  loading.value = true;
  statusText.value = `${label}（耗时 ${duration}ms）...`;
  timer = window.setTimeout(() => {
    loading.value = false;
    statusText.value = `${label}已完成（耗时 ${duration}ms）。`;
    timer = null;
  }, duration);
}

onBeforeUnmount(clearTimer);
</script>

<template>
  <div class="skeleton-throttle-wrap">
    <div class="skeleton-throttle-actions">
      <PlButton variant="outline" size="small" @click="simulate(120, '快速响应')">
        模拟快速请求（120ms，不闪烁）
      </PlButton>
      <PlButton variant="outline" size="small" @click="simulate(900, '慢速响应')">
        模拟慢速请求（900ms，展示骨架）
      </PlButton>
    </div>

    <p class="skeleton-throttle-status">
      {{ statusText }}
    </p>

    <PlSkeleton :loading="loading" :throttle="300" variant="card" :rows="2">
      <div class="skeleton-throttle-content">
        <strong class="skeleton-throttle-heading">订单统计概览</strong>
        <p class="skeleton-throttle-desc">
          今日已完成 128 笔订单，同比增长 14.6%。
        </p>
      </div>
    </PlSkeleton>
  </div>
</template>

<style scoped>
.skeleton-throttle-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-throttle-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skeleton-throttle-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.skeleton-throttle-content {
  padding: 16px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border) / 0.5);
  border-radius: var(--pl-radius-md);
}

.skeleton-throttle-heading {
  display: block;
  font-size: 15px;
  color: rgb(var(--pl-foreground));
}

.skeleton-throttle-desc {
  margin: 6px 0 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
