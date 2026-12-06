<script setup lang="ts">
import { ref } from 'vue';
import { PlRadio, PlRadioGroup, type RadioValue } from 'peili-ui';

const plan = ref<RadioValue>('pro');
</script>

<template>
  <div class="demo-stack">
    <PlRadioGroup v-model="plan" name="billing-plan" aria-label="套餐选择">
      <PlRadio value="free">
        免费版
      </PlRadio>
      <PlRadio value="pro">
        专业版
      </PlRadio>
      <PlRadio value="enterprise">
        企业版
      </PlRadio>
    </PlRadioGroup>

    <span class="demo-hint">当前选中套餐：{{ plan }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
