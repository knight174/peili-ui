<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const values = ref({
  default: 55,
  success: 72,
  warning: 38,
  destructive: 20,
  info: 64,
  secondary: 48,
});
</script>

<template>
  <div class="demo-stack">
    <PlSlider v-model="values.default" variant="default" size="xs" show-value>
      xs · default
    </PlSlider>
    <PlSlider v-model="values.success" variant="success" size="small" show-value>
      small · success
    </PlSlider>
    <PlSlider v-model="values.warning" variant="warning" show-value>
      default · warning
    </PlSlider>
    <PlSlider v-model="values.destructive" variant="destructive" size="large" show-value>
      large · destructive
    </PlSlider>
    <PlSlider v-model="values.info" variant="info" show-value>
      info
    </PlSlider>
    <PlSlider v-model="values.secondary" variant="secondary" show-value>
      secondary
    </PlSlider>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-inline-size: 480px;
}
</style>
