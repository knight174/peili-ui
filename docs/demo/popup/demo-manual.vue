<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlPopup } from 'peili-ui';

const visible = ref(false);
</script>

<template>
  <PlPopup v-model:visible="visible" trigger="manual" placement="bottom-start">
    <template #reference>
      <PlButton variant="secondary" @click="visible = !visible">
        {{ visible ? '关闭弹出层' : '手动打开弹出层' }}
      </PlButton>
    </template>
    <template #content>
      <div class="panel">
        <p class="panel-text">
          通过 v-model:visible 与 trigger="manual" 精确控制显隐。
        </p>
        <PlButton variant="outline" @click="visible = false">
          知道了
        </PlButton>
      </div>
    </template>
  </PlPopup>
</template>

<style scoped>
.panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
  max-width: 240px;
  padding: 12px;
}

.panel-text {
  margin: 0;
  font-size: 13px;
}
</style>
