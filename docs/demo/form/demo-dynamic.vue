<template>
  <div class="demo-dyn-wrap">
    <PlForm ref="formRef" :model="form" @submit="handleSubmit">
      <PlFormItem
        label="团队名称"
        :prop="['team', 'name']"
        :rules="[{ required: true, whitespace: true, message: '请输入团队名称' }]"
      >
        <PlInput v-model="form.team.name" placeholder="例如：基础架构组" />
      </PlFormItem>

      <div
        v-for="(member, index) in form.members"
        :key="member.id"
        class="demo-dyn-row"
      >
        <PlFormItem
          :label="`成员 ${index + 1} 姓名`"
          :prop="['members', index, 'name']"
          :rules="[{ required: true, whitespace: true, message: '请输入成员姓名' }]"
        >
          <PlInput v-model="member.name" placeholder="姓名" />
        </PlFormItem>

        <PlFormItem
          :label="`成员 ${index + 1} 邮箱`"
          :prop="['members', index, 'email']"
          :rules="[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '邮箱格式不正确' },
          ]"
        >
          <PlInput v-model="member.email" type="email" placeholder="member@example.com" />
        </PlFormItem>

        <PlButton
          type="button"
          variant="ghost"
          size="small"
          class="demo-dyn-remove"
          :disabled="form.members.length <= 1"
          @click="removeMember(index)"
        >
          移除
        </PlButton>
      </div>

      <PlFormItem>
        <div class="demo-dyn-actions">
          <PlButton type="button" variant="outline" @click="addMember">
            添加成员
          </PlButton>
          <PlButton type="submit">
            保存团队
          </PlButton>
        </div>
      </PlFormItem>
    </PlForm>

    <p v-if="savedSummary" class="demo-dyn-summary">
      {{ savedSummary }}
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
} from 'peili-ui';

let memberKey = 2;

const formRef = ref<FormInstance>();
const savedSummary = ref('');

const form = reactive({
  team: {
    name: '',
  },
  members: [
    { id: 1, name: '', email: '' },
  ],
});

function addMember() {
  memberKey += 1;
  form.members.push({ id: memberKey, name: '', email: '' });
}

function removeMember(index: number) {
  if (form.members.length <= 1) {
    return;
  }
  form.members.splice(index, 1);
}

function handleSubmit() {
  savedSummary.value = `保存成功：${form.team.name}，共 ${form.members.length} 位成员。`;
}
</script>

<style scoped>
.demo-dyn-wrap {
  max-width: 600px;
}

.demo-dyn-row {
  display: grid;
  grid-template-columns: 1fr 1.2fr auto;
  gap: 12px;
  align-items: start;
  padding: 12px;
  background-color: rgb(var(--pl-muted) / 0.45);
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.demo-dyn-remove {
  margin-top: 26px;
}

.demo-dyn-actions {
  display: flex;
  gap: 8px;
}

.demo-dyn-summary {
  margin: 12px 0 0;
  font-size: 13px;
  color: rgb(var(--pl-success));
}
</style>
