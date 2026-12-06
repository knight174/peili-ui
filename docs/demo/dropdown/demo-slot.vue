<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDropdown, type DropdownOption } from 'peili-ui';

const actionLog = ref('等待操作');

const options: DropdownOption[] = [
  { label: '个人资料', value: 'profile', icon: 'user' },
  { label: '通知提醒', value: 'notifications', icon: 'bell' },
  { label: '账号设置', value: 'settings', icon: 'settings' },
];

function onCommand(value: string | number) {
  actionLog.value = `已点击：${value}`;
}
</script>

<template>
  <div class="demo-row">
    <PlDropdown :options="options" :width="240" @command="onCommand">
      <PlButton variant="outline">
        账号菜单
      </PlButton>

      <template #header>
        <div class="account-header">
          <div class="account-name">
            林知遥
          </div>
          <div class="account-email">
            zhiyao@peili.design
          </div>
        </div>
      </template>

      <template #suffix="{ option }">
        <span v-if="option.value === 'notifications'" class="badge">3</span>
      </template>

      <template #footer="{ close }">
        <div class="account-footer">
          <PlButton
            size="xs"
            variant="ghost"
            block
            @click="actionLog = '已退出登录'; close()"
          >
            退出登录
          </PlButton>
        </div>
      </template>
    </PlDropdown>
    <span class="demo-hint">{{ actionLog }}</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.account-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.account-name {
  font-size: 13px;
  font-weight: 600;
  color: rgb(var(--pl-popover-foreground));
}

.account-email {
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
}

.account-footer {
  display: flex;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  font-size: 11px;
  font-weight: 600;
  color: rgb(var(--pl-primary-foreground));
  background-color: rgb(var(--pl-primary));
  border-radius: 9999px;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
