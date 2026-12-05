<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlIcon } from 'peili-ui';

const loading = ref(true);
</script>

<template>
  <div class="demo-states">
    <div class="row">
      <PlIcon name="refresh" size="xl" variant="primary" :loading="loading" label="同步中" />
      <PlIcon name="refresh" size="xl" variant="info" :loading="loading" label="自定义加载">
        <template #loading>
          <PlIcon name="clock" spin />
        </template>
      </PlIcon>
      <PlIcon name="trash" size="xl" variant="destructive" disabled label="已禁用" />
    </div>
    <div class="row">
      <PlButton size="small" variant="outline" @click="loading = !loading">
        {{ loading ? '停止加载' : '切换为加载中' }}
      </PlButton>
      <span class="status">当前状态：{{ loading ? 'loading (aria-busy="true")' : 'idle' }}</span>
    </div>
  </div>
</template>

<style scoped>
.demo-states {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
}

.status {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
