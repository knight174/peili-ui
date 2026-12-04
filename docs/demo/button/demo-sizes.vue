<script setup lang="ts">
import { PlButton } from 'peili-ui';
</script>

<template>
  <div class="btns">
    <PlButton size="xs">
      Extra Small
    </PlButton>
    <PlButton size="small">
      Small
    </PlButton>
    <PlButton size="default">
      Default
    </PlButton>
    <PlButton size="large">
      Large
    </PlButton>
  </div>
</template>

<style scoped>
.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
