<script setup lang="ts">
import { PlInputNumber } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlInputNumber size="xs" :model-value="1" placeholder="超小 xs（24px）" />
    <PlInputNumber size="small" :model-value="2" placeholder="小号 small（28px）" />
    <PlInputNumber size="default" :model-value="3" placeholder="默认 default（32px）" />
    <PlInputNumber size="large" :model-value="4" placeholder="大号 large（40px）" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 240px;
}
</style>
