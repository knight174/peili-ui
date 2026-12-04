import {
  Comment,
  Fragment,
  Text,
  VNode,
  cloneVNode,
  defineComponent,
  h,
  isVNode,
  mergeProps,
  type Component,
  type ComponentPublicInstance,
  type PropType,
  type VNodeArrayChildren,
  type VNodeNormalizedChildren,
} from 'vue';
import type { ButtonType } from './props';

type ClickHandler = (e: MouseEvent) => void;
type MaybeClickHandlers = ClickHandler | ClickHandler[] | undefined;

function invokeHandlers(handlers: MaybeClickHandlers, e: MouseEvent) {
  if (!handlers) {
    return;
  }
  if (Array.isArray(handlers)) {
    handlers.forEach((fn) => fn(e));
    return;
  }
  handlers(e);
}

function flattenVNodes(nodes: VNode[]): VNode[] {
  const result: VNode[] = [];
  nodes.forEach((node) => {
    if (node.type === Comment) {
      return;
    }
    if (node.type === Text && typeof node.children === 'string' && !node.children.trim()) {
      return;
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      result.push(...flattenVNodes(node.children.filter(isVNode)));
      return;
    }
    result.push(node);
  });
  return result;
}

function normalizeElementChildren(children: VNodeNormalizedChildren): VNodeArrayChildren {
  if (children === null || children === undefined) {
    return [];
  }
  if (Array.isArray(children)) {
    return children;
  }
  if (typeof children === 'string') {
    return [children];
  }
  return [];
}

export const PlButtonSlot = defineComponent({
  name: 'PlButtonSlot',
  inheritAttrs: false,
  props: {
    buttonType: {
      type: String as PropType<ButtonType>,
      required: true,
    },
    disabled: {
      type: Boolean,
      required: true,
    },
    loading: {
      type: Boolean,
      required: true,
    },
    icon: {
      type: Boolean,
      required: true,
    },
    onActivate: {
      type: Function as PropType<ClickHandler>,
      required: true,
    },
    setElRef: {
      type: Function as PropType<(el: Element | ComponentPublicInstance | null) => void>,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const rawChildren = slots.default?.() ?? [];
      const flatChildren = flattenVNodes(rawChildren);
      const firstChild = flatChildren.find((node) => node.type !== Text);

      if (!firstChild) {
        return null;
      }

      const childProps = firstChild.props ?? {};
      const isButton = firstChild.type === 'button';
      const isAnchor = firstChild.type === 'a';

      const extra: { [key: string]: unknown } = {};
      if (isButton) {
        if (childProps.type === undefined) {
          extra.type = props.buttonType;
        }
        if (props.disabled) {
          extra.disabled = true;
        } else if (props.loading) {
          extra['aria-disabled'] = 'true';
        }
      } else {
        if (isAnchor && props.disabled) {
          extra.role = 'link';
        }
        if (!isAnchor && props.disabled) {
          extra.tabindex = -1;
        }
        if (props.disabled || props.loading) {
          extra['aria-disabled'] = 'true';
        }
      }

      if (props.loading) {
        extra['aria-busy'] = 'true';
      }

      const childOnClick = childProps.onClick as MaybeClickHandlers;
      const { onClick: attrOnClick, ...restAttrs } = attrs;

      const composedOnClick: ClickHandler = (e: MouseEvent) => {
        if (props.disabled || props.loading) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        invokeHandlers(childOnClick, e);
        invokeHandlers(attrOnClick as MaybeClickHandlers, e);
        props.onActivate(e);
      };

      const merged = mergeProps(restAttrs, extra);
      const cloned = cloneVNode(firstChild, { ...merged, ref: props.setElRef }, true);

      if (cloned.props) {
        if (isAnchor && props.disabled) {
          cloned.props.href = undefined;
        }
        cloned.props.onClick = composedOnClick;
      }

      const prefixNodes = slots.prefix?.() ?? [];
      const suffixNodes = slots.suffix?.() ?? [];
      const hideChildContent = props.icon && props.loading;
      const needsSlotInjection =
        prefixNodes.length > 0 || suffixNodes.length > 0 || hideChildContent;

      if (!needsSlotInjection) {
        return cloned;
      }

      if (typeof cloned.type === 'string') {
        const innerChildren = hideChildContent
          ? []
          : normalizeElementChildren(cloned.children);
        const rebuilt = h(cloned.type, cloned.props ?? undefined, [
          ...prefixNodes,
          ...innerChildren,
          ...suffixNodes,
        ]);
        rebuilt.ref = cloned.ref;
        return rebuilt;
      }

      const origSlots =
        cloned.children && typeof cloned.children === 'object' && !Array.isArray(cloned.children)
          ? (cloned.children as { [name: string]: ((...args: unknown[]) => VNode[]) | undefined })
          : {};

      const wrappedSlots = {
        ...origSlots,
        default: (...slotArgs: unknown[]) => [
          ...prefixNodes,
          ...(hideChildContent ? [] : (origSlots.default?.(...slotArgs) ?? [])),
          ...suffixNodes,
        ],
      };

      const rebuilt = h(cloned.type as Component, cloned.props ?? undefined, wrappedSlots);
      rebuilt.ref = cloned.ref;
      return rebuilt;
    };
  },
});
