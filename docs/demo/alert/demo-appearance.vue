<script setup lang="ts">
import { ref } from 'vue';
import { PlAlert, PlButton } from 'peili-ui';
import type { AlertAppearance } from 'peili-ui';

const appearance = ref<AlertAppearance>('soft');
const appearances: { value: AlertAppearance; label: string }[] = [
  { value: 'soft', label: 'Soft 柔和浅底' },
  { value: 'outline', label: 'Outline 描边' },
  { value: 'accent', label: 'Accent 左侧色条' },
  { value: 'solid', label: 'Solid 实色填充' },
];
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton
        v-for="item in appearances"
        :key="item.value"
        size="small"
        :variant="appearance === item.value ? 'default' : 'outline'"
        @click="appearance = item.value"
      >
        {{ item.label }}
      </PlButton>
    </div>

    <PlAlert
      variant="primary"
      :appearance="appearance"
      title="当前风格预览（Primary）"
      description="所有视觉层级均由语义 token 驱动，自动适配亮色与暗色主题。"
    />
    <PlAlert
      variant="success"
      :appearance="appearance"
      title="当前风格预览（Success）"
      description="可根据页面信息密度在柔和浅底、描边、强调色条与实色填充之间切换。"
    />
    <PlAlert
      variant="warning"
      :appearance="appearance"
      banner
      center
      title="通栏横幅模式（banner + center）"
      description="去除圆角与左右边框，适合置于页面或卡片顶部作为公告横幅。"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
