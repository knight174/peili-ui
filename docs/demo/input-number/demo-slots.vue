<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber, PlIcon } from 'peili-ui';

const price = ref<number | null>(99.9);
const weight = ref<number | null>(1.5);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <label for="input-number-prefix" class="demo-label">货币前缀</label>
      <PlInputNumber
        id="input-number-prefix"
        v-model="price"
        :min="0"
        :step="0.1"
        :precision="1"
      >
        <template #prefix>
          ¥
        </template>
      </PlInputNumber>
    </div>
    <div class="demo-field">
      <label for="input-number-suffix" class="demo-label">单位后缀 + 自定义图标</label>
      <PlInputNumber
        id="input-number-suffix"
        v-model="weight"
        :min="0"
        :step="0.5"
        controls-position="both"
      >
        <template #suffix>
          kg
        </template>
        <template #decrease-icon>
          <PlIcon name="minus" />
        </template>
        <template #increase-icon>
          <PlIcon name="plus" />
        </template>
      </PlInputNumber>
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 280px;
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
