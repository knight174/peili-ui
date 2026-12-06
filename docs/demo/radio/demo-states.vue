<script setup lang="ts">
import { ref } from 'vue';
import { PlRadio, PlRadioGroup, type RadioValue } from 'peili-ui';

const readonlyVal = ref<RadioValue>('a');
const statusVal = ref<RadioValue>('warning');
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlRadio model-value="x" value="a" disabled>
        禁用（未选中）
      </PlRadio>
      <PlRadio model-value="a" value="a" disabled>
        禁用（已选中）
      </PlRadio>
      <PlRadioGroup v-model="readonlyVal" readonly aria-label="只读单选组">
        <PlRadio value="a">
          只读选中项
        </PlRadio>
        <PlRadio value="b">
          只读未选项
        </PlRadio>
      </PlRadioGroup>
    </div>

    <PlRadioGroup v-model="statusVal" aria-label="校验状态示例">
      <PlRadio value="error" status="error">
        错误校验状态
      </PlRadio>
      <PlRadio value="warning" status="warning">
        警告校验状态
      </PlRadio>
      <PlRadio value="success" status="success">
        通过校验状态
      </PlRadio>
    </PlRadioGroup>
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
