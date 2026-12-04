<script setup lang="ts">
import { PlButton } from 'peili-ui';
</script>

<template>
  <div class="block-box">
    <PlButton block>
      确认支付
    </PlButton>
    <PlButton variant="outline" block>
      返回修改
    </PlButton>
  </div>
</template>

<style scoped>
.block-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 320px;
}
</style>
