<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const value = ref<number | null>(12);
</script>

<template>
  <div class="demo-stack">
    <label for="input-number-clearable" class="demo-label">可清空</label>
    <PlInputNumber
      id="input-number-clearable"
      v-model="value"
      clearable
      placeholder="清空后为 null"
    />
    <span class="demo-hint">当前值：{{ value === null ? 'null' : value }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 240px;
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
