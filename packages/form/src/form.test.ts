/* eslint-disable vue/one-component-per-file */
import { defineComponent, nextTick, reactive, ref } from 'vue';
import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PlButton } from '@peili-ui/button';
import { PlCheckbox, PlCheckboxGroup } from '@peili-ui/checkbox';
import { PlInput, PlInputAddon, PlInputGroup } from '@peili-ui/input';
import { PlRadio, PlRadioGroup } from '@peili-ui/radio';
import { PlSelect } from '@peili-ui/select';
import { PlSwitch, PlSwitchGroup } from '@peili-ui/switch';
import { PlTextarea } from '@peili-ui/textarea';
import { PlForm, PlFormItem } from './index';
import type { FormInstance, FormRules } from './props';

const flushPromises = () => new Promise((resolve) => {
  setTimeout(resolve, 0);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('PlForm & PlFormItem', () => {
  it('renders semantic form layouts, sizes, labelWidth, labelAlign, colon and requiredMark', () => {
    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput },
      setup() {
        const model = reactive({ name: '', bio: '' });
        return { model };
      },
      template: `
        <PlForm
          :model="model"
          layout="horizontal"
          size="small"
          :label-width="120"
          colon
          required-mark="optional"
          optional-text="可不填"
        >
          <PlFormItem label="用户名" prop="name" required>
            <PlInput v-model="model.name" />
          </PlFormItem>
          <PlFormItem label="简介" prop="bio">
            <PlInput v-model="model.bio" />
          </PlFormItem>
        </PlForm>
      `,
    }));

    const form = wrapper.find('form.pl-form');
    expect(form.exists()).toBe(true);
    expect(form.classes()).toContain('pl-form--horizontal');
    expect(form.classes()).toContain('pl-form--small');
    expect(form.classes()).toContain('pl-form--has-label-width');
    expect(form.attributes('style')).toContain('--pl-form-label-width: 120px');
    expect(form.attributes('novalidate')).toBeDefined();

    const items = wrapper.findAll('.pl-form-item');
    expect(items).toHaveLength(2);
    expect(items[0].classes()).toContain('pl-form-item--required');
    expect(items[0].classes()).toContain('pl-form-item--label-right');
    expect(items[0].classes()).toContain('pl-form-item--colon');
    expect(items[0].find('.pl-form-item__required-mark').exists()).toBe(false);
    expect(items[1].find('.pl-form-item__optional-mark').text()).toContain('可不填');
  });

  it('propagates size, disabled, readonly and status to all 6 form atoms and supports child overrides', () => {
    const wrapper = mount(defineComponent({
      components: {
        PlForm,
        PlFormItem,
        PlInput,
        PlInputGroup,
        PlInputAddon,
        PlTextarea,
        PlSelect,
        PlSwitch,
        PlCheckbox,
        PlCheckboxGroup,
        PlRadio,
        PlRadioGroup,
      },
      setup() {
        const model = reactive({
          text: '',
          url: '',
          note: '',
          role: null as string | null,
          notify: false,
          tags: [] as string[],
          plan: 'free',
        });
        const roleOptions = [
          { label: '管理员', value: 'admin' },
          { label: '成员', value: 'member' },
        ];
        return { model, roleOptions };
      },
      template: `
        <PlForm :model="model" size="small" disabled readonly>
          <PlFormItem label="姓名" prop="text" error="请输入姓名">
            <PlInput v-model="model.text" />
          </PlFormItem>
          <PlFormItem label="站点" prop="url" :disabled="false" size="large">
            <PlInputGroup>
              <PlInputAddon>https://</PlInputAddon>
              <PlInput v-model="model.url" />
            </PlInputGroup>
          </PlFormItem>
          <PlFormItem label="备注" prop="note">
            <PlTextarea v-model="model.note" />
          </PlFormItem>
          <PlFormItem label="角色" prop="role" validate-status="warning">
            <PlSelect v-model="model.role" :options="roleOptions" />
          </PlFormItem>
          <PlFormItem label="通知" prop="notify">
            <PlSwitch v-model="model.notify">开启提醒</PlSwitch>
          </PlFormItem>
          <PlFormItem label="标签" prop="tags">
            <PlCheckboxGroup v-model="model.tags">
              <PlCheckbox value="vue">Vue</PlCheckbox>
              <PlCheckbox value="ts">TS</PlCheckbox>
            </PlCheckboxGroup>
          </PlFormItem>
          <PlFormItem label="方案" prop="plan">
            <PlRadioGroup v-model="model.plan">
              <PlRadio value="free">免费版</PlRadio>
              <PlRadio value="pro">专业版</PlRadio>
            </PlRadioGroup>
          </PlFormItem>
        </PlForm>
      `,
    }));

    // Input inherits small, disabled, readonly, error status
    const firstInput = wrapper.findAll('.pl-input')[0];
    expect(firstInput.classes()).toContain('pl-input--small');
    expect(firstInput.classes()).toContain('pl-input--disabled');
    expect(firstInput.classes()).toContain('pl-input--readonly');
    expect(firstInput.classes()).toContain('pl-input--error');

    // Item-level override propagates to InputGroup + InputAddon + Input
    const secondInput = wrapper.findAll('.pl-input')[1];
    expect(secondInput.classes()).toContain('pl-input--large');
    expect(secondInput.classes()).not.toContain('pl-input--disabled');
    expect(wrapper.find('.pl-input-addon').classes()).toContain('pl-input-addon--large');
    expect(wrapper.find('.pl-input-addon').classes()).not.toContain('pl-input-addon--disabled');

    // Textarea
    const textarea = wrapper.find('.pl-textarea');
    expect(textarea.classes()).toContain('pl-textarea--small');
    expect(textarea.classes()).toContain('pl-textarea--disabled');
    expect(textarea.classes()).toContain('pl-textarea--readonly');

    // Select
    const select = wrapper.find('.pl-select');
    expect(select.classes()).toContain('pl-select--small');
    expect(select.classes()).toContain('pl-select--disabled');
    expect(select.classes()).toContain('pl-select--warning');

    // Switch
    const sw = wrapper.find('.pl-switch');
    expect(sw.classes()).toContain('pl-switch--small');
    expect(sw.classes()).toContain('pl-switch--disabled');
    expect(sw.classes()).toContain('pl-switch--readonly');

    // CheckboxGroup + Checkbox
    const cbGroup = wrapper.find('.pl-checkbox-group');
    expect(cbGroup.attributes('aria-disabled')).toBe('true');
    expect(wrapper.find('.pl-checkbox').classes()).toContain('pl-checkbox--small');
    expect(wrapper.find('.pl-checkbox').classes()).toContain('pl-checkbox--disabled');

    // RadioGroup + Radio
    const radioGroup = wrapper.find('.pl-radio-group');
    expect(radioGroup.attributes('aria-disabled')).toBe('true');
    expect(wrapper.find('.pl-radio').classes()).toContain('pl-radio--small');
    expect(wrapper.find('.pl-radio').classes()).toContain('pl-radio--disabled');
  });

  it('validates after blur without premature keystroke errors and clears live on input', async () => {
    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput },
      setup() {
        const model = reactive({ email: '' });
        const rules: FormRules = {
          email: [
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '邮箱格式不正确' },
          ],
        };
        return { model, rules };
      },
      template: `
        <PlForm :model="model" :rules="rules">
          <PlFormItem label="邮箱" prop="email" help="用于接收通知">
            <PlInput v-model="model.email" />
          </PlFormItem>
        </PlForm>
      `,
    }));

    const input = wrapper.find('input.pl-input__inner');

    // Initial state: no error message, aria-invalid="false", aria-describedby only references help
    expect(wrapper.find('.pl-form-item__message').exists()).toBe(false);
    expect(input.attributes('aria-invalid')).toBe('false');
    const helpId = wrapper.find('.pl-form-item__help').attributes('id');
    expect(helpId).toBeTruthy();
    expect(input.attributes('aria-describedby')).toBe(helpId);

    // Typing an incomplete email does NOT immediately trigger error
    await input.setValue('user@');
    await nextTick();
    await flushPromises();
    expect(wrapper.find('.pl-form-item__message').exists()).toBe(false);

    // Blurring triggers validation error and appends errorId to aria-describedby
    await input.trigger('blur');
    await flushPromises();
    await nextTick();

    const msg = wrapper.find('.pl-form-item__message');
    expect(msg.exists()).toBe(true);
    expect(msg.text()).toContain('邮箱格式不正确');
    expect(input.attributes('aria-invalid')).toBe('true');
    const errorId = msg.attributes('id');
    expect(input.attributes('aria-describedby')).toBe(`${helpId} ${errorId}`);

    // Fixing value via input clears error immediately
    await input.setValue('user@example.com');
    await nextTick();
    await flushPromises();
    await nextTick();

    expect(wrapper.find('.pl-form-item__message').exists()).toBe(false);
    expect(input.attributes('aria-invalid')).toBe('false');
    expect(input.attributes('aria-describedby')).toBe(helpId);
  });

  it('validates all built-in rule types, warningOnly, and nested paths', async () => {
    const formRef = ref<FormInstance>();
    const wrapper = mount(defineComponent({
      components: {
        PlForm,
        PlFormItem,
        PlInput,
        PlCheckbox,
        PlCheckboxGroup,
      },
      setup() {
        const model = reactive({
          age: '15',
          website: 'ftp://invalid',
          code: 'ab',
          agreed: false,
          profile: {
            nickname: '   ',
          },
          tags: ['a'],
          password: 'short',
        });
        const rules: FormRules = {
          age: [{ type: 'number', min: 18, max: 60, message: '年龄须在 18-60 之间' }],
          website: [{ type: 'url', message: '请输入 http/https 网址' }],
          code: [{ pattern: /^[A-Z]{4}$/g, message: '须为 4 位大写字母' }],
          agreed: [{ required: true, type: 'boolean', message: '请先同意协议' }],
          'profile.nickname': [{ required: true, whitespace: true, message: '昵称不能为空白' }],
          tags: [{ type: 'array', min: 2, message: '至少选择 2 项' }],
          password: [
            { required: true, message: '请输入密码' },
            { min: 8, warningOnly: true, message: '建议不少于 8 位' },
          ],
        };
        return { formRef, model, rules };
      },
      template: `
        <PlForm ref="formRef" :model="model" :rules="rules" :scroll-to-error="false">
          <PlFormItem label="年龄" prop="age"><PlInput v-model="model.age" /></PlFormItem>
          <PlFormItem label="网址" prop="website"><PlInput v-model="model.website" /></PlFormItem>
          <PlFormItem label="编码" prop="code"><PlInput v-model="model.code" /></PlFormItem>
          <PlFormItem label="协议" prop="agreed"><PlCheckbox v-model="model.agreed">同意</PlCheckbox></PlFormItem>
          <PlFormItem label="昵称" :prop="['profile', 'nickname']"><PlInput v-model="model.profile.nickname" /></PlFormItem>
          <PlFormItem label="标签" prop="tags">
            <PlCheckboxGroup v-model="model.tags">
              <PlCheckbox value="a">A</PlCheckbox>
              <PlCheckbox value="b">B</PlCheckbox>
            </PlCheckboxGroup>
          </PlFormItem>
          <PlFormItem label="密码" prop="password"><PlInput v-model="model.password" /></PlFormItem>
        </PlForm>
      `,
    }));

    const res = await formRef.value!.validate();
    expect(res.valid).toBe(false);
    expect(res.errors.age?.[0].message).toBe('年龄须在 18-60 之间');
    expect(res.errors.website?.[0].message).toBe('请输入 http/https 网址');
    expect(res.errors.code?.[0].message).toBe('须为 4 位大写字母');
    expect(res.errors.agreed?.[0].message).toBe('请先同意协议');
    expect(res.errors['profile.nickname']?.[0].message).toBe('昵称不能为空白');
    expect(res.errors.tags?.[0].message).toBe('至少选择 2 项');
    // warningOnly does not block valid and lands in warnings
    expect(res.errors.password).toBeUndefined();
    expect(res.warnings.password?.[0].message).toBe('建议不少于 8 位');

    // Only validating password (which only has a warning) returns valid: true
    const warnOnly = await formRef.value!.validateField('password');
    expect(warnOnly.valid).toBe(true);
    expect(warnOnly.warnings.password?.[0].message).toBe('建议不少于 8 位');

    wrapper.unmount();
  });

  it('handles async validator, rejected promises without unhandled rejection, and stale race guard', async () => {
    let resolveFirst!: (val: string) => void;
    let resolveSecond!: (val: boolean) => void;
    let callCount = 0;

    const formRef = ref<FormInstance>();
    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput },
      setup() {
        const model = reactive({ username: 'a', token: 'bad' });
        const rules: FormRules = {
          username: [
            {
              validator: () => new Promise<boolean | string>((resolve) => {
                callCount += 1;
                if (callCount === 1) {
                  resolveFirst = resolve;
                } else {
                  resolveSecond = resolve;
                }
              }),
            },
          ],
          token: [
            {
              validator: () => Promise.reject(new Error('令牌无效')),
            },
          ],
        };
        return { formRef, model, rules };
      },
      template: `
        <PlForm ref="formRef" :model="model" :rules="rules" :scroll-to-error="false">
          <PlFormItem label="用户名" prop="username">
            <PlInput v-model="model.username" />
          </PlFormItem>
          <PlFormItem label="令牌" prop="token">
            <PlInput v-model="model.token" />
          </PlFormItem>
        </PlForm>
      `,
    }));

    // Rejected promise is caught as a validation error cleanly
    const tokenRes = await formRef.value!.validateField('token');
    expect(tokenRes.valid).toBe(false);
    expect(tokenRes.errors.token?.[0].message).toBe('令牌无效');

    // Launch two overlapping async validations on username; second finishes before first
    const p1 = formRef.value!.validateField('username');
    const p2 = formRef.value!.validateField('username');

    resolveSecond(true);
    await p2;
    await nextTick();
    expect(wrapper.findAll('.pl-form-item')[0].classes()).toContain('pl-form-item--success');

    // Now stale first call finishes with an error — must be ignored!
    resolveFirst('过期错误');
    await p1;
    await nextTick();
    expect(wrapper.findAll('.pl-form-item')[0].classes()).toContain('pl-form-item--success');
    expect(wrapper.findAll('.pl-form-item')[0].find('.pl-form-item__message').exists()).toBe(false);
  });

  it('submits, focuses first invalid control on error, and resets initial values cleanly', async () => {
    const onSubmit = vi.fn();
    const onSubmitError = vi.fn();
    const onReset = vi.fn();
    const formRef = ref<FormInstance>();

    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput, PlSelect, PlRadioGroup, PlRadio, PlButton },
      setup() {
        const model = reactive({
          title: '初始标题',
          category: null as string | null,
          level: '',
        });
        const rules: FormRules = {
          title: [{ required: true, message: '请填写标题' }],
          category: [{ required: true, message: '请选择分类' }],
          level: [{ required: true, message: '请选择优先级' }],
        };
        const options = [
          { label: '研发', value: 'dev' },
          { label: '设计', value: 'design' },
        ];
        return { formRef, model, rules, options, onSubmit, onSubmitError, onReset };
      },
      template: `
        <PlForm
          ref="formRef"
          :model="model"
          :rules="rules"
          @submit="onSubmit"
          @submit-error="onSubmitError"
          @reset="onReset"
        >
          <PlFormItem label="标题" prop="title">
            <PlInput v-model="model.title" />
          </PlFormItem>
          <PlFormItem label="分类" prop="category">
            <PlSelect v-model="model.category" :options="options" />
          </PlFormItem>
          <PlFormItem label="优先级" prop="level">
            <PlRadioGroup v-model="model.level">
              <PlRadio value="high">高</PlRadio>
              <PlRadio value="low">低</PlRadio>
            </PlRadioGroup>
          </PlFormItem>
          <PlFormItem>
            <PlButton type="submit">提交</PlButton>
            <PlButton type="reset" variant="outline">重置</PlButton>
          </PlFormItem>
        </PlForm>
      `,
    }), {
      attachTo: document.body,
    });

    // Submitting with missing category & level fails and focuses first invalid (Select combobox)
    await wrapper.find('form').trigger('submit');
    await flushPromises();
    await nextTick();

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onSubmitError).toHaveBeenCalledTimes(1);
    const selectCombobox = wrapper.find('.pl-select__combobox').element;
    expect(document.activeElement).toBe(selectCombobox);

    // Mutate title, then trigger reset: restores '初始标题' and clears validation errors
    const titleInput = wrapper.find('input.pl-input__inner');
    await titleInput.setValue('修改后的标题');
    await wrapper.find('form').trigger('reset');
    await nextTick();

    expect(onReset).toHaveBeenCalledTimes(1);
    expect((titleInput.element as HTMLInputElement).value).toBe('初始标题');
    expect(wrapper.findAll('.pl-form-item__message')).toHaveLength(0);

    // Fill required fields and submit successfully
    (wrapper.vm as any).model.category = 'dev';
    (wrapper.vm as any).model.level = 'high';
    await nextTick();
    await wrapper.find('form').trigger('submit');
    await flushPromises();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      title: '初始标题',
      category: 'dev',
      level: 'high',
    });

    wrapper.unmount();
  });

  it('announces blur errors through a single polite live region and associates accessible labels', async () => {
    vi.useFakeTimers();

    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput, PlRadioGroup, PlRadio, PlSwitchGroup, PlSwitch },
      setup() {
        const model = reactive({ name: '', gender: '', channels: [] as string[] });
        const rules: FormRules = {
          name: [{ required: true, message: '请输入姓名' }],
        };
        return { model, rules };
      },
      template: `
        <PlForm :model="model" :rules="rules">
          <PlFormItem label="姓名" prop="name">
            <PlInput v-model="model.name" />
          </PlFormItem>
          <PlFormItem label="性别" prop="gender">
            <PlRadioGroup v-model="model.gender">
              <PlRadio value="m">男</PlRadio>
              <PlRadio value="f">女</PlRadio>
            </PlRadioGroup>
          </PlFormItem>
          <PlFormItem label="通道" prop="channels">
            <PlSwitchGroup v-model="model.channels">
              <PlSwitch value="sms">短信</PlSwitch>
            </PlSwitchGroup>
          </PlFormItem>
        </PlForm>
      `,
    }));

    // Single control uses <label for="id"> matching input id
    const nameLabel = wrapper.findAll('.pl-form-item__label')[0];
    const nameInput = wrapper.find('input.pl-input__inner');
    expect(nameLabel.element.tagName).toBe('LABEL');
    expect(nameLabel.attributes('for')).toBe(nameInput.attributes('id'));

    // Group controls omit `for` and link via group aria-labelledby
    await nextTick();
    const genderLabel = wrapper.findAll('.pl-form-item__label')[1];
    const radioGroup = wrapper.find('.pl-radio-group');
    expect(genderLabel.attributes('for')).toBeUndefined();
    expect(radioGroup.attributes('aria-labelledby')).toBe(genderLabel.attributes('id'));

    const switchGroup = wrapper.find('.pl-switch-group');
    const channelsLabel = wrapper.findAll('.pl-form-item__label')[2];
    expect(switchGroup.attributes('aria-labelledby')).toBe(channelsLabel.attributes('id'));

    // Blur triggers delayed polite live region announcement
    await nameInput.trigger('blur');
    await vi.advanceTimersByTimeAsync(200);
    await nextTick();

    const announcer = wrapper.find('.pl-form__announcer');
    expect(announcer.attributes('aria-live')).toBe('polite');
    expect(announcer.text()).toBe('姓名: 请输入姓名');

    // Fixing value clears announcement
    await nameInput.setValue('张三');
    await vi.advanceTimersByTimeAsync(50);
    await nextTick();
    expect(announcer.text()).toBe('');
  });

  it('generates globally unique IDs across multiple coexisting PlForm instances', () => {
    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput },
      setup() {
        const m1 = reactive({ a: '' });
        const m2 = reactive({ a: '' });
        return { m1, m2 };
      },
      template: `
        <div>
          <PlForm :model="m1">
            <PlFormItem label="字段A" prop="a"><PlInput v-model="m1.a" /></PlFormItem>
          </PlForm>
          <PlForm :model="m2">
            <PlFormItem label="字段A" prop="a"><PlInput v-model="m2.a" /></PlFormItem>
          </PlForm>
        </div>
      `,
    }));

    const inputs = wrapper.findAll('input.pl-input__inner');
    const labels = wrapper.findAll('label.pl-form-item__label');
    expect(inputs).toHaveLength(2);
    expect(inputs[0].attributes('id')).toBeTruthy();
    expect(inputs[1].attributes('id')).toBeTruthy();
    expect(inputs[0].attributes('id')).not.toBe(inputs[1].attributes('id'));
    expect(labels[0].attributes('for')).toBe(inputs[0].attributes('id'));
    expect(labels[1].attributes('for')).toBe(inputs[1].attributes('id'));
  });

  it('supports explicit change trigger on input, clearValidate subsets, and dynamic fields', async () => {
    const formRef = ref<FormInstance>();
    const wrapper = mount(defineComponent({
      components: { PlForm, PlFormItem, PlInput, PlButton },
      setup() {
        const model = reactive({
          code: '',
          items: [{ name: '' }],
        });
        const rules: FormRules = {
          code: [
            { min: 4, trigger: 'change', message: '至少 4 位字符' },
          ],
        };
        function addRow() {
          model.items.push({ name: '' });
        }
        return { formRef, model, rules, addRow };
      },
      template: `
        <PlForm ref="formRef" :model="model" :rules="rules" :scroll-to-error="false">
          <PlFormItem label="邀请码" prop="code">
            <PlInput v-model="model.code" />
          </PlFormItem>
          <PlFormItem
            v-for="(item, idx) in model.items"
            :key="idx"
            :label="'条目' + idx"
            :prop="['items', idx, 'name']"
            :rules="[{ required: true, message: '请输入条目' + idx }]"
          >
            <PlInput v-model="item.name" />
          </PlFormItem>
          <PlButton type="button" class="add-row" @click="addRow">添加</PlButton>
        </PlForm>
      `,
    }));

    // Explicit trigger: 'change' validates on input immediately
    const codeInput = wrapper.findAll('input.pl-input__inner')[0];
    await codeInput.setValue('ab');
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(wrapper.findAll('.pl-form-item')[0].find('.pl-form-item__message').text()).toBe('至少 4 位字符');

    // Add a dynamic row and validate all
    await wrapper.find('.add-row').trigger('click');
    await nextTick();
    const res = await formRef.value!.validate();
    expect(res.valid).toBe(false);
    expect(res.errors['items.0.name']?.[0].message).toBe('请输入条目0');
    expect(res.errors['items.1.name']?.[0].message).toBe('请输入条目1');

    // Clear only code validation; dynamic item errors remain
    formRef.value!.clearValidate('code');
    await nextTick();
    expect(wrapper.findAll('.pl-form-item')[0].find('.pl-form-item__message').exists()).toBe(false);
    expect(wrapper.findAll('.pl-form-item')[1].find('.pl-form-item__message').exists()).toBe(true);
  });
});
