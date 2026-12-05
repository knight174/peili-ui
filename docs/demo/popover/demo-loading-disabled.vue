<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { PlButton, PlPopover } from 'peili-ui';

const loading = ref(false);
const disabled = ref(true);
const detailText = ref('');
let timer: number | undefined;

function onVisibleChange(visible: boolean) {
  if (timer) {
    window.clearTimeout(timer);
    timer = undefined;
  }
  if (!visible) {
    return;
  }
  loading.value = true;
  detailText.value = '';
  timer = window.setTimeout(() => {
    loading.value = false;
    detailText.value = '最近同步于 2 分钟前，共 18 条记录可用。';
  }, 800);
}

onBeforeUnmount(() => {
  if (timer) {
    window.clearTimeout(timer);
  }
});
</script>

<template>
  <div class="demo-row">
    <PlPopover
      title="同步详情"
      :loading="loading"
      :content="detailText"
      show-close
      @visible-change="onVisibleChange"
    >
      <PlButton>查看异步详情</PlButton>
    </PlPopover>

    <PlPopover
      title="禁用状态"
      content="启用后可以展开查看卡片内容。"
      :disabled="disabled"
    >
      <PlButton variant="secondary">
        {{ disabled ? '卡片已禁用' : '点击展开' }}
      </PlButton>
    </PlPopover>

    <PlButton variant="outline" size="small" @click="disabled = !disabled">
      {{ disabled ? '启用卡片' : '禁用卡片' }}
    </PlButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
