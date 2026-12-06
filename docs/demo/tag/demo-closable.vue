<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlTag, PlTagGroup } from 'peili-ui';

const initialTags = ['Vue 3', 'TypeScript', 'Design Token', 'Vitest'];
const tags = ref<string[]>([...initialTags]);
const statusText = ref('点击标签右侧关闭按钮可移除，最后一项演示异步校验拦截。');

function onRemove(name: string) {
  tags.value = tags.value.filter(item => item !== name);
  statusText.value = `已移除标签：${name}`;
}

function asyncBeforeClose(name: string) {
  if (name !== 'Vitest') {
    return true;
  }
  statusText.value = '正在确认是否允许移除 Vitest…';
  return new Promise<boolean>(resolve => {
    window.setTimeout(() => {
      statusText.value = '已通过异步校验并移除：Vitest';
      resolve(true);
    }, 600);
  });
}

function resetTags() {
  tags.value = [...initialTags];
  statusText.value = '已恢复全部标签。';
}
</script>

<template>
  <div class="tag-closable-stack">
    <PlTagGroup closable aria-label="可移除标签列表">
      <PlTag
        v-for="item in tags"
        :key="item"
        :variant="item === 'Vitest' ? 'warning' : 'primary'"
        :before-close="() => asyncBeforeClose(item)"
        @close="onRemove(item)"
      >
        {{ item }}
      </PlTag>
      <PlButton
        v-if="tags.length < initialTags.length"
        size="xs"
        variant="outline"
        @click="resetTags"
      >
        重置标签
      </PlButton>
    </PlTagGroup>
    <span class="tag-closable-hint">{{ statusText }}</span>
  </div>
</template>

<style scoped>
.tag-closable-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tag-closable-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
