<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const amount = ref(120);
</script>

<template>
  <div class="demo-stack">
    <PlSlider
      v-model="amount"
      :min="0"
      :max="500"
      :step="10"
      show-value
    >
      <template #prefix>
        <span class="demo-affix">¥</span>
      </template>
      <template #label>
        预算上限
      </template>
      <template #value="{ value }">
        <span class="demo-value">{{ value }} 元</span>
      </template>
      <template #suffix>
        <span class="demo-affix">/ 500</span>
      </template>
    </PlSlider>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-inline-size: 480px;
}

.demo-affix {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}

.demo-value {
  font-variant-numeric: tabular-nums;
}
</style>
