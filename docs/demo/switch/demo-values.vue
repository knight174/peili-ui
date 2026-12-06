<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch, type SwitchValue } from 'peili-ui';

const statusText = ref<SwitchValue>('enabled');
const numericFlag = ref<SwitchValue>(0);
</script>

<template>
  <div class="demo-stack">
    <PlSwitch
      v-model="statusText"
      checked-value="enabled"
      unchecked-value="disabled"
    >
      服务状态（字符串值）
    </PlSwitch>
    <span class="demo-hint">当前值：{{ JSON.stringify(statusText) }}</span>

    <PlSwitch
      v-model="numericFlag"
      :checked-value="1"
      :unchecked-value="0"
    >
      灰度开关（数值 1 / 0）
    </PlSwitch>
    <span class="demo-hint">当前值：{{ numericFlag }}</span>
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
  margin-bottom: 6px;
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
