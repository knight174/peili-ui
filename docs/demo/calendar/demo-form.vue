<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
  PlButton,
  PlCalendar,
  PlForm,
  PlFormItem,
  type FormRules,
} from 'peili-ui';

const formRef = ref<{ validate: () => Promise<unknown> } | null>(null);
const form = reactive({
  travelDate: null as string | null,
  birthday: null as string | null,
});

const rules: FormRules = {
  travelDate: [{ required: true, message: '请选择出行日期', trigger: 'blur' }],
  birthday: [{ required: true, message: '请选择出生日期', trigger: 'change' }],
};

const result = ref('尚未提交');

async function onSubmit() {
  result.value = '校验通过';
}

function onSubmitError() {
  result.value = '请先完成必填日期';
}
</script>

<template>
  <PlForm
    ref="formRef"
    :model="form"
    :rules="rules"
    @submit="onSubmit"
    @submit-error="onSubmitError"
  >
    <PlFormItem label="出行日期" prop="travelDate">
      <PlCalendar v-model="form.travelDate" :inline="false" clearable />
    </PlFormItem>
    <PlFormItem label="出生日期" prop="birthday">
      <PlCalendar v-model="form.birthday" />
    </PlFormItem>
    <PlFormItem>
      <PlButton type="submit">
        提交
      </PlButton>
    </PlFormItem>
    <p class="demo-hint">
      {{ result }}
    </p>
  </PlForm>
</template>

<style scoped>
.demo-hint {
  margin: 0;
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
