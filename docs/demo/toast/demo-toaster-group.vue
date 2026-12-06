<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlToaster, useToast } from 'peili-ui';

const { toast, clear } = useToast('demo-group');
const seq = ref(0);

function pushInherited() {
  seq.value += 1;
  toast({
    title: `工作区消息 #${seq.value}`,
    description: '继承自 PlToaster 的 small 尺寸、primary 变体与进度条配置。',
  });
}

function pushOverride() {
  seq.value += 1;
  toast({
    title: `高优先级告警 #${seq.value}`,
    description: '子项显式覆盖为 destructive 变体与 assertive 播报。',
    variant: 'destructive',
    priority: 'assertive',
  });
}
</script>

<template>
  <div class="demo-row">
    <PlButton @click="pushInherited">
      发送继承样式通知（最多 3 条）
    </PlButton>
    <PlButton variant="outline" @click="pushOverride">
      发送子项覆盖通知
    </PlButton>
    <PlButton variant="ghost" @click="clear()">
      清空该容器
    </PlButton>
  </div>

  <PlToaster
    toaster-id="demo-group"
    placement="bottom-start"
    label="工作区通知"
    variant="primary"
    size="small"
    :max="3"
    :duration="5000"
    show-progress
  />
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
