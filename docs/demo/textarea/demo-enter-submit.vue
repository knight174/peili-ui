<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlTextarea } from 'peili-ui';

const draft = ref('');
const messages = ref<string[]>(['欢迎体验回车发送（Shift + Enter 换行，中文输入法选词回车不会误发）。']);

function sendMessage() {
  const trimmed = draft.value.trim();
  if (!trimmed) {
    return;
  }
  messages.value.push(trimmed);
  draft.value = '';
}
</script>

<template>
  <div class="demo-chat">
    <ul class="demo-list">
      <li v-for="(item, idx) in messages" :key="idx" class="demo-msg">
        {{ item }}
      </li>
    </ul>

    <form @submit.prevent="sendMessage">
      <PlTextarea
        v-model="draft"
        :autosize="{ minRows: 2, maxRows: 5 }"
        show-count
        :maxlength="300"
        submit-on-enter
        placeholder="输入消息，按 Enter 发送，Shift + Enter 换行..."
        aria-label="聊天消息输入"
        @submit="sendMessage"
      >
        <template #prefix>
          <span class="demo-toolbar">快速回复</span>
        </template>
        <template #suffix>
          <PlButton type="submit" size="small" :disabled="!draft.trim()">
            发送
          </PlButton>
        </template>
      </PlTextarea>
    </form>
  </div>
</template>

<style scoped>
.demo-chat {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 520px;
}

.demo-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  margin: 0;
  list-style: none;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.demo-msg {
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgb(var(--pl-card-foreground));
  white-space: pre-wrap;
}

.demo-toolbar {
  font-size: 0.75rem;
  font-weight: 500;
  color: rgb(var(--pl-muted-foreground));
}
</style>
