<script setup lang="ts">
import { PlButton, PlButtonGroup, PlPopover } from 'peili-ui';
</script>

<template>
  <PlButtonGroup variant="outline" aria-label="文档快捷面板">
    <PlPopover title="文档信息" content="字数：1,248 字 · 预计阅读 4 分钟。" as-child>
      <PlButton icon aria-label="文档信息">
        <strong>i</strong>
      </PlButton>
    </PlPopover>
    <PlPopover title="协作成员" content="当前有 3 位成员在线编辑此文档。" as-child>
      <PlButton>成员</PlButton>
    </PlPopover>
    <PlPopover title="分享设置" content="仅团队内部可见，可生成只读链接。" as-child show-close>
      <PlButton>分享</PlButton>
    </PlPopover>
  </PlButtonGroup>
</template>
