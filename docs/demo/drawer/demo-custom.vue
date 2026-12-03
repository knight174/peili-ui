<script setup lang="ts">
import { ref } from 'vue';
import {
  PlButton,
  PlDrawer,
  PlInput,
  PlSelect,
  type SelectOption,
  type SelectValue,
} from 'peili-ui';

const visible = ref(false);
const title = ref('组件文档升级');
const priority = ref<SelectValue>('high');

const priorityOptions: SelectOption[] = [
  { label: '高优先级', value: 'high' },
  { label: '中优先级', value: 'medium' },
  { label: '低优先级', value: 'low' },
];
</script>

<template>
  <div>
    <PlButton variant="secondary" @click="visible = true">
      编辑任务详情
    </PlButton>
    <PlDrawer
      v-model="visible"
      title="编辑任务"
      size="420px"
      :close-on-click-modal="false"
    >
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
      <template #footer>
        <PlButton variant="secondary" @click="visible = false">
          取消
        </PlButton>
        <PlButton @click="visible = false">
          保存
        </PlButton>
      </template>
    </PlDrawer>
  </div>
</template>

<style scoped>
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
}
</style>
