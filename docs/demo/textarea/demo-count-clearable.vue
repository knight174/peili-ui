<script setup lang="ts">
import { ref } from 'vue';
import { PlTextarea } from 'peili-ui';

const bio = ref('前端工程师，关注无障碍交互与设计系统建设。');
const statusText = ref('');

function onClear() {
  statusText.value = '内容已清空并重新聚焦';
}
</script>

<template>
  <div class="demo-stack">
    <PlTextarea
      v-model="bio"
      clearable
      clear-label="清空个人简介"
      show-count
      :maxlength="120"
      placeholder="介绍一下你自己..."
      @clear="onClear"
    />
    <span v-if="statusText" class="demo-hint">{{ statusText }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 480px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
