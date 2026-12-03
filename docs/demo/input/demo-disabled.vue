<script setup lang="ts">
import { PlInput } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlInput model-value="禁用状态" disabled />
    <PlInput model-value="只读状态（可选中复制，不可编辑）" readonly />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 320px;
}
</style>
