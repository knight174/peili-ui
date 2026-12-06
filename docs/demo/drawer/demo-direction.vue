<script setup lang="ts">
import { ref } from 'vue';
import {
  PlButton,
  PlDrawer,
  type DrawerCloseReason,
  type DrawerDirection,
} from 'peili-ui';

const visible = ref(false);
const direction = ref<DrawerDirection>('rtl');
const lastReason = ref('');

const directionLabels = {
  rtl: '右侧（rtl）',
  ltr: '左侧（ltr）',
  ttb: '顶部（ttb）',
  btt: '底部（btt）',
} as const;

function open(dir: DrawerDirection) {
  direction.value = dir;
  visible.value = true;
}

function onClose(reason: DrawerCloseReason) {
  lastReason.value = reason;
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton @click="open('rtl')">
        右侧（rtl）
      </PlButton>
      <PlButton variant="secondary" @click="open('ltr')">
        左侧（ltr）
      </PlButton>
      <PlButton variant="secondary" @click="open('ttb')">
        顶部（ttb）
      </PlButton>
      <PlButton variant="secondary" @click="open('btt')">
        底部（btt）
      </PlButton>
    </div>

    <p v-if="lastReason" class="demo-status">
      最近一次关闭方式：<code>{{ lastReason }}</code>
    </p>

    <PlDrawer
      v-model="visible"
      :direction="direction"
      title="抽屉方向"
      :description="`当前滑出方向：${directionLabels[direction]}`"
      size="small"
      @close="onClose"
    >
      <p class="demo-text">
        支持四个方向平滑滑入与滑出，按 Escape 键或点击遮罩层即可关闭，关闭后焦点自动归还至触发按钮。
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
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-text {
  margin: 0;
}
</style>
