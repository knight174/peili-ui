<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const value = ref<number | null>(1);
</script>

<template>
  <div class="demo-stack">
    <label for="input-number-basic" class="demo-label">数量</label>
    <PlInputNumber
      id="input-number-basic"
      v-model="value"
      name="quantity"
      placeholder="请输入数量"
    />
    <span class="demo-hint">当前值：{{ value === null ? '（空）' : value }}</span>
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
