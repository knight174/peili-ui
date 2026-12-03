<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog } from 'peili-ui';

const visible = ref(false);
</script>

<template>
  <div>
    <PlButton @click="visible = true">
      打开对话框
    </PlButton>
    <PlDialog v-model="visible" title="操作提示" width="420px">
      <p style="margin: 0">
        这是一个基于 Overlay 的模态对话框，支持 Esc 键与点击遮罩关闭。
      </p>
      <template #footer>
        <PlButton variant="secondary" @click="visible = false">
          取消
        </PlButton>
        <PlButton @click="visible = false">
          确定
        </PlButton>
      </template>
    </PlDialog>
  </div>
</template>
