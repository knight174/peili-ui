<script setup lang="ts">
import { PlInput } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlInput size="small" placeholder="小号 small" />
    <PlInput size="default" placeholder="默认 default" />
    <PlInput size="large" placeholder="大号 large" />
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
