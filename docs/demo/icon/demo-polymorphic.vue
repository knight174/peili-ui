<script setup lang="ts">
import { ref } from 'vue';
import { PlIcon } from 'peili-ui';

const message = ref('点击下方交互图标查看反馈');

function onAction(text: string) {
  message.value = text;
}
</script>

<template>
  <div class="demo-poly">
    <div class="row">
      <PlIcon
        as="button"
        name="star"
        size="xl"
        variant="warning"
        label="收藏"
        @click="onAction('触发了 as=button 收藏操作')"
      />
      <PlIcon
        as="button"
        name="trash"
        size="xl"
        variant="destructive"
        label="禁用删除"
        disabled
        @click="onAction('不应触发')"
      />
      <PlIcon
        href="https://github.com/Knight174/peili-ui"
        target="_blank"
        name="external-link"
        size="xl"
        variant="primary"
        label="前往仓库"
      />
      <PlIcon
        as-child
        size="xl"
        variant="success"
        label="asChild SVG"
        @click="onAction('触发了 asChild 点击')"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </PlIcon>
    </div>
    <p class="feedback">
      {{ message }}
    </p>
  </div>
</template>

<style scoped>
.demo-poly {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

.feedback {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
