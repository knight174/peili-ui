<script setup lang="ts">
import { ref } from 'vue';
import { PlAlert, PlButton, PlIcon } from 'peili-ui';

const feedback = ref('点击操作按钮查看状态变化');
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      variant="warning"
      appearance="accent"
      title="API 密钥即将过期"
      description="当前凭证将在 3 天后失效，建议尽快轮换以避免服务中断。"
      :action="{
        label: '立即轮换',
        variant: 'primary',
        onClick: () => {
          feedback = '已触发「立即轮换」凭证操作';
        },
      }"
    />

    <PlAlert variant="primary" closable>
      <template #prefix>
        <PlIcon name="bell" decorative />
      </template>

      <template #title>
        自定义插槽扩展
      </template>

      通过 <code>#prefix</code>、<code>#title</code>、<code>#default</code>、
      <code>#suffix</code> 与 <code>#close</code> 灵活组合内容。

      <template #suffix="{ close }">
        <PlButton
          size="xs"
          variant="outline"
          @click="
            feedback = '已通过 #suffix 插槽确认';
            close('action');
          "
        >
          知道了
        </PlButton>
      </template>
    </PlAlert>

    <span class="demo-hint">{{ feedback }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
