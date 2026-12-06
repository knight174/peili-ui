<script setup lang="ts">
import { PlButton, PlDropdown, type DropdownOption } from 'peili-ui';

const options: DropdownOption[] = [
  { label: '新建文档', value: 'new-doc', icon: 'plus' },
  { label: '导入文件', value: 'import', icon: 'upload' },
  { label: '导出 PDF', value: 'export', icon: 'download' },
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
    <PlDropdown :options="options" placement="top-start" show-arrow>
      <PlButton variant="outline">
        上方弹出带箭头
      </PlButton>
    </PlDropdown>
    <PlDropdown :options="options" placement="right-start" show-arrow>
      <PlButton variant="outline">
        右侧弹出
      </PlButton>
    </PlDropdown>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
