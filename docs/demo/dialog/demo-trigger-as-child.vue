<script setup lang="ts">
import { PlButton, PlButtonGroup, PlDialog, PlIcon } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlButtonGroup variant="outline" aria-label="文档快捷操作">
      <PlDialog
        title="文档信息"
        description="非受控模式下通过 #trigger 与 as-child 直接透传触发器。"
        size="xs"
        as-child
      >
        <template #trigger>
          <PlButton icon aria-label="查看文档信息">
            <PlIcon name="info" :size="16" />
          </PlButton>
        </template>
        <p class="demo-text">
          当前文档共 1,280 字，最近更新于 5 分钟前。
        </p>
        <template #footer="{ close }">
          <PlButton size="small" @click="close">
            知道了
          </PlButton>
        </template>
      </PlDialog>

      <PlDialog
        title="分享链接"
        size="small"
        as-child
      >
        <template #trigger>
          <PlButton>分享</PlButton>
        </template>
        <p class="demo-text">
          已生成团队内部只读访问链接，任何协作成员均可在浏览器打开预览。
        </p>
        <template #footer="{ close }">
          <PlButton variant="secondary" size="small" @click="close">
            关闭
          </PlButton>
          <PlButton size="small" @click="close">
            复制链接
          </PlButton>
        </template>
      </PlDialog>

      <PlDialog
        title="归档文档"
        disabled
        as-child
      >
        <template #trigger>
          <PlButton disabled>
            归档（禁用）
          </PlButton>
        </template>
        <p class="demo-text">
          禁用状态下点击触发器不会打开对话框。
        </p>
      </PlDialog>
    </PlButtonGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-text {
  margin: 0;
}
</style>
