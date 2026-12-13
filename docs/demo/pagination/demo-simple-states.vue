<template>
  <div class="demo-stack">
    <div class="demo-row">
      <span class="demo-label">简洁模式（simple）</span>
      <PlPagination v-model:current-page="simplePage" :total="90" simple />
    </div>

    <div class="demo-row">
      <span class="demo-label">加载中与禁用状态</span>
      <div class="demo-controls">
        <PlButton size="xs" variant="outline" @click="loading = !loading">
          {{ loading ? '结束加载' : '模拟表格请求中' }}
        </PlButton>
      </div>
      <PlPagination :total="80" :default-current-page="2" :loading="loading" show-size-changer />
      <PlPagination :total="80" :default-current-page="2" disabled show-quick-jumper />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlPagination } from 'peili-ui';

const simplePage = ref(2);
const loading = ref(false);
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-controls {
  display: flex;
  gap: 8px;
}
</style>
