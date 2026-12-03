<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const value = ref('');
</script>

<template>
  <div class="demo-stack">
    <PlInput v-model="value" placeholder="请输入内容" />
    <span class="demo-hint">当前值：{{ value || '（空）' }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 320px;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
