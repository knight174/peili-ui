<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useData } from 'vitepress';

const props = withDefaults(defineProps<{
  /** 用例源码 */
  source?: string;
}>(), {
  source: '',
});

const MAIN_FILE_NAME = 'App.vue';
const { site } = useData();

const decodedSource = computed(() => decodeURIComponent(props.source));

// 基于源码生成稳定的区域 id，确保 SSR 与客户端水合一致
const codePanelId = computed(() => {
  let hash = 0;
  const text = props.source;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 2147483647;
  }
  return `demo-code-${Math.abs(hash).toString(36)}`;
});

// 将用例源码按照 Playground 的规则转换为 Base64 编码
const sourceHash = computed(() => {
  const originCode = {
    [MAIN_FILE_NAME]: decodedSource.value,
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(originCode))));
});

// 跳转到 Playground，将 Base64 编码作为 hash 参数，Playground 页面就能展示对应的用例源码
function toPlayground() {
  window.open(
    `${window.location.origin}${site.value.base}playground.html#${sourceHash.value}`,
    '_blank',
    'noopener,noreferrer',
  );
}

const isCodeShow = ref(false);
const copied = ref(false);
const supportsUntilFound = ref(false);
let copyTimer: number | null = null;

onMounted(() => {
  supportsUntilFound.value = typeof HTMLElement !== 'undefined' && 'onbeforematch' in HTMLElement.prototype;
});

onBeforeUnmount(() => {
  if (copyTimer !== null) {
    window.clearTimeout(copyTimer);
  }
});

const hiddenAttr = computed<string | boolean | undefined>(() => {
  if (isCodeShow.value) return undefined;
  return supportsUntilFound.value ? 'until-found' : true;
});

function onBeforeMatch() {
  isCodeShow.value = true;
}

async function copySource() {
  if (!decodedSource.value) return;
  try {
    await navigator.clipboard.writeText(decodedSource.value);
    copied.value = true;
    if (copyTimer !== null) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copied.value = false;
    }, 1800);
  } catch {
    // 剪贴板不可用时展开代码方便手动复制
    isCodeShow.value = true;
  }
}
</script>

<template>
  <div class="demo">
    <div class="demo-render vp-raw">
      <!-- 用例渲染插槽 -->
      <slot name="demo" />
    </div>
    <!-- 操作栏：跳转 Playground、复制源码、展开/收起源码 -->
    <div class="demo-operators">
      <button
        type="button"
        class="demo-action"
        @click="toPlayground"
      >
        <svg
          class="demo-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
        <span>Playground</span>
      </button>
      <button
        type="button"
        class="demo-action"
        @click="copySource"
      >
        <svg
          v-if="!copied"
          class="demo-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
        <svg
          v-else
          class="demo-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <span>{{ copied ? '已复制' : '复制代码' }}</span>
      </button>
      <button
        type="button"
        class="demo-action"
        :aria-expanded="isCodeShow"
        :aria-controls="codePanelId"
        @click="isCodeShow = !isCodeShow"
      >
        <svg
          class="demo-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
        <span>{{ isCodeShow ? '收起代码' : '查看代码' }}</span>
      </button>
    </div>
    <div
      :id="codePanelId"
      class="demo-code"
      :hidden="hiddenAttr"
      @beforematch="onBeforeMatch"
    >
      <div class="demo-code-inner">
        <!-- 用例源码插槽 -->
        <slot name="code" />
        <div class="demo-code-footer">
          <button
            type="button"
            class="demo-action"
            @click="isCodeShow = false"
          >
            收起代码
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.demo {
  margin: 16px 0;
  overflow: hidden;
  background-color: rgb(var(--pl-background));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.demo-render {
  padding: 24px;
}

.demo-operators {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
  padding: 8px 16px;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
  background-color: rgb(var(--pl-muted) / 0.35);
  border-top: 1px solid rgb(var(--pl-border));
}

.demo-action {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  min-height: 28px;
  padding: 4px 10px;
  font-size: 13px;
  line-height: 1.4;
  color: inherit;
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--pl-radius-sm, 6px);
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    color: rgb(var(--pl-accent-foreground));
    background-color: rgb(var(--pl-accent));
  }

  &:focus-visible {
    outline: 2px solid rgb(var(--pl-ring));
    outline-offset: 2px;
  }
}

.demo-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.demo-code-inner {
  border-top: 1px solid rgb(var(--pl-border));

  :deep(div[class*='language-']) {
    margin: 0;
    border-radius: 0;
  }
}

.demo-code-footer {
  display: flex;
  justify-content: center;
  padding: 8px 16px;
  color: rgb(var(--pl-muted-foreground));
  background-color: rgb(var(--pl-muted) / 0.35);
  border-top: 1px solid rgb(var(--pl-border));
}
</style>
