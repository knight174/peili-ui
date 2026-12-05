<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlInput, PlInputAddon, PlInputGroup } from 'peili-ui';

const domain = ref('peili-ui');
const keyword = ref('');
const searchMessage = ref('输入内容后点击搜索或按回车');

function onSearch() {
  searchMessage.value = keyword.value.trim()
    ? `已提交检索：${keyword.value.trim()}`
    : '请先输入检索内容';
}
</script>

<template>
  <div class="demo-group">
    <PlInputGroup block aria-label="站点域名">
      <PlInputAddon>https://</PlInputAddon>
      <PlInput v-model="domain" placeholder="输入子域名" />
      <PlInputAddon>.dev</PlInputAddon>
    </PlInputGroup>

    <PlInputGroup block aria-label="站内搜索">
      <PlInput
        v-model="keyword"
        type="search"
        clearable
        placeholder="搜索组件或文档…"
        @enter="onSearch"
      />
      <PlButton @click="onSearch">
        搜索
      </PlButton>
    </PlInputGroup>

    <PlInputGroup block aria-label="不同按钮变体混排">
      <PlButton variant="outline">
        前置操作
      </PlButton>
      <PlInput placeholder="outline 输入框 + secondary / destructive 按钮" />
      <PlButton variant="secondary">
        校验
      </PlButton>
      <PlButton variant="destructive">
        删除
      </PlButton>
    </PlInputGroup>

    <PlInputGroup variant="filled" block aria-label="填充变体组合">
      <PlInputAddon>标签</PlInputAddon>
      <PlInput placeholder="filled 变体与按钮组合" />
      <PlButton variant="secondary">
        添加
      </PlButton>
    </PlInputGroup>

    <PlInputGroup size="small" block aria-label="金额区间">
      <PlInputAddon>¥</PlInputAddon>
      <PlInput inputmode="decimal" placeholder="最小值" />
      <PlInputAddon>至</PlInputAddon>
      <PlInput inputmode="decimal" placeholder="最大值" />
    </PlInputGroup>

    <PlInputGroup orientation="vertical" block aria-label="账号与昵称">
      <PlInput placeholder="账号" />
      <PlInput placeholder="昵称" />
    </PlInputGroup>

    <p class="demo-status">
      {{ searchMessage }}
    </p>
  </div>
</template>

<style scoped>
.demo-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 420px;
}

.demo-status {
  margin: 0;
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
