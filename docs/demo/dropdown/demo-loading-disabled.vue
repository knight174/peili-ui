<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { PlButton, PlDropdown, type DropdownOption } from 'peili-ui';

const loading = ref(false);
const asyncOptions = ref<DropdownOption[]>([]);
let timer: number | undefined;

function onVisibleChange(visible: boolean) {
  if (!visible || asyncOptions.value.length > 0) {
    return;
  }
  loading.value = true;
  timer = window.setTimeout(() => {
    asyncOptions.value = [
      { label: '同步远程配置', value: 'sync', icon: 'refresh' },
      { label: '下载日志快照', value: 'download', icon: 'download' },
    ];
    loading.value = false;
  }, 800);
}

onBeforeUnmount(() => {
  if (timer) {
    clearTimeout(timer);
  }
});
</script>

<template>
  <div class="demo-row">
    <PlDropdown
      :options="asyncOptions"
      :loading="loading"
      @visible-change="onVisibleChange"
    >
      <PlButton variant="secondary">
        异步加载菜单
      </PlButton>
    </PlDropdown>

    <PlDropdown :options="[]" empty-text="当前没有可执行操作">
      <PlButton variant="outline">
        空状态菜单
      </PlButton>
    </PlDropdown>

    <PlDropdown :options="asyncOptions" disabled>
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
  align-items: center;
}
</style>
