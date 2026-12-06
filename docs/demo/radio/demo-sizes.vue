<script setup lang="ts">
import { ref } from 'vue';
import { PlRadio, PlRadioGroup, type RadioValue } from 'peili-ui';

const val = ref<RadioValue>('default');
</script>

<template>
  <PlRadioGroup v-model="val" aria-label="尺寸示例">
    <PlRadio value="xs" size="xs">
      超小 xs
    </PlRadio>
    <PlRadio value="small" size="small">
      小型 small
    </PlRadio>
    <PlRadio value="default" size="default">
      默认 default
    </PlRadio>
    <PlRadio value="large" size="large">
      大型 large
    </PlRadio>
  </PlRadioGroup>
</template>
