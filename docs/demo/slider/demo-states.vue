<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const disabledVal = ref(45);
const readonlyVal = ref(60);
const loadingVal = ref(30);
const errorVal = ref(15);
</script>

<template>
  <div class="demo-stack">
    <PlSlider v-model="disabledVal" disabled show-value>
      禁用
    </PlSlider>
    <PlSlider v-model="readonlyVal" readonly show-value>
      只读
    </PlSlider>
    <PlSlider v-model="loadingVal" loading show-value>
      加载中
    </PlSlider>
    <PlSlider v-model="errorVal" status="error" show-value>
      校验错误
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
