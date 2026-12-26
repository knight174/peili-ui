import { mergeConfigs, Preset, UserConfig } from 'unocss';
import { Theme } from 'unocss/preset-mini';
import {
  baseConfig,
  themeConfig,
  buttonConfig,
  iconConfig,
  inputConfig,
  inputNumberConfig,
  selectConfig,
  dropdownConfig,
  popupConfig,
  tooltipConfig,
  popoverConfig,
  overlayConfig,
  dialogConfig,
  drawerConfig,
  switchConfig,
  checkboxConfig,
  radioConfig,
  textareaConfig,
  toastConfig,
  alertConfig,
  badgeConfig,
  tagConfig,
  separatorConfig,
  cardConfig,
  avatarConfig,
  emptyConfig,
  progressConfig,
  sliderConfig,
  skeletonConfig,
  tabsConfig,
  segmentedConfig,
  collapseConfig,
  breadcrumbConfig,
  paginationConfig,
  formConfig,
  tableConfig,
  calendarConfig,
} from './unocss';

/** 组件名称与预设对象的关系表 */
const configMaps = {
  theme: themeConfig,
  button: buttonConfig,
  icon: iconConfig,
  input: inputConfig,
  'input-number': inputNumberConfig,
  select: selectConfig,
  dropdown: dropdownConfig,
  popup: popupConfig,
  tooltip: tooltipConfig,
  popover: popoverConfig,
  overlay: overlayConfig,
  dialog: dialogConfig,
  drawer: drawerConfig,
  switch: switchConfig,
  checkbox: checkboxConfig,
  radio: radioConfig,
  textarea: textareaConfig,
  toast: toastConfig,
  alert: alertConfig,
  badge: badgeConfig,
  tag: tagConfig,
  separator: separatorConfig,
  card: cardConfig,
  avatar: avatarConfig,
  empty: emptyConfig,
  progress: progressConfig,
  slider: sliderConfig,
  skeleton: skeletonConfig,
  tabs: tabsConfig,
  segmented: segmentedConfig,
  collapse: collapseConfig,
  breadcrumb: breadcrumbConfig,
  pagination: paginationConfig,
  form: formConfig,
  table: tableConfig,
  calendar: calendarConfig,
} satisfies Record<string, UserConfig<Theme>>;

type ConfigKeys = keyof typeof configMaps;

/** 组件库预设选项 */
export interface PeiliuiPresetOptions {
  /** 指定集成哪些组件的 UnoCSS 预设，不设置时默认全部集成 */
  include?: ConfigKeys[];

  /** 指定剔除哪些组件的 UnoCSS 预设 */
  exclude?: ConfigKeys[];
}

/** 组件库预设 */
export function peiliuiPreset(options: PeiliuiPresetOptions = {}): Preset {
  const { include = Object.keys(configMaps) as ConfigKeys[], exclude = [] } = options;

  // 根据 include 和 exclude 选项决定哪些组件的 UnoCSS 预设将要被集成
  const components = new Set<ConfigKeys>();
  include.forEach(key => components.add(key));
  exclude.forEach(key => components.delete(key));
  const configs = Array.from(components)
    .map(component => configMaps[component])
    .filter(item => item);

  // 基础预设任何时候都会生效
  configs.unshift(baseConfig);

  // 合并所有预设
  const mergedConfig = mergeConfigs(configs);

  return {
    name: 'peiliui-preset',
    ...mergedConfig,
  };
}
