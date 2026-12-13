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
  type PropType,
  type VNodeArrayChildren,
  type VNodeNormalizedChildren,
} from 'vue';

export type ClickHandler = (e: MouseEvent) => void;
export type MaybeClickHandlers = ClickHandler | ClickHandler[] | undefined;

export function invokeClickHandlers(handlers: MaybeClickHandlers, e: MouseEvent) {
  if (!handlers) {
    return;
  }
  if (Array.isArray(handlers)) {
    handlers.forEach((fn) => fn(e));
    return;
  }
  handlers(e);
}

export function flattenVNodes(nodes: VNode[]): VNode[] {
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

export function normalizeElementChildren(
  children: VNodeNormalizedChildren,
): VNodeArrayChildren {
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

/**
 * Generic asChild helper: merges class/attrs/events onto the single default-slot child,
 * optionally injecting `#prefix` / `#suffix` around its content.
 */
export const PlAsChild = defineComponent({
  name: 'PlAsChild',
  inheritAttrs: false,
  props: {
    disabled: {
      type: Boolean,
      default: false,
    },
    onActivate: {
      type: Function as PropType<ClickHandler>,
      required: true,
    },
    childAttrs: {
      type: Object as PropType<Record<string, unknown>>,
      default: undefined,
    },
    clearHrefWhenDisabled: {
      type: Boolean,
      default: true,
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
      const isAnchor = firstChild.type === 'a';

      const extra: Record<string, unknown> = { ...(props.childAttrs ?? {}) };
      if (props.disabled) {
        extra['aria-disabled'] = 'true';
        if (isAnchor) {
          extra.role = 'link';
        } else if (extra.tabindex === undefined) {
          extra.tabindex = -1;
        }
      }

      const childOnClick = childProps.onClick as MaybeClickHandlers;
      const { onClick: attrOnClick, ...restAttrs } = attrs;

      const composedOnClick: ClickHandler = (e: MouseEvent) => {
        if (props.disabled) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        invokeClickHandlers(childOnClick, e);
        invokeClickHandlers(attrOnClick as MaybeClickHandlers, e);
        props.onActivate(e);
      };

      const merged = mergeProps(restAttrs, extra);
      const cloned = cloneVNode(firstChild, merged, true);

      if (cloned.props) {
        if (isAnchor && props.disabled && props.clearHrefWhenDisabled) {
          cloned.props.href = undefined;
        }
        cloned.props.onClick = composedOnClick;
      }

      const prefixNodes = slots.prefix?.() ?? [];
      const suffixNodes = slots.suffix?.() ?? [];
      if (prefixNodes.length === 0 && suffixNodes.length === 0) {
        return cloned;
      }

      if (typeof cloned.type === 'string') {
        const innerChildren = normalizeElementChildren(cloned.children);
        return h(cloned.type, cloned.props ?? undefined, [
          ...prefixNodes,
          ...innerChildren,
          ...suffixNodes,
        ]);
      }

      const origSlots =
        cloned.children && typeof cloned.children === 'object' && !Array.isArray(cloned.children)
          ? (cloned.children as Record<string, ((...args: unknown[]) => VNode[]) | undefined>)
          : {};

      return h(cloned.type as Component, cloned.props ?? undefined, {
        ...origSlots,
        default: (...slotArgs: unknown[]) => [
          ...prefixNodes,
          ...(origSlots.default?.(...slotArgs) ?? []),
          ...suffixNodes,
        ],
      });
    };
  },
});
