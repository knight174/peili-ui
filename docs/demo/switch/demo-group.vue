<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch, PlSwitchGroup, type SwitchValue } from 'peili-ui';

const channels = ref<SwitchValue[]>(['email', 'push']);
const settings = ref<SwitchValue[]>(['auto-update']);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-section">
      <div class="demo-title">
        通知渠道（水平开关组 + 数组 v-model）
      </div>
      <PlSwitchGroup
        v-model="channels"
        size="small"
        variant="success"
        aria-label="通知渠道"
      >
        <PlSwitch value="email">
          邮件通知
        </PlSwitch>
        <PlSwitch value="push">
          站内推送
        </PlSwitch>
        <PlSwitch value="sms" variant="warning">
          短信提醒（子项覆盖变体）
        </PlSwitch>
      </PlSwitchGroup>
      <span class="demo-hint">已开启：{{ channels.join('、') || '无' }}</span>
    </div>

    <div class="demo-card">
      <div class="demo-title">
        系统偏好设置（垂直通栏 + 标签前置）
      </div>
      <PlSwitchGroup
        v-model="settings"
        orientation="vertical"
        label-placement="start"
        block
        aria-label="系统偏好设置"
      >
        <PlSwitch value="auto-update">
          自动检查更新
        </PlSwitch>
        <PlSwitch value="analytics">
          发送匿名使用统计
        </PlSwitch>
        <PlSwitch value="beta" disabled>
          加入抢先体验（已禁用）
        </PlSwitch>
      </PlSwitchGroup>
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
  max-width: 380px;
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
