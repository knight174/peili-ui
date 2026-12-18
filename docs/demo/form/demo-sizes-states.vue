<template>
  <div class="demo-state-wrap">
    <div class="demo-state-controls">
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
      <PlSwitch v-model="disabled" size="small">
        整表禁用
      </PlSwitch>
      <PlSwitch v-model="readonly" size="small">
        整表只读
      </PlSwitch>
    </div>

    <PlForm
      :model="form"
      :size="size"
      :disabled="disabled"
      :readonly="readonly"
      layout="horizontal"
      :label-width="104"
      status-icon
    >
      <PlFormItem
        label="接口地址"
        prop="endpoint"
        :error="serverError"
        help="通过 PlFormItem 的 error 属性可挂载服务端错误"
      >
        <PlInputGroup>
          <PlInputAddon>https://</PlInputAddon>
          <PlInput v-model="form.endpoint" placeholder="api.example.com" />
        </PlInputGroup>
      </PlFormItem>

      <PlFormItem
        label="单独启用项"
        prop="override"
        :disabled="false"
        :readonly="false"
        validate-status="success"
        extra="该项通过 :disabled='false' 覆盖了整表禁用状态"
      >
        <PlInput v-model="form.override" placeholder="即使整表禁用仍可编辑" />
      </PlFormItem>

      <PlFormItem label="告警等级" prop="level" validate-status="warning">
        <PlSelect v-model="form.level" :options="levelOptions" />
      </PlFormItem>

      <PlFormItem label="通知渠道" prop="channels">
        <PlCheckboxGroup v-model="form.channels">
          <PlCheckbox value="email">
            邮件
          </PlCheckbox>
          <PlCheckbox value="webhook">
            Webhook
          </PlCheckbox>
        </PlCheckboxGroup>
      </PlFormItem>
    </PlForm>

    <div class="demo-state-footer">
      <PlButton size="small" variant="outline" @click="toggleServerError">
        {{ serverError ? '清除外部错误' : '模拟服务端错误' }}
      </PlButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
  PlButton,
  PlCheckbox,
  PlCheckboxGroup,
  PlForm,
  PlFormItem,
  PlInput,
  PlInputAddon,
  PlInputGroup,
  PlRadio,
  PlRadioGroup,
  PlSelect,
  PlSwitch,
  type FormSize,
} from 'peili-ui';

const size = ref<FormSize>('default');
const disabled = ref(false);
const readonly = ref(false);
const serverError = ref('');

const form = reactive({
  endpoint: 'api.peili.dev',
  override: '可单独覆盖禁用与只读',
  level: 'p2',
  channels: ['email'] as string[],
});

const levelOptions = [
  { label: 'P1 紧急', value: 'p1' },
  { label: 'P2 重要', value: 'p2' },
  { label: 'P3 普通', value: 'p3' },
];

function toggleServerError() {
  serverError.value = serverError.value ? '' : '服务端校验失败：该域名尚未完成备案';
}
</script>

<style scoped>
.demo-state-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 560px;
}

.demo-state-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  align-items: center;
}

.demo-state-footer {
  display: flex;
  gap: 8px;
}
</style>
