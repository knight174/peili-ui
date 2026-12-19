<script setup lang="ts">
import { ref } from 'vue';
import {
  PlButton,
  PlRadio,
  PlRadioGroup,
  PlSwitch,
  PlTable,
  type TableColumn,
  type TableRecord,
  type TableSize,
} from 'peili-ui';

const columns: TableColumn[] = [
  { key: 'name', title: '项目', dataIndex: 'name', sortable: true },
  { key: 'owner', title: '负责人', dataIndex: 'owner' },
  { key: 'progress', title: '进度', dataIndex: 'progress', align: 'end' },
];

const data = ref<TableRecord[]>([
  { id: 1, name: '设计系统升级', owner: '艾拉', progress: '80%' },
  { id: 2, name: '文档站重构', owner: '博文', progress: '65%' },
  { id: 3, name: '表单引擎接入', owner: '楚楚', progress: '100%' },
]);

const size = ref<TableSize>('small');
const loading = ref(false);
const emptied = ref(false);
const disabled = ref(false);

function toggleLoading() {
  loading.value = !loading.value;
}

function toggleEmpty() {
  emptied.value = !emptied.value;
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-toolbar">
      <PlRadioGroup v-model="size" size="small">
        <PlRadio value="xs">
          xs
        </PlRadio>
        <PlRadio value="small">
          small
        </PlRadio>
        <PlRadio value="default">
          default
        </PlRadio>
        <PlRadio value="large">
          large
        </PlRadio>
      </PlRadioGroup>

      <PlButton size="small" variant="outline" @click="toggleLoading">
        {{ loading ? '结束加载' : '模拟加载' }}
      </PlButton>
      <PlButton size="small" variant="outline" @click="toggleEmpty">
        {{ emptied ? '恢复数据' : '清空数据' }}
      </PlButton>
      <PlSwitch v-model="disabled" size="small">
        禁用表格
      </PlSwitch>
    </div>

    <PlTable
      caption="加载、空状态、禁用与尺寸演示"
      :size="size"
      variant="bordered"
      selectable
      :columns="columns"
      :data="emptied ? [] : data"
      :loading="loading"
      :disabled="disabled"
      :skeleton-rows="4"
      empty-title="暂无项目"
      empty-description="创建第一个项目后，进度会显示在这里。"
      empty-preset="default"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.demo-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  align-items: center;
}
</style>
