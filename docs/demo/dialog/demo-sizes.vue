<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog, type DialogScrollBehavior, type DialogSize } from 'peili-ui';

const visible = ref(false);
const currentSize = ref<DialogSize>('default');
const currentFullscreen = ref(false);
const currentAlignCenter = ref(true);
const currentScroll = ref<DialogScrollBehavior>('inside');
const currentDivider = ref(false);
const showLongContent = ref(false);
const currentTitle = ref('默认尺寸（default）');

const paragraphs = Array.from(
  { length: 12 },
  (_, idx) => `第 ${idx + 1} 段示例条款：PeiliUI 对话框默认使用头部与底部固定、主体区域内部滚动布局，并通过 overscroll-behavior: contain 阻止滚动穿透至底层页面。`,
);

function openSize(size: DialogSize, label: string) {
  currentSize.value = size;
  currentFullscreen.value = false;
  currentAlignCenter.value = true;
  currentScroll.value = 'inside';
  currentDivider.value = false;
  showLongContent.value = false;
  currentTitle.value = label;
  visible.value = true;
}

function openLayout(opts: {
  title: string;
  fullscreen?: boolean;
  alignCenter?: boolean;
  scrollBehavior?: DialogScrollBehavior;
  divider?: boolean;
  longContent?: boolean;
}) {
  currentSize.value = 'default';
  currentFullscreen.value = opts.fullscreen ?? false;
  currentAlignCenter.value = opts.alignCenter ?? true;
  currentScroll.value = opts.scrollBehavior ?? 'inside';
  currentDivider.value = opts.divider ?? false;
  showLongContent.value = opts.longContent ?? false;
  currentTitle.value = opts.title;
  visible.value = true;
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton size="small" variant="outline" @click="openSize('xs', '超小尺寸（xs）')">
        xs (360px)
      </PlButton>
      <PlButton size="small" variant="outline" @click="openSize('small', '小尺寸（small）')">
        small (440px)
      </PlButton>
      <PlButton size="small" variant="outline" @click="openSize('default', '默认尺寸（default）')">
        default (520px)
      </PlButton>
      <PlButton size="small" variant="outline" @click="openSize('large', '大尺寸（large）')">
        large (680px)
      </PlButton>
    </div>

    <div class="demo-row">
      <PlButton
        size="small"
        variant="secondary"
        @click="openLayout({ title: '顶部偏移（alignCenter=false）', alignCenter: false })"
      >
        顶部偏移
      </PlButton>
      <PlButton
        size="small"
        variant="secondary"
        @click="openLayout({
          title: '内部滚动 + 分割线',
          scrollBehavior: 'inside',
          divider: true,
          longContent: true,
        })"
      >
        长内容内部滚动
      </PlButton>
      <PlButton
        size="small"
        variant="secondary"
        @click="openLayout({
          title: '整窗随遮罩滚动（outside）',
          scrollBehavior: 'outside',
          divider: true,
          longContent: true,
        })"
      >
        长内容外部滚动
      </PlButton>
      <PlButton
        size="small"
        variant="secondary"
        @click="openLayout({
          title: '全屏对话框（fullscreen）',
          fullscreen: true,
          divider: true,
          longContent: true,
        })"
      >
        全屏模式
      </PlButton>
    </div>

    <PlDialog
      v-model="visible"
      :title="currentTitle"
      :size="currentSize"
      :fullscreen="currentFullscreen"
      :align-center="currentAlignCenter"
      :scroll-behavior="currentScroll"
      :divider="currentDivider"
      top="10vh"
    >
      <template v-if="showLongContent">
        <p v-for="(line, index) in paragraphs" :key="index" class="demo-paragraph">
          {{ line }}
        </p>
      </template>
      <p v-else class="demo-text">
        尺寸修饰符通过组件 CSS 变量统一控制默认宽度、内外间距、字号与关闭按钮热区大小，同时支持显式传入 width / max-width 覆盖。
      </p>
      <template #footer="{ close }">
        <PlButton variant="secondary" @click="close">
          关闭
        </PlButton>
        <PlButton @click="close">
          确定
        </PlButton>
      </template>
    </PlDialog>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.demo-text {
  margin: 0;
}

.demo-paragraph {
  margin: 0 0 12px;
}

.demo-paragraph:last-child {
  margin-bottom: 0;
}
</style>
