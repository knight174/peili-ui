<script setup lang="ts">
import { ref } from 'vue';
import { PlIcon, PlSwitch } from 'peili-ui';

const textVal = ref(true);
const iconVal = ref(true);
const sideVal = ref(false);
const thumbVal = ref(true);
</script>

<template>
  <div class="demo-stack">
    <PlSwitch
      v-model="textVal"
      checked-text="已开启"
      unchecked-text="已关闭"
      aria-label="文字状态开关"
    />

    <PlSwitch v-model="iconVal" aria-label="图标状态开关">
      <template #checked>
        <PlIcon name="check" />
      </template>
      <template #unchecked>
        <PlIcon name="close" />
      </template>
      轨道内图标提示
    </PlSwitch>

    <PlSwitch v-model="sideVal" aria-label="按月或按年计费">
      <template #prefix>
        按月计费
      </template>
      <template #suffix>
        按年计费（省 20%）
      </template>
    </PlSwitch>

    <PlSwitch v-model="thumbVal" size="large">
      <template #thumb="{ checked }">
        <PlIcon :name="checked ? 'check' : 'close'" />
      </template>
      自定义滑块图标
    </PlSwitch>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-start;
}
</style>
