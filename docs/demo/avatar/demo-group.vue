<script setup lang="ts">
import { PlAvatar, PlAvatarGroup } from 'peili-ui';
</script>

<template>
  <div class="avatar-group-stack">
    <PlAvatarGroup :max="4" aria-label="核心研发成员">
      <PlAvatar name="张伟" variant="primary" />
      <PlAvatar name="李敏" variant="success" />
      <PlAvatar name="王磊" variant="info" />
      <PlAvatar name="赵雪" variant="warning" />
      <PlAvatar name="孙宇" variant="destructive" />
      <PlAvatar name="周晴" variant="inverted" />
    </PlAvatarGroup>

    <PlAvatarGroup :max="3" size="small" shape="rounded" aria-label="设计评审成员">
      <PlAvatar name="Alice Chen" variant="primary" href="#api" />
      <PlAvatar name="Bob Li" variant="info" />
      <PlAvatar name="Carol Wu" variant="success" />
      <PlAvatar name="David Zhou" variant="warning" />
    </PlAvatarGroup>
  </div>
</template>

<style scoped>
.avatar-group-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
