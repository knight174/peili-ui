<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch } from 'peili-ui';

const notify = ref(true);
const autoSave = ref(false);
</script>

<template>
  <div class="demo-stack">
    <PlSwitch v-model="notify" name="notify">
      接收系统通知
    </PlSwitch>

    <div class="demo-row">
      <PlSwitch id="switch-auto-save" v-model="autoSave" name="autoSave" />
      <label for="switch-auto-save" class="demo-label">
        自动保存草稿（外部 label 关联）
      </label>
    </div>

    <span class="demo-hint">
      当前状态：通知 {{ notify ? '已开启' : '已关闭' }} · 自动保存 {{ autoSave ? '已开启' : '已关闭' }}
    </span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-row {
  display: inline-flex;
  gap: 8px;
  align-items: center;
}

.demo-label {
  font-size: 0.875rem;
  color: rgb(var(--pl-foreground));
  cursor: pointer;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
