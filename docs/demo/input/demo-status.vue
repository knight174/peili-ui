<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const email = ref('');
</script>

<template>
  <div class="demo-stack">
    <div class="field">
      <label for="input-status-error" class="field-label">错误状态</label>
      <PlInput
        id="input-status-error"
        model-value="invalid-token"
        status="error"
        aria-describedby="input-status-error-msg"
      />
      <span id="input-status-error-msg" class="msg msg--error">格式不正确，请重新输入</span>
    </div>

    <div class="field">
      <label for="input-status-warning" class="field-label">警告状态</label>
      <PlInput
        id="input-status-warning"
        model-value="weak-pass"
        status="warning"
        aria-describedby="input-status-warning-msg"
      />
      <span id="input-status-warning-msg" class="msg msg--warning">建议包含数字与特殊字符</span>
    </div>

    <div class="field">
      <label for="input-status-success" class="field-label">通过状态</label>
      <PlInput
        id="input-status-success"
        model-value="peili-ui"
        status="success"
        aria-describedby="input-status-success-msg"
      />
      <span id="input-status-success-msg" class="msg msg--success">名称可用</span>
    </div>

    <div class="field">
      <label for="input-status-native" class="field-label">原生校验（失焦后触发）</label>
      <PlInput
        id="input-status-native"
        v-model="email"
        type="email"
        autocomplete="email"
        required
        placeholder="输入非法邮箱后失焦查看效果"
      />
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
