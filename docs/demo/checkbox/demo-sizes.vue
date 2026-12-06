<script setup lang="ts">
import { ref } from 'vue';
import { PlCheckbox } from 'peili-ui';

const xs = ref(true);
const small = ref(true);
const medium = ref(true);
const large = ref(true);
</script>

<template>
  <div class="demo-row">
    <PlCheckbox v-model="xs" size="xs">
      超小 xs
    </PlCheckbox>
    <PlCheckbox v-model="small" size="small">
      小型 small
    </PlCheckbox>
    <PlCheckbox v-model="medium" size="default">
      默认 default
    </PlCheckbox>
    <PlCheckbox v-model="large" size="large">
      大型 large
    </PlCheckbox>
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
