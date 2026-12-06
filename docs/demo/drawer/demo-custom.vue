<script setup lang="ts">
import { ref } from 'vue';
import {
  PlButton,
  PlDrawer,
  PlIcon,
  PlInput,
  PlSelect,
  type SelectOption,
  type SelectValue,
} from 'peili-ui';

const visible = ref(false);
const title = ref('组件文档升级');
const priority = ref<SelectValue>('high');
const savedSummary = ref('');

const priorityOptions: SelectOption[] = [
  { label: '高优先级', value: 'high' },
  { label: '中优先级', value: 'medium' },
  { label: '低优先级', value: 'low' },
];

function resetForm() {
  title.value = '组件文档升级';
  priority.value = 'high';
}

function onSubmit(e: Event) {
  e.preventDefault();
  savedSummary.value = `已保存：${title.value || '未命名任务'}（优先级：${String(priority.value)}）`;
  visible.value = false;
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton variant="secondary" @click="visible = true">
        编辑任务详情（表单面板）
      </PlButton>
    </div>

    <p v-if="savedSummary" class="demo-status">
      {{ savedSummary }}
    </p>

    <PlDrawer
      v-model="visible"
      as="form"
      title="编辑任务"
      description="面板通过 as=&quot;form&quot; 渲染为原生表单，支持回车提交与自定义头部操作。"
      :size="420"
      :close-on-click-modal="false"
      @submit="onSubmit"
    >
      <template #prefix>
        <PlIcon name="edit" :size="18" />
      </template>
      <template #suffix>
        <PlButton type="button" variant="ghost" size="xs" @click="resetForm">
          重置
        </PlButton>
      </template>

      <div class="drawer-form">
        <div class="form-field">
          <label for="drawer-task-title" class="form-label">任务标题</label>
          <PlInput id="drawer-task-title" v-model="title" clearable />
        </div>
        <div class="form-field">
          <span class="form-label">优先级</span>
          <PlSelect v-model="priority" :options="priorityOptions" />
        </div>
      </div>

      <template #footer="{ close }">
        <PlButton type="button" variant="secondary" @click="close">
          取消
        </PlButton>
        <PlButton type="submit">
          保存
        </PlButton>
      </template>
    </PlDrawer>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.drawer-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}
</style>
