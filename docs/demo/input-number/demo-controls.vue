<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const right = ref<number | null>(1);
const both = ref<number | null>(2);
const none = ref<number | null>(3);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">右侧控制（默认）</span>
      <PlInputNumber v-model="right" controls-position="right" />
    </div>
    <div class="demo-field">
      <span class="demo-label">左右分置</span>
      <PlInputNumber v-model="both" controls-position="both" />
    </div>
    <div class="demo-field">
      <span class="demo-label">隐藏按钮（仍可用方向键）</span>
      <PlInputNumber v-model="none" :controls="false" />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 260px;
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
