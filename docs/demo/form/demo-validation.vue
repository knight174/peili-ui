<template>
  <div class="demo-val-wrap">
    <PlForm
      ref="formRef"
      :model="form"
      :rules="rules"
      status-icon
      @submit="onSubmit"
      @submit-error="onSubmitError"
    >
      <PlFormItem
        label="用户名（异步唯一性校验）"
        prop="username"
        help="失焦后模拟接口查重，输入 admin 会触发已占用错误"
      >
        <PlInput v-model="form.username" placeholder="例如：peili_dev" clearable />
      </PlFormItem>

      <PlFormItem label="联系邮箱" prop="email" help="示例格式：name@example.com">
        <PlInput v-model="form.email" type="email" placeholder="请输入邮箱地址" clearable />
      </PlFormItem>

      <PlFormItem
        label="登录密码（含警告级规则）"
        prop="password"
        help="至少 6 位可提交；少于 10 位或缺少数字会提示安全建议（warningOnly）"
      >
        <PlInput
          v-model="form.password"
          type="password"
          show-password
          placeholder="请输入密码"
        />
      </PlFormItem>

      <PlFormItem label="确认密码（跨字段联动）" prop="confirmPassword">
        <PlInput
          v-model="form.confirmPassword"
          type="password"
          show-password
          placeholder="请再次输入密码"
        />
      </PlFormItem>

      <PlFormItem>
        <div class="demo-val-actions">
          <PlButton type="submit">
            提交校验
          </PlButton>
          <PlButton type="button" variant="outline" @click="clearOnly">
            清除校验状态
          </PlButton>
          <PlButton type="reset" variant="ghost">
            重置
          </PlButton>
        </div>
      </PlFormItem>
    </PlForm>

    <p v-if="statusText" class="demo-val-status">
      {{ statusText }}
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
  type FormInstance,
  type FormRules,
  type FormValidateErrors,
} from 'peili-ui';

const formRef = ref<FormInstance>();
const statusText = ref('');

const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
});

const rules: FormRules = {
  username: [
    { required: true, whitespace: true, message: '请输入用户名' },
    { min: 3, max: 16, message: '用户名须为 3-16 个字符' },
    {
      trigger: 'blur',
      validator: async (_rule, value) => {
        const text = String(value ?? '').trim();
        if (!text) {
          return true;
        }
        await new Promise((resolve) => {
          window.setTimeout(resolve, 400);
        });
        if (text.toLowerCase() === 'admin') {
          return '用户名 admin 已被占用，请更换其他名称';
        }
        return true;
      },
    },
  ],
  email: [
    { required: true, message: '请输入联系邮箱' },
    { type: 'email', message: '请输入有效的邮箱格式（如 name@example.com）' },
  ],
  password: [
    { required: true, message: '请输入登录密码' },
    { min: 6, message: '密码至少需要 6 位字符' },
    {
      warningOnly: true,
      validator: (_rule, value) => {
        const text = String(value ?? '');
        if (text.length >= 6 && (text.length < 10 || !/\d/.test(text))) {
          return '建议不少于 10 位并包含数字以提升账号安全性（不阻塞提交）';
        }
        return true;
      },
    },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码' },
    {
      validator: (_rule, value, model) => {
        if (value !== model.password) {
          return '两次输入的密码不一致';
        }
        return true;
      },
    },
  ],
};

function onSubmit() {
  statusText.value = `全部必填与格式校验通过：${form.username} (${form.email})`;
}

function onSubmitError(errors: FormValidateErrors) {
  statusText.value = `校验失败字段：${Object.keys(errors).join('、')}`;
}

function clearOnly() {
  formRef.value?.clearValidate();
  statusText.value = '已清除所有字段校验提示。';
}
</script>

<style scoped>
.demo-val-wrap {
  max-width: 480px;
}

.demo-val-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.demo-val-status {
  margin: 12px 0 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
