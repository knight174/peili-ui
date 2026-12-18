<template>
  <div class="demo-form-wrap">
    <PlForm
      ref="formRef"
      :model="form"
      :rules="rules"
      layout="horizontal"
      :label-width="96"
      status-icon
      @submit="handleSubmit"
      @submit-error="handleSubmitError"
      @reset="handleReset"
    >
      <PlFormItem label="项目名称" prop="name" help="2-20 个字符，将展示在工作台顶部">
        <PlInput v-model="form.name" placeholder="请输入项目名称" clearable />
      </PlFormItem>

      <PlFormItem label="所属领域" prop="domain">
        <PlSelect
          v-model="form.domain"
          :options="domainOptions"
          placeholder="请选择项目所属领域"
          clearable
        />
      </PlFormItem>

      <PlFormItem label="可见范围" prop="visibility">
        <PlRadioGroup v-model="form.visibility">
          <PlRadio value="team">
            团队可见
          </PlRadio>
          <PlRadio value="org">
            组织内部
          </PlRadio>
          <PlRadio value="public">
            公开只读
          </PlRadio>
        </PlRadioGroup>
      </PlFormItem>

      <PlFormItem label="启用能力" prop="features">
        <PlCheckboxGroup v-model="form.features">
          <PlCheckbox value="ci">
            持续集成
          </PlCheckbox>
          <PlCheckbox value="preview">
            预览环境
          </PlCheckbox>
          <PlCheckbox value="audit">
            操作审计
          </PlCheckbox>
        </PlCheckboxGroup>
      </PlFormItem>

      <PlFormItem label="自动部署" prop="autoDeploy">
        <PlSwitch v-model="form.autoDeploy">
          主分支合并后自动触发发布
        </PlSwitch>
      </PlFormItem>

      <PlFormItem label="项目简介" prop="description">
        <PlTextarea
          v-model="form.description"
          placeholder="简述项目目标与核心范围"
          :rows="3"
          show-count
          :maxlength="120"
        />
      </PlFormItem>

      <PlFormItem prop="agreed">
        <PlCheckbox v-model="form.agreed">
          我已阅读并同意项目安全与合规规范
        </PlCheckbox>
      </PlFormItem>

      <PlFormItem>
        <div class="demo-form-actions">
          <PlButton type="submit">
            创建项目
          </PlButton>
          <PlButton type="reset" variant="outline">
            重置表单
          </PlButton>
        </div>
      </PlFormItem>
    </PlForm>

    <p v-if="feedback" class="demo-form-feedback" :class="`demo-form-feedback--${feedbackType}`">
      {{ feedback }}
    </p>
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
  PlRadio,
  PlRadioGroup,
  PlSelect,
  PlSwitch,
  PlTextarea,
  type FormInstance,
  type FormRules,
  type FormValidateErrors,
} from 'peili-ui';

const formRef = ref<FormInstance>();
const feedback = ref('');
const feedbackType = ref<'success' | 'error' | 'info'>('info');

const form = reactive({
  name: '',
  domain: null as string | null,
  visibility: 'team',
  features: ['ci'] as string[],
  autoDeploy: true,
  description: '',
  agreed: false,
});

const domainOptions = [
  { label: '前端工程', value: 'frontend' },
  { label: '后端服务', value: 'backend' },
  { label: '设计系统', value: 'design-system' },
  { label: '数据智能', value: 'data' },
];

const rules: FormRules = {
  name: [
    { required: true, whitespace: true, message: '请输入项目名称' },
    { min: 2, max: 20, message: '项目名称须为 2-20 个字符' },
  ],
  domain: [{ required: true, message: '请选择所属领域' }],
  visibility: [{ required: true, message: '请选择可见范围' }],
  features: [{ type: 'array', min: 1, message: '请至少启用 1 项能力' }],
  description: [{ max: 120, message: '简介不能超过 120 个字符' }],
  agreed: [{ required: true, type: 'boolean', message: '请先勾选同意合规规范' }],
};

function handleSubmit() {
  feedbackType.value = 'success';
  feedback.value = `提交成功：${form.name}（领域：${form.domain}，能力：${form.features.join(' / ')}）`;
}

function handleSubmitError(errors: FormValidateErrors) {
  const count = Object.keys(errors).length;
  feedbackType.value = 'error';
  feedback.value = `校验未通过，共有 ${count} 项需要修正，已自动聚焦首个出错字段。`;
}

function handleReset() {
  feedbackType.value = 'info';
  feedback.value = '已恢复表单初始值并清除校验状态。';
}
</script>

<style scoped>
.demo-form-wrap {
  max-width: 560px;
}

.demo-form-actions {
  display: flex;
  gap: 8px;
}

.demo-form-feedback {
  padding: 8px 12px;
  margin: 14px 0 0;
  font-size: 13px;
  line-height: 1.5;
  background-color: rgb(var(--pl-muted));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-sm, 6px);
}

.demo-form-feedback--success {
  color: rgb(var(--pl-success));
  border-color: rgb(var(--pl-success) / 0.4);
}

.demo-form-feedback--error {
  color: rgb(var(--pl-destructive));
  border-color: rgb(var(--pl-destructive) / 0.4);
}

.demo-form-feedback--info {
  color: rgb(var(--pl-muted-foreground));
}
</style>
