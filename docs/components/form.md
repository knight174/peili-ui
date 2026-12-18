# Form 表单

用于数据收集、规则校验、状态联动与布局排版的表单容器，由 `PlForm` 与 `PlFormItem` 组成，自动串联 `PlInput`、`PlTextarea`、`PlSelect`、`PlCheckbox`、`PlRadio` 与 `PlSwitch`（含对应 Group）全部表单原子。

内置同步与异步规则校验、警告级规则、嵌套路径取值与重置，并自动维护标签关联（`for` / `aria-labelledby`）、`aria-invalid`、按需挂载的 `aria-describedby` 与提交失败时的首个出错字段聚焦。外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

在 `PlForm` 上绑定 `model` 与 `rules`，为每个 `PlFormItem` 指定对应的 `prop` 即可自动联动全部表单原子的校验状态、尺寸与无障碍属性。默认在失焦或选择变更后反馈校验结果，修正输入时即时清除错误，提交失败时自动滚动并聚焦首个出错控件。

:::demo

../demo/form/demo-basic.vue

:::

## 布局与标签配置

支持 `vertical`（默认）、`horizontal` 与 `inline` 三种布局，可通过 `label-width`、`label-align`、`colon` 与 `required-mark`（支持 `true`、`false` 与 `'optional'` 选填提示）灵活控制标签展示风格。

:::demo

../demo/form/demo-layout.vue

:::

## 内置校验、警告级规则与异步校验

支持 `required`、`type`（`email`、`url`、`number`、`array`、`boolean`、`string`）、`min`/`max`/`len`、`pattern` 与自定义同步/异步 `validator`；设置 `warningOnly: true` 可展示警告提示而不阻塞提交。并发异步校验会自动丢弃过期结果，避免竞态覆盖。

:::demo

../demo/form/demo-validation.vue

:::

## 尺寸、状态联动与受控错误

在 `PlForm` 上设置的 `size`、`disabled` 与 `readonly` 会自动向下透传给全部表单原子及组合控件（含 `PlInputGroup` / `PlInputAddon`），单个 `PlFormItem` 或子控件也可显式覆盖。通过 `PlFormItem` 的 `error` 与 `validate-status` 可直接挂载服务端错误或受控状态。

:::demo

../demo/form/demo-sizes-states.vue

:::

## 动态增删与嵌套字段路径

`prop` 支持点路径字符串（如 `'team.name'`）与路径数组（如 `['members', index, 'email']`），可配合 `v-for` 轻松实现动态表单项的校验与提交。

:::demo

../demo/form/demo-dynamic.vue

:::

## API

### PlForm Props

| 属性                   | 说明                                                                | 类型                                           | 默认值               |
| ---------------------- | ------------------------------------------------------------------- | ---------------------------------------------- | -------------------- |
| `model`                | 表单数据对象，用于校验取值与 `resetFields` 还原初始值               | `Record<string, any>`                          | `undefined`          |
| `rules`                | 表单级校验规则映射，可与 `PlFormItem` 的 `rules` 叠加               | `FormRules`                                    | `undefined`          |
| `layout`               | 整体布局方式                                                        | `'vertical' \| 'horizontal' \| 'inline'`       | `'vertical'`         |
| `size`                 | 表单控件统一尺寸，透传给全部表单原子（子控件可单独覆盖）            | `'xs' \| 'small' \| 'default' \| 'large'`      | `'default'`          |
| `labelWidth`           | 标签固定宽度（`horizontal` 布局下生效，如 `'100px'` 或 `100`）      | `string \| number`                             | `undefined`          |
| `labelAlign`           | 标签对齐方式（未指定时 `horizontal` 默认 `'right'`，其余 `'left'`） | `'left' \| 'right'`                            | `undefined`          |
| `colon`                | 标签末尾是否显示冒号                                                | `boolean`                                      | `false`              |
| `requiredMark`         | 必填/选填标识：`true` 星号、`false` 隐藏、`'optional'` 选填提示     | `boolean \| 'optional'`                        | `true`               |
| `optionalText`         | `requiredMark="optional"` 时展示的选填文案                          | `string`                                       | `'选填'`             |
| `disabled`             | 是否禁用表单内全部表单控件（子项或子控件可单独覆盖）                | `boolean`                                      | `false`              |
| `readonly`             | 是否将支持只读的控件设为只读（子项或子控件可单独覆盖）              | `boolean`                                      | `false`              |
| `validateTrigger`      | 默认校验触发时机                                                    | `FormValidateTrigger \| FormValidateTrigger[]` | `['change', 'blur']` |
| `showMessage`          | 是否展示校验提示文案                                                | `boolean`                                      | `true`               |
| `statusIcon`           | 是否在校验提示旁展示状态图标                                        | `boolean`                                      | `false`              |
| `scrollToError`        | 提交或校验失败时是否自动滚动并聚焦首个出错字段                      | `boolean`                                      | `true`               |
| `validateOnRuleChange` | 规则变化时是否重新校验已校验过的字段                                | `boolean`                                      | `false`              |
| `novalidate`           | 是否启用 `<form novalidate>`，由 `PlForm` 接管统一校验反馈          | `boolean`                                      | `true`               |

### PlForm Events

| 事件名         | 说明                                 | 参数                                                            |
| -------------- | ------------------------------------ | --------------------------------------------------------------- |
| `submit`       | 表单提交且全部非警告级校验通过时触发 | `(model: Record<string, any> \| undefined, nativeEvent: Event)` |
| `submit-error` | 表单提交但校验未通过时触发           | `(errors: FormValidateErrors, nativeEvent: Event)`              |
| `validate`     | 任一表单项完成校验后触发             | `(prop: string, isValid: boolean, message: string)`             |
| `reset`        | 表单执行重置后触发                   | `(nativeEvent?: Event)`                                         |

### PlForm Slots

| 插槽名    | 说明                 |
| --------- | -------------------- |
| `default` | 表单项与操作按钮区域 |

### PlForm Expose

| 方法名          | 说明                                           | 类型                                                                      |
| --------------- | ---------------------------------------------- | ------------------------------------------------------------------------- |
| `validate`      | 校验全部或指定路径的表单项                     | `(props?: FormPropPath \| FormPropPath[]) => Promise<FormValidateResult>` |
| `validateField` | 校验指定单个或多个路径的表单项                 | `(props: FormPropPath \| FormPropPath[]) => Promise<FormValidateResult>`  |
| `resetFields`   | 将全部或指定字段恢复为初始快照值并清除校验状态 | `(props?: FormPropPath \| FormPropPath[]) => void`                        |
| `clearValidate` | 清除全部或指定字段的校验状态与提示文案         | `(props?: FormPropPath \| FormPropPath[]) => void`                        |
| `scrollToField` | 滚动到指定字段并聚焦其内部控件                 | `(prop: FormPropPath) => void`                                            |

### PlFormItem Props

| 属性              | 说明                                                                | 类型                                                      | 默认值      |
| ----------------- | ------------------------------------------------------------------- | --------------------------------------------------------- | ----------- |
| `prop`            | 字段路径，支持点路径或数组（如 `'profile.email'`、`['a', 0, 'b']`） | `string \| Array<string \| number>`                       | `undefined` |
| `label`           | 字段标签文本                                                        | `string`                                                  | `''`        |
| `for`             | 显式指定 `<label for>` 关联的控件 ID；默认自动与首个表单控件关联    | `string`                                                  | `undefined` |
| `labelWidth`      | 单项覆盖标签宽度                                                    | `string \| number`                                        | `undefined` |
| `labelAlign`      | 单项覆盖标签对齐方式                                                | `'left' \| 'right'`                                       | `undefined` |
| `colon`           | 单项覆盖是否显示冒号                                                | `boolean`                                                 | `undefined` |
| `required`        | 是否必填（自动合并一条必填规则并展示必填标识）                      | `boolean`                                                 | `undefined` |
| `requiredMark`    | 单项覆盖必填/选填标识模式                                           | `boolean \| 'optional'`                                   | `undefined` |
| `rules`           | 单项校验规则（与 `PlForm` 规则合并）                                | `FormRule \| FormRule[]`                                  | `undefined` |
| `error`           | 外部受控错误文案（如服务端错误），非空时优先进入 `error` 状态       | `string`                                                  | `undefined` |
| `validateStatus`  | 外部受控校验状态                                                    | `'' \| 'validating' \| 'success' \| 'error' \| 'warning'` | `undefined` |
| `help`            | 辅助说明文案（自动与控件的 `aria-describedby` 关联）                | `string`                                                  | `''`        |
| `extra`           | 底部额外补充说明                                                    | `string`                                                  | `''`        |
| `size`            | 单项覆盖控件尺寸                                                    | `'xs' \| 'small' \| 'default' \| 'large'`                 | `undefined` |
| `disabled`        | 单项覆盖禁用状态                                                    | `boolean`                                                 | `undefined` |
| `readonly`        | 单项覆盖只读状态                                                    | `boolean`                                                 | `undefined` |
| `showMessage`     | 单项覆盖是否展示校验提示文案                                        | `boolean`                                                 | `undefined` |
| `statusIcon`      | 单项覆盖是否展示状态图标                                            | `boolean`                                                 | `undefined` |
| `validateTrigger` | 单项覆盖默认触发时机                                                | `FormValidateTrigger \| FormValidateTrigger[]`            | `undefined` |

### PlFormItem Slots

| 插槽名    | 说明                                                                                            |
| --------- | ----------------------------------------------------------------------------------------------- |
| `default` | 表单控件内容，作用域提供 `{ validateState, validateMessage, status, disabled, readonly, size }` |
| `label`   | 自定义标签内容，作用域提供 `{ label, required }`                                                |
| `error`   | 自定义校验提示内容，作用域提供 `{ error, validateState }`                                       |
| `help`    | 自定义辅助说明文案                                                                              |
| `extra`   | 自定义底部额外补充说明                                                                          |

### PlFormItem Expose

| 属性 / 方法       | 说明                           | 类型                                                             |
| ----------------- | ------------------------------ | ---------------------------------------------------------------- |
| `validate`        | 校验当前表单项                 | `(trigger?: FormValidateTrigger) => Promise<FormValidateResult>` |
| `resetField`      | 还原当前字段初始值并清除校验   | `() => void`                                                     |
| `clearValidate`   | 清除当前字段校验状态与文案     | `() => void`                                                     |
| `focus`           | 聚焦当前表单项内的首个控件     | `() => void`                                                     |
| `scrollIntoView`  | 将当前表单项滚动至可视区       | `() => void`                                                     |
| `validateState`   | 当前校验状态（只读响应式引用） | `Readonly<Ref<FormValidateState>>`                               |
| `validateMessage` | 当前校验文案（只读响应式引用） | `Readonly<Ref<string>>`                                          |

### FormRule

| 字段          | 说明                                                                                        | 类型                                                                         |
| ------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `required`    | 是否必填（空字符串、空数组、`null`、`undefined`、`NaN` 与 `false` 均视作未填写）            | `boolean`                                                                    |
| `message`     | 校验失败时的提示文案                                                                        | `string`                                                                     |
| `trigger`     | 触发时机（`'blur' \| 'change' \| 'submit'` 或数组）                                         | `FormValidateTrigger \| FormValidateTrigger[]`                               |
| `type`        | 内置数据类型/格式校验（`'string' \| 'number' \| 'boolean' \| 'array' \| 'email' \| 'url'`） | `FormRuleType`                                                               |
| `min` / `max` | 数字最值或字符串/数组最小、最大长度                                                         | `number`                                                                     |
| `len`         | 字符串或数组固定长度                                                                        | `number`                                                                     |
| `pattern`     | 正则表达式校验                                                                              | `RegExp`                                                                     |
| `whitespace`  | 配合 `required` 使用，为 `true` 时纯空白字符串视为未填写                                    | `boolean`                                                                    |
| `warningOnly` | 为 `true` 时展示警告态但不阻塞表单提交                                                      | `boolean`                                                                    |
| `validator`   | 自定义同步或异步校验函数，返回 `false`/非空字符串/`Error` 或 rejected Promise 表示失败      | `(rule, value, model) => boolean \| string \| Error \| void \| Promise<...>` |

### 完整类型定义

- [FormProps](../api/Form/interfaces/FormProps.md)
- [FormEmits](../api/Form/interfaces/FormEmits.md)
- [FormSlots](../api/Form/interfaces/FormSlots.md)
- [FormExpose](../api/Form/interfaces/FormExpose.md)
- [FormRule](../api/Form/interfaces/FormRule.md)
- [FormValidateResult](../api/Form/interfaces/FormValidateResult.md)
- [FormItemProps](../api/Form/interfaces/FormItemProps.md)
- [FormItemSlots](../api/Form/interfaces/FormItemSlots.md)
- [FormItemExpose](../api/Form/interfaces/FormItemExpose.md)
