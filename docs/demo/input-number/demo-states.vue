<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const loading = ref<number | null>(5);
const disabled = ref<number | null>(5);
const readonly = ref<number | null>(5);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">加载中</span>
      <PlInputNumber v-model="loading" loading />
    </div>
    <div class="demo-field">
      <span class="demo-label">禁用</span>
      <PlInputNumber v-model="disabled" disabled />
    </div>
    <div class="demo-field">
      <span class="demo-label">只读</span>
      <PlInputNumber v-model="readonly" readonly />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 240px;
}

.demo-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.demo-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}
</style>
