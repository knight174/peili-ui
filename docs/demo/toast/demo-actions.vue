<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlToaster, useToast } from 'peili-ui';

const { toast } = useToast('demo-actions');
const lastAction = ref('尚未触发操作');

function showUndoToast() {
  toast({
    variant: 'warning',
    title: '文档已移至回收站',
    description: '可在 30 天内随时恢复，或立即撤销本次删除。',
    duration: 6000,
    showProgress: true,
    action: {
      label: '撤销',
      variant: 'primary',
      onClick: () => {
        lastAction.value = '已执行「撤销」操作并恢复文档';
      },
    },
  });
}

function showLinkToast() {
  toast.info({
    title: '构建报告已生成',
    description: '包含本次静态检查与产物大小详情。',
    action: {
      label: '打开报告',
      href: 'https://github.com/Knight174/peili-ui',
      target: '_blank',
      variant: 'ghost',
      closeOnClick: false,
      onClick: () => {
        lastAction.value = '已打开外部构建报告（自动附带 rel="noopener noreferrer"）';
      },
    },
  });
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton @click="showUndoToast">
        带撤销按钮的通知
      </PlButton>
      <PlButton variant="outline" @click="showLinkToast">
        带外部链接的通知
      </PlButton>
    </div>

    <span class="demo-hint">最近交互记录：{{ lastAction }}</span>
  </div>

  <PlToaster toaster-id="demo-actions" />
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
