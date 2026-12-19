<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const errorValue = ref<number | null>(null);
const warningValue = ref<number | null>(8);
const successValue = ref<number | null>(10);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <label for="input-number-error" class="demo-label">错误</label>
      <PlInputNumber
        id="input-number-error"
        v-model="errorValue"
        status="error"
        required
        aria-describedby="input-number-error-tip"
        placeholder="必填"
      />
      <span id="input-number-error-tip" class="demo-hint demo-hint--error">请填写数量</span>
    </div>
    <div class="demo-field">
      <label for="input-number-warning" class="demo-label">警告</label>
      <PlInputNumber
        id="input-number-warning"
        v-model="warningValue"
        status="warning"
        :max="10"
      />
    </div>
    <div class="demo-field">
      <label for="input-number-success" class="demo-label">成功</label>
      <PlInputNumber
        id="input-number-success"
        v-model="successValue"
        status="success"
      />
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

.demo-hint--error {
  color: rgb(var(--pl-destructive));
}
</style>
