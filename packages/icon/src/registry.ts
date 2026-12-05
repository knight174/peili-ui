import { ref } from 'vue';
import type { IconDefinition, IconSvgDefinition } from './props';

const BUILTIN_ICONS: Record<string, IconSvgDefinition> = {
  // Directional
  'chevron-up': {
    elements: [{ tag: 'path', attrs: { d: 'm18 15-6-6-6 6' } }],
  },
  'chevron-down': {
    elements: [{ tag: 'path', attrs: { d: 'm6 9 6 6 6-6' } }],
  },
  'chevron-left': {
    elements: [{ tag: 'path', attrs: { d: 'm15 18-6-6 6-6' } }],
  },
  'chevron-right': {
    elements: [{ tag: 'path', attrs: { d: 'm9 18 6-6-6-6' } }],
  },
  'arrow-up': {
    elements: [
      { tag: 'path', attrs: { d: 'm5 12 7-7 7 7' } },
      { tag: 'path', attrs: { d: 'M12 19V5' } },
    ],
  },
  'arrow-down': {
    elements: [
      { tag: 'path', attrs: { d: 'M12 5v14' } },
      { tag: 'path', attrs: { d: 'm19 12-7 7-7-7' } },
    ],
  },
  'arrow-left': {
    elements: [
      { tag: 'path', attrs: { d: 'm12 19-7-7 7-7' } },
      { tag: 'path', attrs: { d: 'M19 12H5' } },
    ],
  },
  'arrow-right': {
    elements: [
      { tag: 'path', attrs: { d: 'M5 12h14' } },
      { tag: 'path', attrs: { d: 'm12 5 7 7-7 7' } },
    ],
  },
  'external-link': {
    elements: [
      { tag: 'path', attrs: { d: 'M15 3h6v6' } },
      { tag: 'path', attrs: { d: 'M10 14 21 3' } },
      { tag: 'path', attrs: { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' } },
    ],
  },

  // Actions
  plus: {
    elements: [
      { tag: 'path', attrs: { d: 'M5 12h14' } },
      { tag: 'path', attrs: { d: 'M12 5v14' } },
    ],
  },
  minus: {
    elements: [{ tag: 'path', attrs: { d: 'M5 12h14' } }],
  },
  close: {
    elements: [
      { tag: 'path', attrs: { d: 'M18 6 6 18' } },
      { tag: 'path', attrs: { d: 'm6 6 12 12' } },
    ],
  },
  check: {
    elements: [{ tag: 'path', attrs: { d: 'M20 6 9 17l-5-5' } }],
  },
  search: {
    elements: [
      { tag: 'circle', attrs: { cx: 11, cy: 11, r: 8 } },
      { tag: 'path', attrs: { d: 'm21 21-4.3-4.3' } },
    ],
  },
  edit: {
    elements: [
      { tag: 'path', attrs: { d: 'M12 20h9' } },
      {
        tag: 'path',
        attrs: {
          d: 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
        },
      },
    ],
  },
  trash: {
    elements: [
      { tag: 'path', attrs: { d: 'M3 6h18' } },
      { tag: 'path', attrs: { d: 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6' } },
      { tag: 'path', attrs: { d: 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2' } },
    ],
  },
  copy: {
    elements: [
      { tag: 'rect', attrs: { width: 14, height: 14, x: 8, y: 8, rx: 2, ry: 2 } },
      {
        tag: 'path',
        attrs: { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' },
      },
    ],
  },
  refresh: {
    elements: [
      { tag: 'path', attrs: { d: 'M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8' } },
      { tag: 'path', attrs: { d: 'M21 3v5h-5' } },
    ],
  },
  download: {
    elements: [
      { tag: 'path', attrs: { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' } },
      { tag: 'polyline', attrs: { points: '7 10 12 15 17 10' } },
      { tag: 'line', attrs: { x1: 12, x2: 12, y1: 15, y2: 3 } },
    ],
  },
  upload: {
    elements: [
      { tag: 'path', attrs: { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' } },
      { tag: 'polyline', attrs: { points: '17 8 12 3 7 8' } },
      { tag: 'line', attrs: { x1: 12, x2: 12, y1: 3, y2: 15 } },
    ],
  },
  filter: {
    elements: [{ tag: 'polygon', attrs: { points: '22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3' } }],
  },
  menu: {
    elements: [
      { tag: 'line', attrs: { x1: 4, x2: 20, y1: 6, y2: 6 } },
      { tag: 'line', attrs: { x1: 4, x2: 20, y1: 12, y2: 12 } },
      { tag: 'line', attrs: { x1: 4, x2: 20, y1: 18, y2: 18 } },
    ],
  },
  'more-horizontal': {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 1 } },
      { tag: 'circle', attrs: { cx: 19, cy: 12, r: 1 } },
      { tag: 'circle', attrs: { cx: 5, cy: 12, r: 1 } },
    ],
  },
  'more-vertical': {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 1 } },
      { tag: 'circle', attrs: { cx: 12, cy: 5, r: 1 } },
      { tag: 'circle', attrs: { cx: 12, cy: 19, r: 1 } },
    ],
  },

  // Status & Feedback
  info: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
      { tag: 'path', attrs: { d: 'M12 16v-4' } },
      { tag: 'path', attrs: { d: 'M12 8h.01' } },
    ],
  },
  success: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
      { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } },
    ],
  },
  warning: {
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z',
        },
      },
      { tag: 'path', attrs: { d: 'M12 9v4' } },
      { tag: 'path', attrs: { d: 'M12 17h.01' } },
    ],
  },
  error: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
      { tag: 'path', attrs: { d: 'm15 9-6 6' } },
      { tag: 'path', attrs: { d: 'm9 9 6 6' } },
    ],
  },
  help: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
      { tag: 'path', attrs: { d: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3' } },
      { tag: 'path', attrs: { d: 'M12 17h.01' } },
    ],
  },
  alert: {
    viewBox: '0 0 32 32',
    fill: 'currentColor',
    stroke: 'none',
    stroked: false,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M16 1.6C8.047 1.6 1.6 8.047 1.6 16S8.047 30.4 16 30.4 30.4 23.953 30.4 16 23.953 1.6 16 1.6zm0 26.584C9.271 28.184 3.816 22.729 3.816 16S9.271 3.816 16 3.816c6.729 0 12.184 5.455 12.184 12.184 0 6.729-5.455 12.184-12.184 12.184zm1.107-19.939h-2.214v11.077h2.216zm-2.216 13.293h2.216v2.216h-2.214z',
        },
      },
    ],
  },
  'alert-marked': {
    viewBox: '0 0 32 32',
    fill: 'currentColor',
    stroke: 'none',
    stroked: false,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M15.43 27.136c6.354 0 11.525-5.064 11.699-11.376v-.016l2.027-2.026c.068.515.107 1.111.107 1.716 0 7.639-6.193 13.832-13.832 13.832S1.599 23.073 1.599 15.434c0-7.639 6.193-13.832 13.832-13.832a13.81 13.81 0 0111.127 5.614l.027.038-1.526 1.528c-2.14-3.069-5.654-5.053-9.63-5.053-6.464 0-11.704 5.24-11.704 11.704s5.24 11.704 11.704 11.704zm13.188-15.89 2.773-2.773-1.51-1.51-7.256 7.277-2.938-2.933-1.51 1.51 3.68 3.68h1.51l3.51-3.51zm-14.252 3.122v4.256h2.128V7.984h-2.128zm0 8.512v-2.133h2.128v2.128z',
        },
      },
    ],
  },

  // Common UI
  eye: {
    elements: [
      { tag: 'path', attrs: { d: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z' } },
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 3 } },
    ],
  },
  'eye-off': {
    elements: [
      { tag: 'path', attrs: { d: 'M9.88 9.88a3 3 0 1 0 4.24 4.24' } },
      {
        tag: 'path',
        attrs: {
          d: 'M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68',
        },
      },
      {
        tag: 'path',
        attrs: { d: 'M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61' },
      },
      { tag: 'line', attrs: { x1: 2, x2: 22, y1: 2, y2: 22 } },
    ],
  },
  star: {
    elements: [
      {
        tag: 'polygon',
        attrs: {
          points:
            '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
        },
      },
    ],
  },
  heart: {
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
        },
      },
    ],
  },
  bell: {
    elements: [
      { tag: 'path', attrs: { d: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' } },
      { tag: 'path', attrs: { d: 'M10.3 21a1.94 1.94 0 0 0 3.4 0' } },
    ],
  },
  settings: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 3 } },
      {
        tag: 'path',
        attrs: {
          d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z',
        },
      },
    ],
  },
  home: {
    elements: [
      { tag: 'path', attrs: { d: 'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z' } },
      { tag: 'polyline', attrs: { points: '9 22 9 12 15 12 15 22' } },
    ],
  },
  user: {
    elements: [
      { tag: 'path', attrs: { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' } },
      { tag: 'circle', attrs: { cx: 12, cy: 7, r: 4 } },
    ],
  },
  lock: {
    elements: [
      { tag: 'rect', attrs: { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2 } },
      { tag: 'path', attrs: { d: 'M7 11V7a5 5 0 0 1 10 0v4' } },
    ],
  },
  unlock: {
    elements: [
      { tag: 'rect', attrs: { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2 } },
      { tag: 'path', attrs: { d: 'M7 11V7a5 5 0 0 1 9.9-1' } },
    ],
  },
  calendar: {
    elements: [
      { tag: 'rect', attrs: { width: 18, height: 18, x: 3, y: 4, rx: 2, ry: 2 } },
      { tag: 'line', attrs: { x1: 16, x2: 16, y1: 2, y2: 6 } },
      { tag: 'line', attrs: { x1: 8, x2: 8, y1: 2, y2: 6 } },
      { tag: 'line', attrs: { x1: 3, x2: 21, y1: 10, y2: 10 } },
    ],
  },
  clock: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
      { tag: 'polyline', attrs: { points: '12 6 12 12 16 14' } },
    ],
  },
  sun: {
    elements: [
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 4 } },
      { tag: 'path', attrs: { d: 'M12 2v2' } },
      { tag: 'path', attrs: { d: 'M12 20v2' } },
      { tag: 'path', attrs: { d: 'm4.93 4.93 1.41 1.41' } },
      { tag: 'path', attrs: { d: 'm17.66 17.66 1.41 1.41' } },
      { tag: 'path', attrs: { d: 'M2 12h2' } },
      { tag: 'path', attrs: { d: 'M20 12h2' } },
      { tag: 'path', attrs: { d: 'm6.34 17.66-1.41 1.41' } },
      { tag: 'path', attrs: { d: 'm19.07 4.93-1.41 1.41' } },
    ],
  },
  moon: {
    elements: [{ tag: 'path', attrs: { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' } }],
  },
};

const iconRegistry = new Map<string, IconDefinition>(Object.entries(BUILTIN_ICONS));
const registryVersion = ref(0);

/** 判断图标定义是否为结构化 SVG 对象 */
export function isSvgDefinition(def: IconDefinition): def is IconSvgDefinition {
  return (
    typeof def === 'object' &&
    def !== null &&
    'elements' in def &&
    Array.isArray((def as IconSvgDefinition).elements)
  );
}

/** 注册单个自定义图标（支持覆盖已有名称） */
export function registerIcon(name: string, definition: IconDefinition): void {
  iconRegistry.set(name, definition);
  registryVersion.value += 1;
}

/** 批量注册自定义图标 */
export function registerIcons(icons: Record<string, IconDefinition>): void {
  Object.entries(icons).forEach(([name, definition]) => {
    iconRegistry.set(name, definition);
  });
  registryVersion.value += 1;
}

/** 注销指定名称的图标 */
export function unregisterIcon(name: string): boolean {
  const deleted = iconRegistry.delete(name);
  if (deleted) {
    registryVersion.value += 1;
  }
  return deleted;
}

/** 获取已注册图标定义（响应式追踪注册表变更） */
export function getIcon(name: string): IconDefinition | undefined {
  // 读取响应式版本号以建立依赖追踪
  return registryVersion.value >= 0 ? iconRegistry.get(name) : undefined;
}

/** 判断指定名称的图标是否已注册 */
export function hasIcon(name: string): boolean {
  return registryVersion.value >= 0 && iconRegistry.has(name);
}

/** 获取当前已注册的全部图标名称列表 */
export function getRegisteredIconNames(): string[] {
  return registryVersion.value >= 0 ? Array.from(iconRegistry.keys()) : [];
}
