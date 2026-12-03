<script setup lang="ts">
import { PlButton, PlPopup } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlPopup trigger="click" placement="bottom-start">
      <template #reference>
        <PlButton>
          Click 触发
        </PlButton>
      </template>
      <template #content>
        <div class="panel">
          点击触发的非受控 Popup 内容
        </div>
      </template>
    </PlPopup>

    <PlPopup trigger="hover" placement="top" show-arrow>
      <template #reference>
        <PlButton variant="secondary">
          Hover 触发（带箭头）
        </PlButton>
      </template>
      <template #content>
        <div class="panel">
          悬停展示，移出自动关闭
        </div>
      </template>
    </PlPopup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.panel {
  padding: 12px;
  white-space: nowrap;
}
</style>
