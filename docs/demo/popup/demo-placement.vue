<script setup lang="ts">
import { PlButton, PlPopup } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlPopup trigger="click" placement="top" show-arrow>
      <template #reference>
        <PlButton variant="outline">
          Top
        </PlButton>
      </template>
      <template #content>
        <div class="panel">
          上方弹出
        </div>
      </template>
    </PlPopup>

    <PlPopup trigger="click" placement="bottom" show-arrow>
      <template #reference>
        <PlButton variant="outline">
          Bottom
        </PlButton>
      </template>
      <template #content>
        <div class="panel">
          下方弹出
        </div>
      </template>
    </PlPopup>

    <PlPopup trigger="click" placement="left" show-arrow>
      <template #reference>
        <PlButton variant="outline">
          Left
        </PlButton>
      </template>
      <template #content>
        <div class="panel">
          左侧弹出
        </div>
      </template>
    </PlPopup>

    <PlPopup trigger="click" placement="right" show-arrow>
      <template #reference>
        <PlButton variant="outline">
          Right
        </PlButton>
      </template>
      <template #content>
        <div class="panel">
          右侧弹出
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
  padding: 10px 12px;
  white-space: nowrap;
}
</style>
