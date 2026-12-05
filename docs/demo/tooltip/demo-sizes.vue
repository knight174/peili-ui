<script setup lang="ts">
import { PlButton, PlTooltip } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlTooltip content="超小尺寸提示" size="xs">
      <PlButton variant="secondary" size="xs">
        xs
      </PlButton>
    </PlTooltip>
    <PlTooltip content="紧凑尺寸提示" size="small">
      <PlButton variant="secondary" size="small">
        small
      </PlButton>
    </PlTooltip>
    <PlTooltip content="默认尺寸提示" size="default">
      <PlButton variant="secondary">
        default
      </PlButton>
    </PlTooltip>
    <PlTooltip content="大号尺寸提示，适合较长说明文案" size="large">
      <PlButton variant="secondary" size="large">
        large
      </PlButton>
    </PlTooltip>
    <PlTooltip content="隐藏指示箭头" :show-arrow="false">
      <PlButton variant="outline">
        无箭头
      </PlButton>
    </PlTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
