<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog, type DialogCloseReason } from 'peili-ui';

const visible = ref(false);
const lastStatus = ref('尚未打开');

function onClose(reason: DialogCloseReason) {
  const reasonMap: { [key in DialogCloseReason]: string } = {
    'close-button': '点击关闭按钮',
    modal: '点击遮罩层',
    escape: '按下 Escape 键',
    action: '点击操作按钮',
  };
  lastStatus.value = `最近关闭方式：${reasonMap[reason]}`;
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton @click="visible = true">
        打开对话框
      </PlButton>
      <span class="demo-status">{{ lastStatus }}</span>
    </div>

    <PlDialog
      v-model="visible"
      title="发布新版本"
      description="本次构建将同步更新文档站与组件产物。"
      @close="onClose"
    >
      <p class="demo-text">
        这是一个基于 Overlay 的模态对话框，支持 Escape 键、点击遮罩关闭以及焦点陷阱与焦点自动归还。
      </p>
      <template #footer="{ close }">
        <PlButton variant="secondary" @click="close">
          取消
        </PlButton>
        <PlButton @click="close">
          确认发布
        </PlButton>
      </template>
    </PlDialog>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-status {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-text {
  margin: 0;
}
</style>
