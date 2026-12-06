<script setup lang="ts">
import { ref } from 'vue';
import { PlRadio } from 'peili-ui';

const selected = ref('default');
</script>

<template>
  <div class="demo-row">
    <PlRadio
      :model-value="selected"
      value="default"
      variant="default"
      @update:model-value="selected = 'default'"
    >
      默认
    </PlRadio>
    <PlRadio model-value="success" value="success" variant="success">
      成功
    </PlRadio>
    <PlRadio model-value="warning" value="warning" variant="warning">
      警告
    </PlRadio>
    <PlRadio model-value="destructive" value="destructive" variant="destructive">
      危险
    </PlRadio>
    <PlRadio model-value="outline" value="outline" variant="outline">
      描边
    </PlRadio>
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
