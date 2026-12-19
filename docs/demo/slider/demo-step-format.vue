<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const ratio = ref(0.35);
const temperature = ref(22);
</script>

<template>
  <div class="demo-stack">
    <PlSlider
      v-model="ratio"
      :min="0"
      :max="1"
      :step="0.05"
      show-value
      :format="(val) => `${Math.round(val * 100)}%`"
    >
      完成度
    </PlSlider>

    <PlSlider
      v-model="temperature"
      :min="16"
      :max="30"
      :step="0.5"
      show-value
      :format="(val) => `${val.toFixed(1)}℃`"
    >
      目标温度
    </PlSlider>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-inline-size: 420px;
}
</style>
