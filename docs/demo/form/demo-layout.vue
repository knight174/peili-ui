<template>
  <div class="demo-layout-wrap">
    <div class="demo-layout-toolbar">
      <div class="demo-layout-control">
        <span class="demo-layout-label">布局</span>
        <PlRadioGroup v-model="layout" size="small">
          <PlRadio value="vertical">
            垂直 vertical
          </PlRadio>
          <PlRadio value="horizontal">
            水平 horizontal
          </PlRadio>
          <PlRadio value="inline">
            行内 inline
          </PlRadio>
        </PlRadioGroup>
      </div>
      <div class="demo-layout-control">
        <span class="demo-layout-label">标记</span>
        <PlRadioGroup v-model="requiredMark" size="small">
          <PlRadio :value="true">
            必填星号
          </PlRadio>
          <PlRadio value="optional">
            选填文案
          </PlRadio>
          <PlRadio :value="false">
            隐藏
          </PlRadio>
        </PlRadioGroup>
      </div>
      <div class="demo-layout-control">
        <PlSwitch v-model="colon" size="small">
          显示冒号
        </PlSwitch>
      </div>
    </div>

    <div class="demo-layout-card">
      <PlForm
        :model="filter"
        :layout="layout"
        :label-width="layout === 'horizontal' ? 88 : undefined"
        :colon="colon"
        :required-mark="requiredMark"
        @submit="onQuery"
      >
        <PlFormItem label="关键词" prop="keyword" required>
          <PlInput v-model="filter.keyword" placeholder="名称或编号" clearable />
        </PlFormItem>

        <PlFormItem label="状态" prop="status">
          <PlSelect
            v-model="filter.status"
            :options="statusOptions"
            placeholder="全部状态"
            clearable
          />
        </PlFormItem>

        <PlFormItem>
          <PlButton type="submit">
            查询
          </PlButton>
        </PlFormItem>
      </PlForm>
    </div>

    <p v-if="lastQuery" class="demo-layout-result">
      {{ lastQuery }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
  PlButton,
  PlForm,
  PlFormItem,
  PlInput,
  PlRadio,
  PlRadioGroup,
  PlSelect,
  PlSwitch,
  type FormLayout,
  type FormRequiredMark,
} from 'peili-ui';

const layout = ref<FormLayout>('horizontal');
const requiredMark = ref<FormRequiredMark>(true);
const colon = ref(false);
const lastQuery = ref('');

const filter = reactive({
  keyword: '',
  status: null as string | null,
});

const statusOptions = [
  { label: '进行中', value: 'active' },
  { label: '已完成', value: 'done' },
  { label: '已归档', value: 'archived' },
];

function onQuery() {
  lastQuery.value = `触发查询：关键词="${filter.keyword}"，状态="${filter.status ?? '全部'}"`;
}
</script>

<style scoped>
.demo-layout-wrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.demo-layout-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  align-items: center;
}

.demo-layout-control {
  display: inline-flex;
  gap: 8px;
  align-items: center;
}

.demo-layout-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-layout-card {
  padding: 16px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.demo-layout-result {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
