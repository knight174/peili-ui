<script setup lang="ts">
import { PlAvatar } from 'peili-ui';
</script>

<template>
  <div class="avatar-sizes-stack">
    <div class="avatar-sizes-row">
      <PlAvatar size="xs" name="XS" variant="primary" />
      <PlAvatar size="small" name="SM" variant="primary" />
      <PlAvatar size="default" name="MD" variant="primary" />
      <PlAvatar size="large" name="LG" variant="primary" />
      <PlAvatar :size="56" name="56" variant="primary" />
    </div>

    <div class="avatar-sizes-row">
      <PlAvatar shape="circle" name="圆形" variant="info" />
      <PlAvatar shape="rounded" name="圆角" variant="success" />
      <PlAvatar shape="square" name="直角" variant="warning" />
      <PlAvatar bordered name="描边" variant="default" />
      <PlAvatar name="反色" variant="inverted" />
    </div>
  </div>
</template>

<style scoped>
.avatar-sizes-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.avatar-sizes-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
</style>
