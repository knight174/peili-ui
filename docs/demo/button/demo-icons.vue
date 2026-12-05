<script setup lang="ts">
import { PlButton, PlIcon } from 'peili-ui';
</script>

<template>
  <div class="demo-icons">
    <div class="btns">
      <PlButton>
        <template #prefix>
          <PlIcon name="plus" />
        </template>
        新建项目
      </PlButton>
      <PlButton variant="secondary">
        下一步
        <template #suffix>
          <PlIcon name="arrow-right" />
        </template>
      </PlButton>
    </div>

    <div class="btns">
      <PlButton icon size="xs" variant="outline" aria-label="添加">
        <PlIcon name="plus" />
      </PlButton>
      <PlButton icon size="small" variant="outline" aria-label="添加">
        <PlIcon name="plus" />
      </PlButton>
      <PlButton icon variant="secondary" aria-label="搜索">
        <PlIcon name="search" />
      </PlButton>
      <PlButton icon size="large" variant="ghost" aria-label="关闭">
        <PlIcon name="close" />
      </PlButton>
    </div>
  </div>
</template>

<style scoped>
.demo-icons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
