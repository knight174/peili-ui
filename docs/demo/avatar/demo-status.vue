<script setup lang="ts">
import { PlAvatar, PlBadge } from 'peili-ui';
</script>

<template>
  <div class="avatar-status-row">
    <PlAvatar name="林溪" variant="primary" status="online" status-label="在线" />
    <PlAvatar name="陈默" variant="info" status="busy" status-label="忙碌" />
    <PlAvatar name="苏禾" variant="warning" status="away" status-label="离开" />
    <PlAvatar name="周川" variant="secondary" status="offline" status-label="离线" />
    <PlBadge :value="3" variant="destructive">
      <PlAvatar name="通知" variant="default" shape="rounded" />
    </PlBadge>
  </div>
</template>

<style scoped>
.avatar-status-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}
</style>
