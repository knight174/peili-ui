<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog, PlIcon, PlInput } from 'peili-ui';

const visible = ref(false);
const projectName = ref('peili-ui');
const submittedName = ref('');

function onSubmit() {
  submittedName.value = projectName.value.trim() || '未命名项目';
  visible.value = false;
}
</script>

<template>
  <div class="demo-row">
    <PlButton variant="secondary" @click="visible = true">
      新建项目（表单与防误关）
    </PlButton>
    <span v-if="submittedName" class="demo-status">
      已提交项目：{{ submittedName }}
    </span>

    <PlDialog
      v-model="visible"
      as="form"
      width="460px"
      divider
      :close-on-click-modal="false"
      @submit.prevent="onSubmit"
    >
      <template #prefix>
        <PlIcon name="plus" :size="18" />
      </template>
      <template #header>
        <div class="dialog-header">
          <span class="dialog-title">新建项目</span>
          <span class="dialog-sub">面板渲染为原生 form，支持回车提交且点击遮罩不会关闭</span>
        </div>
      </template>
      <template #suffix>
        <span class="dialog-badge">草稿</span>
      </template>

      <div class="form-field">
        <label for="dialog-project-name" class="form-label">项目名称</label>
        <PlInput
          id="dialog-project-name"
          v-model="projectName"
          clearable
          placeholder="请输入项目名称"
        />
      </div>

      <template #footer="{ close }">
        <PlButton variant="secondary" @click="close">
          取消
        </PlButton>
        <PlButton type="submit">
          创建
        </PlButton>
      </template>
    </PlDialog>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-status {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.dialog-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dialog-title {
  font-size: 16px;
  font-weight: 600;
  color: rgb(var(--pl-foreground));
}

.dialog-sub {
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
}

.dialog-badge {
  padding: 2px 8px;
  font-size: 12px;
  color: rgb(var(--pl-secondary-foreground));
  background-color: rgb(var(--pl-secondary));
  border-radius: var(--pl-radius-sm);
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
