<script setup lang="ts">
import { PlAvatar } from 'peili-ui';

const avatarSvg = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">'
    + '<rect width="80" height="80" fill="#2563eb"/>'
    + '<circle cx="40" cy="31" r="14" fill="#ffffff"/>'
    + '<path d="M16 70c4-15 16-22 24-22s20 7 24 22" fill="#ffffff"/></svg>',
);
const sampleAvatar = `data:image/svg+xml;utf8,${avatarSvg}`;
</script>

<template>
  <div class="avatar-demo-row">
    <PlAvatar :src="sampleAvatar" alt="示例用户头像" />
    <PlAvatar name="张伟" variant="primary" />
    <PlAvatar name="Ada Lovelace" variant="info" />
    <PlAvatar variant="secondary" icon="user" />
    <PlAvatar src="https://invalid.example.test/missing.png" name="降级" variant="warning" />
  </div>
</template>

<style scoped>
.avatar-demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
</style>
