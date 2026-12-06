<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDrawer, type DrawerSize } from 'peili-ui';

const visible = ref(false);
const currentSize = ref<DrawerSize>('default');
const currentMaxSize = ref<string | undefined>(undefined);
const fullscreen = ref(false);
const divider = ref(true);
const heading = ref('默认尺寸（default）');

function openPreset(size: DrawerSize, label: string, opts?: {
  maxSize?: string;
  fullscreen?: boolean;
  divider?: boolean;
}) {
  currentSize.value = size;
  currentMaxSize.value = opts?.maxSize;
  fullscreen.value = opts?.fullscreen ?? false;
  divider.value = opts?.divider ?? true;
  heading.value = label;
  visible.value = true;
}
</script>

<template>
  <div class="demo-row">
    <PlButton variant="outline" size="small" @click="openPreset('xs', '超小尺寸（xs / 280px）')">
      xs
    </PlButton>
    <PlButton variant="outline" size="small" @click="openPreset('small', '小尺寸（small / 340px）')">
      small
    </PlButton>
    <PlButton
      variant="outline"
      size="small"
      @click="openPreset('default', '默认尺寸（default / 400px）')"
    >
      default
    </PlButton>
    <PlButton variant="outline" size="small" @click="openPreset('large', '大尺寸（large / 560px）')">
      large
    </PlButton>
    <PlButton
      variant="outline"
      size="small"
      @click="openPreset('50%', '百分比 + max-size（50%，最大 640px）', { maxSize: '640px' })"
    >
      自定义 50%
    </PlButton>
    <PlButton
      variant="outline"
      size="small"
      @click="openPreset('default', '无分割线布局（divider=false）', { divider: false })"
    >
      无分割线
    </PlButton>
    <PlButton
      variant="outline"
      size="small"
      @click="openPreset('default', '全屏抽屉（fullscreen）', { fullscreen: true })"
    >
      全屏
    </PlButton>

    <PlDrawer
      v-model="visible"
      :title="heading"
      :size="currentSize"
      :max-size="currentMaxSize"
      :fullscreen="fullscreen"
      :divider="divider"
    >
      <p class="demo-text">
        预设尺寸同时调整抽屉宽度/高度、内边距与标题字号；传入数字或 CSS 长度值时直接覆盖抽屉尺寸，并可通过
        <code>max-size</code> 限制上限。
      </p>
      <template #footer="{ close }">
        <PlButton variant="secondary" @click="close">
          关闭
        </PlButton>
      </template>
    </PlDrawer>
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
