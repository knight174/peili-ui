<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDropdown, PlIcon, type DropdownOption } from 'peili-ui';

const lastCommand = ref<string | number | null>(null);

const options: DropdownOption[] = [
  { label: '编辑', value: 'edit', icon: 'edit', shortcut: '⌘E' },
  { label: '复制副本', value: 'copy', icon: 'copy', shortcut: '⌘D' },
  { label: '归档（禁用）', value: 'archive', icon: 'lock', disabled: true },
  {
    label: '删除',
    value: 'delete',
    icon: 'trash',
    shortcut: '⌫',
    variant: 'destructive',
    divided: true,
  },
];

function onCommand(value: string | number) {
  lastCommand.value = value;
}
</script>

<template>
  <div class="demo-row">
    <PlDropdown :options="options" @command="onCommand">
      <PlButton>
        更多操作
        <template #suffix>
          <PlIcon name="chevron-down" :size="14" />
        </template>
      </PlButton>
    </PlDropdown>
    <span class="demo-hint">
      最近触发：{{ lastCommand ?? '（尚未选择）' }}
    </span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
