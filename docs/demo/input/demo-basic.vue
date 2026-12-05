<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const value = ref('');
</script>

<template>
  <div class="demo-stack">
    <label for="input-basic-demo" class="demo-label">用户名</label>
    <PlInput
      id="input-basic-demo"
      v-model="value"
      name="username"
      autocomplete="username"
      placeholder="请输入用户名"
    />
    <span class="demo-hint">当前值：{{ value || '（空）' }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 320px;
}

.demo-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
