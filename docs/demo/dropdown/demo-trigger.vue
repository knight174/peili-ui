<script setup lang="ts">
import { PlButton, PlDropdown, type DropdownOption } from 'peili-ui';

const options: DropdownOption[] = [
  { label: '新建文档', value: 'new-doc' },
  { label: '导入文件', value: 'import' },
  { label: '导出 PDF', value: 'export' },
];
</script>

<template>
  <div class="demo-row">
    <PlDropdown :options="options" trigger="click">
      <PlButton variant="secondary">
        Click 触发
      </PlButton>
    </PlDropdown>
    <PlDropdown :options="options" trigger="hover">
      <PlButton variant="secondary">
        Hover 触发
      </PlButton>
    </PlDropdown>
    <PlDropdown :options="options" disabled>
      <PlButton variant="outline" disabled>
        禁用菜单
      </PlButton>
    </PlDropdown>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
