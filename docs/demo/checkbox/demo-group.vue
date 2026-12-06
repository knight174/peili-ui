<script setup lang="ts">
import { ref } from 'vue';
import { PlCheckbox, PlCheckboxGroup, type CheckboxValue } from 'peili-ui';

const tags = ref<CheckboxValue[]>(['vue', 'ts']);
const notifications = ref<CheckboxValue[]>(['security']);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-section">
      <div class="demo-title">
        技术栈偏好（限制最少选 1 项、最多选 2 项）
      </div>
      <PlCheckboxGroup
        v-model="tags"
        name="skills"
        :min="1"
        :max="2"
        variant="success"
        aria-label="技术栈偏好"
      >
        <PlCheckbox value="vue">
          Vue 3
        </PlCheckbox>
        <PlCheckbox value="ts">
          TypeScript
        </PlCheckbox>
        <PlCheckbox value="css">
          CSS
        </PlCheckbox>
        <PlCheckbox value="vite" variant="warning">
          Vite（子项覆盖变体）
        </PlCheckbox>
      </PlCheckboxGroup>
      <span class="demo-hint">当前已选（1~2 项）：{{ tags.join('、') }}</span>
    </div>

    <div class="demo-card">
      <div class="demo-title">
        通知订阅（垂直通栏 + 标签前置）
      </div>
      <PlCheckboxGroup
        v-model="notifications"
        orientation="vertical"
        label-placement="start"
        block
        aria-label="通知订阅"
      >
        <PlCheckbox value="security">
          安全告警
          <template #description>
            异常登录或权限变更时立即发送通知
          </template>
        </PlCheckbox>
        <PlCheckbox value="weekly">
          每周摘要
          <template #description>
            每周一上午汇总工作区动态
          </template>
        </PlCheckbox>
        <PlCheckbox value="promo" disabled>
          营销活动（已禁用）
        </PlCheckbox>
      </PlCheckboxGroup>
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.demo-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
  padding: 16px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.demo-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
