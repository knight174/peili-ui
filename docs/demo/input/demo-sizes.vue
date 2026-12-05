<script setup lang="ts">
import { PlInput } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlInput size="xs" placeholder="超小 xs（24px）" />
    <PlInput size="small" placeholder="小号 small（28px）" />
    <PlInput size="default" placeholder="默认 default（32px）" />
    <PlInput size="large" placeholder="大号 large（40px）" />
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
