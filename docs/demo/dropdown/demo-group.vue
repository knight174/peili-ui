<script setup lang="ts">
import { PlButton, PlDropdown, PlDropdownGroup, type DropdownOption } from 'peili-ui';

const fileOptions: DropdownOption[] = [
  { label: '新建文件', value: 'new', shortcut: '⌘N' },
  { label: '保存', value: 'save', shortcut: '⌘S' },
  { label: '导出', value: 'export', divided: true },
];

const editOptions: DropdownOption[] = [
  { label: '撤销', value: 'undo', shortcut: '⌘Z' },
  { label: '复制', value: 'copy', shortcut: '⌘C' },
  { label: '删除', value: 'delete', variant: 'destructive', divided: true },
];

const viewOptions: DropdownOption[] = [
  { label: '放大', value: 'zoom-in', shortcut: '⌘+' },
  { label: '缩小', value: 'zoom-out', shortcut: '⌘-' },
];
</script>

<template>
  <PlDropdownGroup size="small" show-arrow>
    <div class="demo-row">
      <PlDropdown :options="fileOptions">
        <PlButton variant="secondary" size="small">
          文件
        </PlButton>
      </PlDropdown>
      <PlDropdown :options="editOptions">
        <PlButton variant="secondary" size="small">
          编辑
        </PlButton>
      </PlDropdown>
      <PlDropdown :options="viewOptions" variant="inverted">
        <PlButton variant="secondary" size="small">
          视图（覆盖为反色）
        </PlButton>
      </PlDropdown>
    </div>
  </PlDropdownGroup>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
