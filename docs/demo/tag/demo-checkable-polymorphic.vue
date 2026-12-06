<script setup lang="ts">
import { ref } from 'vue';
import { PlTag, PlTagGroup, type TagValue } from 'peili-ui';

const selected = ref<TagValue[]>(['vue', 'a11y']);
</script>

<template>
  <div class="tag-checkable-stack">
    <PlTagGroup v-model="selected" selectable round aria-label="主题筛选">
      <PlTag value="vue">
        Vue 3
      </PlTag>
      <PlTag value="ts">
        TypeScript
      </PlTag>
      <PlTag value="a11y">
        无障碍
      </PlTag>
      <PlTag value="tokens">
        Design Tokens
      </PlTag>
    </PlTagGroup>

    <PlTagGroup aria-label="链接与多态示例">
      <PlTag href="#api" variant="primary" icon="external-link">
        跳转至 API
      </PlTag>
      <PlTag as-child variant="success" appearance="outline">
        <a href="#基础用法">自定义链接子元素</a>
      </PlTag>
    </PlTagGroup>

    <span class="tag-checkable-hint">
      当前已选：{{ selected.length ? selected.join('、') : '未选择' }}
    </span>
  </div>
</template>

<style scoped>
.tag-checkable-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tag-checkable-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
