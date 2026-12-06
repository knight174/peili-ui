<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch } from 'peili-ui';

const errVal = ref(false);
const warnVal = ref(true);
const okVal = ref(true);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlSwitch :model-value="false" disabled>
        禁用（关闭）
      </PlSwitch>
      <PlSwitch :model-value="true" disabled>
        禁用（开启）
      </PlSwitch>
      <PlSwitch :model-value="true" readonly>
        只读（保留焦点）
      </PlSwitch>
    </div>

    <div class="demo-row">
      <PlSwitch
        v-model="errVal"
        status="error"
        aria-describedby="switch-error-hint"
      >
        错误校验态
      </PlSwitch>
      <PlSwitch v-model="warnVal" status="warning">
        警告校验态
      </PlSwitch>
      <PlSwitch v-model="okVal" status="success">
        通过校验态
      </PlSwitch>
    </div>
    <span id="switch-error-hint" class="demo-hint">
      校验状态为 error 时会自动同步 aria-invalid="true"
    </span>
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
  gap: 16px 24px;
  align-items: center;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
