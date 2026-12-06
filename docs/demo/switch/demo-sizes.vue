<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch } from 'peili-ui';

const xsVal = ref(true);
const smallVal = ref(true);
const defaultVal = ref(true);
const largeVal = ref(true);
</script>

<template>
  <div class="demo-row">
    <PlSwitch v-model="xsVal" size="xs">
      超小 xs
    </PlSwitch>
    <PlSwitch v-model="smallVal" size="small">
      小型 small
    </PlSwitch>
    <PlSwitch v-model="defaultVal" size="default">
      默认 default
    </PlSwitch>
    <PlSwitch v-model="largeVal" size="large">
      大型 large
    </PlSwitch>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  align-items: center;
}
</style>
