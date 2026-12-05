<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlInput, PlPopover, type PopoverInstance } from 'peili-ui';

const visible = ref(false);
const nickname = ref('PeiliUI');
const savedName = ref('PeiliUI');
const popoverRef = ref<PopoverInstance>();

function onSave() {
  savedName.value = nickname.value.trim() || '未命名';
  visible.value = false;
}
</script>

<template>
  <div class="demo-row">
    <PlPopover
      ref="popoverRef"
      v-model:visible="visible"
      trigger="manual"
      title="修改显示名称"
      :width="280"
      :close-on-click-outside="false"
      auto-focus
      show-close
    >
      <PlButton @click="popoverRef?.toggle()">
        {{ visible ? '收起表单' : '编辑名称' }}
      </PlButton>

      <template #content>
        <div class="form-stack">
          <PlInput v-model="nickname" size="small" placeholder="请输入名称" />
        </div>
      </template>

      <template #footer="{ close }">
        <PlButton variant="secondary" size="small" @click="close">
          取消
        </PlButton>
        <PlButton size="small" @click="onSave">
          保存
        </PlButton>
      </template>
    </PlPopover>

    <PlButton variant="outline" size="small" @click="visible = !visible">
      外部切换：{{ visible ? '打开中' : '已关闭' }}
    </PlButton>

    <span class="demo-hint">当前名称：{{ savedName }}</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
