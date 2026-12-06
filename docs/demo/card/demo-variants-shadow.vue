<script setup lang="ts">
import { PlCard, PlCardGroup } from 'peili-ui';
</script>

<template>
  <PlCardGroup :columns="3" size="small" align-rows>
    <PlCard title="Default" subtitle="默认卡片背景">
      使用语义卡片背景与标准描边。
    </PlCard>
    <PlCard variant="secondary" title="Secondary" subtitle="次要浅底样式">
      适合用于分组展示辅助说明信息。
    </PlCard>
    <PlCard variant="primary" title="Primary" subtitle="主色语义强调">
      突出关键指标或推荐套餐卡片。
    </PlCard>
    <PlCard shadow="always" title="常驻阴影" subtitle="shadow = always">
      自动适配亮暗双主题层级阴影。
    </PlCard>
    <PlCard shadow="hover" hoverable title="悬停阴影" subtitle="shadow = hover">
      鼠标移入时显现浮起阴影与边框高亮。
    </PlCard>
    <PlCard variant="outline" title="描边样式" subtitle="variant = outline">
      透明背景配合语义边框，适合嵌套场景。
    </PlCard>
  </PlCardGroup>
</template>
