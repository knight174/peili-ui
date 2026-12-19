<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const brightness = ref(70);
const depth = ref(40);
</script>

<template>
  <div class="demo-row">
    <PlSlider
      v-model="brightness"
      vertical
      :height="180"
      :block="false"
      show-value
      :format="(val) => `${val}%`"
    >
      亮度
    </PlSlider>

    <PlSlider
      v-model="depth"
      vertical
      reverse
      :height="180"
      :block="false"
      variant="info"
      show-value
    >
      反转
    </PlSlider>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: flex-start;
  padding-block: 8px;
}
</style>
