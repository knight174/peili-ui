# 组件总览

PeiliUI 提供基于 Vue 3、TypeScript 与三层语义 Design Token 构建的基础、配置、表单、展示、导航与反馈组件。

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
      { name: 'Form 表单', desc: '表单数据收集、同步与异步校验、状态联动与布局容器，自动串联全部表单原子', link: '/components/form' },
      { name: 'Input 输入框', desc: '文本输入，支持清空、尺寸、只读与前后缀插槽', link: '/components/input' },
      { name: 'InputNumber 数字输入', desc: '数值输入，支持增减按钮、步长精度、边界钳制、四档尺寸与校验状态', link: '/components/input-number' },
      { name: 'Textarea 文本域', desc: '多行文本输入，支持自适应高度、字数统计、可清空、校验状态与输入法安全回车提交', link: '/components/textarea' },
      { name: 'Checkbox 复选框', desc: '多选与二元勾选控件，支持半选联动、多语义变体、四档尺寸、异步拦截与数量受限复选框组', link: '/components/checkbox' },
      { name: 'Radio 单选框', desc: '互斥单选控件，自动同步组级字段名以支持原生方向键导航，支持多语义变体、异步拦截与单选框组', link: '/components/radio' },
      { name: 'Segmented 分段控制器', desc: '紧凑互斥分段选择器，用于视图切换与筛选，支持四档尺寸、通栏、图标与异步拦截', link: '/components/segmented' },
      { name: 'Select 选择器', desc: '基于 Popup 的下拉选择器，支持单选、多选、分组、搜索与校验状态', link: '/components/select' },
      { name: 'Calendar 日历', desc: '月视图日期选择，支持行内面板与基于 Input / Popup 的选择器模式，可限制范围并自定义单元格', link: '/components/calendar' },
      { name: 'Switch 开关', desc: '原生语义的二元状态开关，支持多语义变体、四档尺寸、加载拦截、自定义值与开关组', link: '/components/switch' },
      { name: 'Slider 滑块', desc: '基于原生 range 的数值滑块，支持语义变体、四档尺寸、刻度标记、竖直方向、加载与校验状态', link: '/components/slider' },
    ],
  },
  {
    title: '展示组件',
    items: [
      { name: 'Badge 徽标', desc: '用于附着计数角标、小红点提示、独立徽章与状态圆点标识，支持封顶值、逻辑停靠与脉动动画', link: '/components/badge' },
      { name: 'Tag 标签', desc: '用于分类标记、状态展示、可关闭项与筛选切换，支持多语义变体、异步关闭拦截、多态与标签组', link: '/components/tag' },
      { name: 'Separator 分割线', desc: '语义化水平与垂直分割线，支持虚实线型、四档尺寸、内嵌文案与装饰隐藏', link: '/components/separator' },
      { name: 'Card 卡片', desc: '语义化内容容器卡片，支持多变体阴影、容器查询自适应布局、延展链接、选中态与卡片组', link: '/components/card' },
      { name: 'Avatar 头像', desc: '用户或实体头像展示，支持图片降级链、中英文首字母提取、在线状态点、多态与堆叠头像组', link: '/components/avatar' },
      { name: 'Empty 空状态', desc: '无数据、搜索无结果与异常占位引导，内置多套预设主题插画、多种容器外观与加载态', link: '/components/empty' },
      { name: 'Table 数据表格', desc: '语义化数据表格，复用 Checkbox、Pagination、Empty、Skeleton、Dropdown 与 Tooltip，支持排序、多选、分页与行操作', link: '/components/table' },
      { name: 'Collapse 折叠面板', desc: '基于原生 details/summary 的折叠面板与手风琴，支持互斥展开、标题大纲模式、异步守卫与平滑高度过渡', link: '/components/collapse' },
    ],
  },
  {
    title: '导航组件',
    items: [
      { name: 'Tabs 标签页', desc: '同页内容切换面板，支持四方位布局、键盘方向键导航、自动/手动激活、切换守卫与动态增删', link: '/components/tabs' },
      { name: 'Breadcrumb 面包屑', desc: '展示当前页面层级路径，支持多种视觉变体、长路径折叠展开、单行省略与多态路由链接透传', link: '/components/breadcrumb' },
      { name: 'Pagination 分页器', desc: '复用 Button、Select 与 Input 构建的列表与表格分页栏，支持快跳、每页条数切换、快速跳页与简洁模式', link: '/components/pagination' },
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
      { name: 'Progress 进度条', desc: '基于原生 progress 的线形、环形与仪表盘进度指示器，支持语义状态图标、分段刻度、斜纹流动与不确定态', link: '/components/progress' },
      { name: 'Skeleton 骨架屏', desc: '异步加载内容占位轮廓，支持预设排版、自定义原子模板、合成层动画与防闪烁延迟', link: '/components/skeleton' },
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
