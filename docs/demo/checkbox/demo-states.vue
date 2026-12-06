<script setup lang="ts">
import { ref } from 'vue';
import { PlCheckbox } from 'peili-ui';

const readonlyVal = ref(true);
const errorVal = ref(false);
const warningVal = ref(true);
const successVal = ref(true);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlCheckbox :model-value="false" disabled>
        禁用（未勾选）
      </PlCheckbox>
      <PlCheckbox :model-value="true" disabled>
        禁用（已勾选）
      </PlCheckbox>
      <PlCheckbox :model-value="false" indeterminate disabled>
        禁用（半选）
      </PlCheckbox>
      <PlCheckbox v-model="readonlyVal" readonly>
        只读（保留焦点）
      </PlCheckbox>
    </div>

    <div class="demo-row">
      <PlCheckbox v-model="errorVal" status="error">
        错误校验状态
      </PlCheckbox>
      <PlCheckbox v-model="warningVal" status="warning">
        警告校验状态
      </PlCheckbox>
      <PlCheckbox v-model="successVal" status="success">
        通过校验状态
      </PlCheckbox>
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  align-items: center;
}
</style>
