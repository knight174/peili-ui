<script setup lang="ts">
import { PlBadge, PlButton, PlIcon } from 'peili-ui';
</script>

<template>
  <div class="badge-dot-row">
    <PlBadge dot variant="destructive" aria-label="有新通知">
      <PlButton variant="outline" icon aria-label="通知中心">
        <PlIcon name="bell" />
      </PlButton>
    </PlBadge>

    <PlBadge dot processing variant="success" placement="bottom-end" aria-label="在线同步中">
      <PlButton variant="outline">
        同步服务
      </PlButton>
    </PlBadge>

    <PlBadge :value="3" variant="primary" placement="top-start" :offset="[2, 2]">
      <PlButton variant="outline">
        左上角标
      </PlButton>
    </PlBadge>

    <PlBadge :value="8" variant="warning" placement="bottom-end">
      <PlButton variant="outline">
        右下角标
      </PlButton>
    </PlBadge>
  </div>
</template>

<style scoped>
.badge-dot-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}
</style>
