<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDropdown, type DropdownExpose, type DropdownOption } from 'peili-ui';

const visible = ref(false);
const dropdownRef = ref<DropdownExpose | null>(null);
const selectedCount = ref(0);

const options: DropdownOption[] = [
  { label: '批量标记已读', value: 'read' },
  { label: '批量导出', value: 'export' },
  { label: '关闭菜单', value: 'close', divided: true },
];

function onCommand(value: string | number) {
  if (value === 'close') {
    dropdownRef.value?.close();
    return;
  }
  selectedCount.value += 1;
}
</script>

<template>
  <div class="demo-row">
    <PlDropdown
      ref="dropdownRef"
      v-model:visible="visible"
      trigger="manual"
      :hide-on-click="false"
      :options="options"
      @command="onCommand"
    >
      <PlButton variant="outline" @click="dropdownRef?.toggle()">
        手动受控菜单（{{ visible ? '已展开' : '已收起' }}）
      </PlButton>
    </PlDropdown>

    <PlButton size="small" variant="secondary" @click="visible = !visible">
      外部切换显隐
    </PlButton>

    <span class="demo-hint">
      已连续触发 {{ selectedCount }} 次指令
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
