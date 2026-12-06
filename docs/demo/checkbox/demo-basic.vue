<script setup lang="ts">
import { ref } from 'vue';
import { PlCheckbox } from 'peili-ui';

const agreed = ref(true);
const remember = ref(false);
const marketing = ref(false);
</script>

<template>
  <div class="demo-stack">
    <PlCheckbox v-model="agreed" name="agreed">
      我已阅读并同意服务条款
    </PlCheckbox>

    <PlCheckbox v-model="marketing" name="marketing">
      接收产品更新邮件
      <template #description>
        每月最多发送一次版本发布与功能说明，随时可退订。
      </template>
    </PlCheckbox>

    <div class="demo-row">
      <PlCheckbox id="checkbox-remember" v-model="remember" name="remember" />
      <label for="checkbox-remember" class="demo-label">
        7 天内免登录（外部 label 关联）
      </label>
    </div>

    <span class="demo-hint">
      当前状态：服务条款 {{ agreed ? '已勾选' : '未勾选' }} · 邮件
      {{ marketing ? '已订阅' : '未订阅' }} · 免登录 {{ remember ? '已开启' : '未开启' }}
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
