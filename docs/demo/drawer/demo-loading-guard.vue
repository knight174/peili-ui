<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDrawer, PlInput, type DrawerCloseReason } from 'peili-ui';

const loadingVisible = ref(false);
const loading = ref(false);

function openLoadingDrawer() {
  loadingVisible.value = true;
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
  }, 1200);
}

const guardVisible = ref(false);
const draft = ref('');
const guardMessage = ref('');
const allowDiscard = ref(false);

function openGuardDrawer() {
  draft.value = '未保存的部署草稿';
  guardMessage.value = '';
  allowDiscard.value = false;
  guardVisible.value = true;
}

function beforeGuardClose(reason: DrawerCloseReason) {
  if (!draft.value.trim() || allowDiscard.value) {
    return true;
  }
  const source = reason === 'escape' ? 'Escape 键' : '关闭操作';
  guardMessage.value = `检测到未保存内容（${source}已拦截），请先保存或点击「放弃更改」。`;
  return false;
}

function discardAndClose(close: () => void) {
  allowDiscard.value = true;
  close();
}
</script>

<template>
  <div class="demo-row">
    <PlButton variant="outline" @click="openLoadingDrawer">
      异步加载抽屉
    </PlButton>
    <PlButton variant="outline" @click="openGuardDrawer">
      未保存表单关闭拦截（beforeClose）
    </PlButton>

    <PlDrawer
      v-model="loadingVisible"
      title="拉取服务详情"
      description="加载期间设置 aria-busy 并阻止遮罩、Escape 键与关闭按钮误关。"
      :loading="loading"
      size="small"
    >
      <p class="demo-text">
        远程服务详情已同步完成，现在可以继续查看或关闭抽屉。
      </p>
      <template #footer="{ close }">
        <PlButton :disabled="loading" @click="close">
          完成
        </PlButton>
      </template>
    </PlDrawer>

    <PlDrawer
      v-model="guardVisible"
      title="编辑发布草稿"
      size="small"
      :before-close="beforeGuardClose"
    >
      <div class="form-field">
        <label for="drawer-draft-input" class="form-label">发布说明</label>
        <PlInput id="drawer-draft-input" v-model="draft" clearable />
        <p
          role="status"
          class="guard-tip"
          :class="{ 'guard-tip--visible': !!guardMessage }"
        >
          {{ guardMessage || '预留提示位' }}
        </p>
      </div>
      <template #footer="{ close }">
        <PlButton
          v-if="guardMessage"
          variant="destructive"
          @click="discardAndClose(close)"
        >
          放弃更改
        </PlButton>
        <PlButton variant="secondary" @click="close">
          取消
        </PlButton>
        <PlButton @click="discardAndClose(close)">
          保存并关闭
        </PlButton>
      </template>
    </PlDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-text {
  margin: 0;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.guard-tip {
  min-height: 20px;
  margin: 0;
  font-size: 12px;
  color: rgb(var(--pl-destructive));
  visibility: hidden;
}

.guard-tip--visible {
  visibility: visible;
}
</style>
