# 组件总览

PeiliUI 提供基于 Vue 3、TypeScript 与三层语义 Design Token 构建的基础、配置、表单与反馈组件。

<script setup lang="ts">
import { withBase } from 'vitepress';

const groups = [
  {
    title: '基础组件',
    items: [
      { name: 'Button 按钮', desc: '通过 variant 区分外观的操作按钮', link: '/components/button' },
      { name: 'Icon 图标', desc: '语义化矢量图标，支持多来源渲染、旋转加载态、多态与图标组', link: '/components/icon' },
      { name: 'Popup 弹出层', desc: '相对锚点定位的通用浮层底座', link: '/components/popup' },
      { name: 'Overlay 遮罩层', desc: '全屏遮罩底座，支持层叠与点击关闭', link: '/components/overlay' },
    ],
  },
  {
    title: '配置组件',
    items: [
      { name: 'ConfigProvider 配置', desc: '为子树注入语义主题变量，实现局部换肤', link: '/components/config-provider' },
    ],
  },
  {
    title: '表单组件',
    items: [
      { name: 'Input 输入框', desc: '文本输入，支持清空、尺寸、只读与前后缀插槽', link: '/components/input' },
      { name: 'Textarea 文本域', desc: '多行文本输入，支持自适应高度、字数统计、可清空、校验状态与输入法安全回车提交', link: '/components/textarea' },
      { name: 'Checkbox 复选框', desc: '多选与二元勾选控件，支持半选联动、多语义变体、四档尺寸、异步拦截与数量受限复选框组', link: '/components/checkbox' },
      { name: 'Radio 单选框', desc: '互斥单选控件，自动同步组级字段名以支持原生方向键导航，支持多语义变体、异步拦截与单选框组', link: '/components/radio' },
      { name: 'Select 选择器', desc: '基于 Popup 的下拉选择器，支持单选、多选、分组、搜索与校验状态', link: '/components/select' },
      { name: 'Switch 开关', desc: '原生语义的二元状态开关，支持多语义变体、四档尺寸、加载拦截、自定义值与开关组', link: '/components/switch' },
    ],
  },
  {
    title: '反馈组件',
    items: [
      { name: 'Dropdown 下拉菜单', desc: '操作指令菜单，支持多语义变体、四档尺寸、分组与勾选、链接多态、键盘导航与互斥菜单组', link: '/components/dropdown' },
      { name: 'Tooltip 文字提示', desc: '轻量文字提示，支持多语义变体、尺寸、asChild 透传与提示组快速切换', link: '/components/tooltip' },
      { name: 'Popover 气泡卡片', desc: '可交互气泡卡片，支持多语义变体、尺寸、多插槽扩展、加载态、asChild 与互斥卡片组', link: '/components/popover' },
      { name: 'Dialog 对话框', desc: '模态与非模态对话框，支持多语义变体、尺寸布局、加载拦截、asChild 触发与对话框组', link: '/components/dialog' },
      { name: 'Drawer 抽屉', desc: '四方向滑出的模态与非模态抽屉，支持多语义变体、预设尺寸、加载拦截、asChild 触发与抽屉组', link: '/components/drawer' },
      { name: 'Alert 警告提示', desc: '页内常驻状态提示与公告横幅，支持多语义变体、四种视觉风格、异步关闭拦截、多态与提示组', link: '/components/alert' },
      { name: 'Toast 轻提示', desc: '基于 Top Layer 的非阻塞状态通知，支持命令式与声明式用法、多语义变体尺寸、Promise 流转与容器作用域', link: '/components/toast' },
    ],
  },
];
</script>

<div v-for="group in groups" :key="group.title" class="comp-group">
  <h2>{{ group.title }}</h2>
  <ul role="list" class="comp-grid">
    <li v-for="item in group.items" :key="item.link">
      <a :href="withBase(item.link)" class="comp-card">
        <span class="comp-name">{{ item.name }}</span>
        <span class="comp-desc">{{ item.desc }}</span>
      </a>
    </li>
  </ul>
</div>

<style scoped>
.comp-group {
  margin-top: 24px;
}

.comp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
  padding: 0;
  margin: 12px 0 0;
  list-style: none;
}

.comp-grid li {
  margin: 0;
}

.comp-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  padding: 16px;
  text-decoration: none;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.comp-card:hover {
  background-color: rgb(var(--pl-accent) / 0.5);
  border-color: rgb(var(--pl-primary));
}

.comp-card:focus-visible {
  outline: 2px solid rgb(var(--pl-ring));
  outline-offset: 2px;
}

.comp-name {
  font-size: 15px;
  font-weight: 600;
  color: rgb(var(--pl-foreground));
}

.comp-desc {
  font-size: 13px;
  line-height: 1.5;
  color: rgb(var(--pl-muted-foreground));
}
</style>
