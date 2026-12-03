<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDrawer, type DrawerDirection } from 'peili-ui';

const visible = ref(false);
const direction = ref<DrawerDirection>('rtl');

function open(dir: DrawerDirection) {
  direction.value = dir;
  visible.value = true;
}
</script>

<template>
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

    <PlDrawer v-model="visible" :direction="direction" title="抽屉方向" size="320px">
      <p style="margin: 0">
        当前滑出方向：<code>{{ direction }}</code>
      </p>
      <template #footer>
        <PlButton variant="secondary" @click="visible = false">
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
  gap: 12px;
}
</style>
