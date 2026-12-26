<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const value = ref<string | null>('2026-12-26');
</script>

<template>
  <div class="demo-stack">
    <PlCalendar v-model="value" />
    <span class="demo-hint">已选日期：{{ value ?? '（未选择）' }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
