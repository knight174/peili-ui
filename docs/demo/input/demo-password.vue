<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const password = ref('PeiliUI#2026');
</script>

<template>
  <div class="demo-stack">
    <label for="input-password-demo" class="demo-label">登录密码</label>
    <PlInput
      id="input-password-demo"
      v-model="password"
      type="password"
      autocomplete="current-password"
      show-password
      clearable
      placeholder="请输入密码"
    />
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
</style>
