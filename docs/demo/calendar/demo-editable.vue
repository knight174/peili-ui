<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const value = ref<string | null>('2026-12-26');
</script>

<template>
  <div class="demo-stack">
    <PlCalendar
      v-model="value"
      :inline="false"
      editable
      clearable
      placeholder="输入 YYYY-MM-DD 或选择日期"
    />
    <span class="demo-hint">已选日期：{{ value ?? '（未选择）' }}</span>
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
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
