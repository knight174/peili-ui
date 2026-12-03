<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog, PlInput } from 'peili-ui';

const visible = ref(false);
const projectName = ref('peili-ui');
</script>

<template>
  <div>
    <PlButton variant="secondary" @click="visible = true">
      新建项目（禁止点击遮罩关闭）
    </PlButton>
    <PlDialog
      v-model="visible"
      width="460px"
      :close-on-click-modal="false"
    >
      <template #header>
        <div class="dialog-header">
          <span class="dialog-title">新建项目</span>
          <span class="dialog-sub">点击遮罩不会关闭，需手动提交或取消</span>
        </div>
      </template>
      <div class="form-field">
        <label for="dialog-project-name" class="form-label">项目名称</label>
        <PlInput id="dialog-project-name" v-model="projectName" clearable placeholder="请输入项目名称" />
      </div>
      <template #footer>
        <PlButton variant="secondary" @click="visible = false">
          取消
        </PlButton>
        <PlButton @click="visible = false">
          创建
        </PlButton>
      </template>
    </PlDialog>
  </div>
</template>

<style scoped>
.dialog-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dialog-title {
  font-size: 16px;
  font-weight: 600;
}

.dialog-sub {
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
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
