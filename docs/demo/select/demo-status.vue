<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const errorVal = ref<SelectValue>(null);
const warningVal = ref<SelectValue>('beta');
const successVal = ref<SelectValue>('stable');

const options: SelectOption[] = [
  { label: '稳定版（Stable）', value: 'stable' },
  { label: '测试版（Beta）', value: 'beta' },
  { label: '实验版（Canary）', value: 'canary' },
];
</script>

<template>
  <div class="demo-stack">
    <div class="field">
      <label for="select-status-error" class="field-label">错误状态</label>
      <PlSelect
        id="select-status-error"
        v-model="errorVal"
        :options="options"
        status="error"
        placeholder="请选择发布通道"
        aria-describedby="select-status-error-msg"
      />
      <span id="select-status-error-msg" class="msg msg--error">请选择一个发布通道</span>
    </div>

    <div class="field">
      <label for="select-status-warning" class="field-label">警告状态</label>
      <PlSelect
        id="select-status-warning"
        v-model="warningVal"
        :options="options"
        status="warning"
        aria-describedby="select-status-warning-msg"
      />
      <span id="select-status-warning-msg" class="msg msg--warning">测试版可能包含未稳定变更</span>
    </div>

    <div class="field">
      <label for="select-status-success" class="field-label">通过状态</label>
      <PlSelect
        id="select-status-success"
        v-model="successVal"
        :options="options"
        status="success"
        aria-describedby="select-status-success-msg"
      />
      <span id="select-status-success-msg" class="msg msg--success">推荐用于生产环境</span>
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 320px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.msg {
  font-size: 0.75rem;
}

.msg--error {
  color: rgb(var(--pl-destructive));
}

.msg--warning {
  color: rgb(var(--pl-warning));
}

.msg--success {
  color: rgb(var(--pl-success));
}
</style>
