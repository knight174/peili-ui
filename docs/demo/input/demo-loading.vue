<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const query = ref('peili');
const loading = ref(false);
const statusText = ref('按下回车模拟异步检索（输入法组词时不会误触发）');

function handleSearch() {
  if (!query.value.trim()) {
    statusText.value = '请输入关键词后再检索';
    return;
  }
  loading.value = true;
  statusText.value = `正在检索「${query.value}」…`;
  window.setTimeout(() => {
    loading.value = false;
    statusText.value = `检索完成：找到与「${query.value}」相关的结果`;
  }, 1200);
}
</script>

<template>
  <div class="demo-stack">
    <PlInput
      v-model="query"
      type="search"
      :loading="loading"
      clearable
      enterkeyhint="search"
      placeholder="输入关键词并按回车"
      @enter="handleSearch"
    />
    <PlInput model-value="持续加载态" loading />
    <PlInput model-value="自定义加载指示器" loading>
      <template #loading>
        <span class="custom-dots" aria-hidden="true">•••</span>
      </template>
    </PlInput>
    <span class="demo-status">{{ statusText }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 360px;
}

.custom-dots {
  font-size: 0.75rem;
  letter-spacing: 2px;
  color: rgb(var(--pl-primary));
}

.demo-status {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
