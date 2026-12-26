import type { ThemeCssVarsConfig } from './theme';
import type { ButtonCssVarsConfig } from './component/button';
import type { IconCssVarsConfig } from './component/icon';
import type { InputCssVarsConfig } from './component/input';
import type { InputNumberCssVarsConfig } from './component/input-number';
import type { SelectCssVarsConfig } from './component/select';
import type { DropdownCssVarsConfig } from './component/dropdown';
import type { PopupCssVarsConfig } from './component/popup';
import type { TooltipCssVarsConfig } from './component/tooltip';
import type { PopoverCssVarsConfig } from './component/popover';
import type { OverlayCssVarsConfig } from './component/overlay';
import type { DialogCssVarsConfig } from './component/dialog';
import type { DrawerCssVarsConfig } from './component/drawer';
import type { SwitchCssVarsConfig } from './component/switch';
import type { CheckboxCssVarsConfig } from './component/checkbox';
import type { RadioCssVarsConfig } from './component/radio';
import type { TextareaCssVarsConfig } from './component/textarea';
import type { ToastCssVarsConfig } from './component/toast';
import type { AlertCssVarsConfig } from './component/alert';
import type { BadgeCssVarsConfig } from './component/badge';
import type { TagCssVarsConfig } from './component/tag';
import type { SeparatorCssVarsConfig } from './component/separator';
import type { CardCssVarsConfig } from './component/card';
import type { AvatarCssVarsConfig } from './component/avatar';
import type { EmptyCssVarsConfig } from './component/empty';
import type { ProgressCssVarsConfig } from './component/progress';
import type { SliderCssVarsConfig } from './component/slider';
import type { SkeletonCssVarsConfig } from './component/skeleton';
import type { TabsCssVarsConfig } from './component/tabs';
import type { SegmentedCssVarsConfig } from './component/segmented';
import type { CollapseCssVarsConfig } from './component/collapse';
import type { BreadcrumbCssVarsConfig } from './component/breadcrumb';
import type { PaginationCssVarsConfig } from './component/pagination';
import type { FormCssVarsConfig } from './component/form';
import type { TableCssVarsConfig } from './component/table';
import type { CalendarCssVarsConfig } from './component/calendar';

/** 导出组件库主题样式的整体类型（semantic ∪ component） */
export interface PeiliuiCssVarsConfig
  extends
  ThemeCssVarsConfig,
  ButtonCssVarsConfig,
  IconCssVarsConfig,
  InputCssVarsConfig,
  InputNumberCssVarsConfig,
  SelectCssVarsConfig,
  DropdownCssVarsConfig,
  PopupCssVarsConfig,
  TooltipCssVarsConfig,
  PopoverCssVarsConfig,
  OverlayCssVarsConfig,
  DialogCssVarsConfig,
  DrawerCssVarsConfig,
  SwitchCssVarsConfig,
  CheckboxCssVarsConfig,
  RadioCssVarsConfig,
  TextareaCssVarsConfig,
  ToastCssVarsConfig,
  AlertCssVarsConfig,
  BadgeCssVarsConfig,
  TagCssVarsConfig,
  SeparatorCssVarsConfig,
  CardCssVarsConfig,
  AvatarCssVarsConfig,
  EmptyCssVarsConfig,
  ProgressCssVarsConfig,
  SliderCssVarsConfig,
  SkeletonCssVarsConfig,
  TabsCssVarsConfig,
  SegmentedCssVarsConfig,
  CollapseCssVarsConfig,
  BreadcrumbCssVarsConfig,
  PaginationCssVarsConfig,
  FormCssVarsConfig,
  TableCssVarsConfig,
  CalendarCssVarsConfig {
  [key: string]: string | undefined;
}

export * from './theme';
export * from './component';
