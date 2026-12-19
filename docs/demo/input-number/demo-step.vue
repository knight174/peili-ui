<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const quantity = ref<number | null>(0);
const price = ref<number | null>(1.5);
const score = ref<number | null>(6);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <label for="input-number-step" class="demo-label">步长 2（0–10）</label>
      <PlInputNumber
        id="input-number-step"
        v-model="quantity"
        :min="0"
        :max="10"
        :step="2"
      />
      <span class="demo-hint">当前：{{ quantity === null ? '（空）' : quantity }}</span>
    </div>
    <div class="demo-field">
      <label for="input-number-precision" class="demo-label">精度 2 / 步长 0.1</label>
      <PlInputNumber
        id="input-number-precision"
        v-model="price"
        :min="0"
        :step="0.1"
        :precision="2"
      />
      <span class="demo-hint">当前：{{ price === null ? '（空）' : price }}</span>
    </div>
    <div class="demo-field">
      <label for="input-number-strict" class="demo-label">严格步长（相对 0，步长 3）</label>
      <PlInputNumber
        id="input-number-strict"
        v-model="score"
        :min="0"
        :max="12"
        :step="3"
        step-strictly
      />
      <span class="demo-hint">当前：{{ score === null ? '（空）' : score }}</span>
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

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
