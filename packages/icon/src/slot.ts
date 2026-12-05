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
} from 'vue';
import type { IconButtonType } from './props';

type ClickHandler = (e: MouseEvent) => void;
type MaybeClickHandlers = ClickHandler | ClickHandler[] | undefined;

function invokeHandlers(handlers: MaybeClickHandlers, e: MouseEvent) {
  if (!handlers) {
    return;
  }
  if (Array.isArray(handlers)) {
    handlers.forEach(fn => fn(e));
    return;
  }
  handlers(e);
}

function flattenVNodes(nodes: VNode[]): VNode[] {
  const result: VNode[] = [];
  nodes.forEach(node => {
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

export const PlIconSlot = defineComponent({
  name: 'PlIconSlot',
  inheritAttrs: false,
  props: {
    buttonType: {
      type: String as PropType<IconButtonType>,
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
    label: {
      type: String as PropType<string | undefined>,
      default: undefined,
    },
    target: {
      type: String as PropType<string | undefined>,
      default: undefined,
    },
    rel: {
      type: String as PropType<string | undefined>,
      default: undefined,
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
      const firstChild = flatChildren.find(node => node.type !== Text);

      if (!firstChild) {
        return null;
      }

      const childProps = firstChild.props ?? {};
      const isButton = firstChild.type === 'button';
      const isAnchor = firstChild.type === 'a';
      const isSvg = firstChild.type === 'svg';

      const hasAccessibleName = Boolean(
        props.label ||
          childProps['aria-label'] ||
          childProps['aria-labelledby'] ||
          attrs['aria-label'] ||
          attrs['aria-labelledby'],
      );

      const extra: { [key: string]: unknown } = {};

      if (props.label && childProps['aria-label'] === undefined) {
        extra['aria-label'] = props.label;
      }

      if (isButton) {
        if (childProps.type === undefined) {
          extra.type = props.buttonType;
        }
        if (props.disabled) {
          extra.disabled = true;
        } else if (props.loading) {
          extra['aria-disabled'] = 'true';
        }
      } else if (isAnchor) {
        if (props.target !== undefined && childProps.target === undefined) {
          extra.target = props.target;
        }
        const effectiveTarget = (childProps.target as string | undefined) ?? props.target;
        if (props.rel !== undefined && childProps.rel === undefined) {
          extra.rel = props.rel;
        } else if (effectiveTarget === '_blank' && childProps.rel === undefined) {
          extra.rel = 'noopener noreferrer';
        }
        if (props.disabled) {
          extra.role = 'link';
        }
        if (props.disabled || props.loading) {
          extra['aria-disabled'] = 'true';
        }
      } else {
        if (hasAccessibleName) {
          if (childProps.role === undefined && attrs.role === undefined) {
            extra.role = 'img';
          }
        } else if (childProps['aria-hidden'] === undefined && attrs['aria-hidden'] === undefined) {
          extra['aria-hidden'] = 'true';
        }
        if (props.disabled) {
          if (childProps.tabindex !== undefined || attrs.tabindex !== undefined) {
            extra.tabindex = -1;
          }
          extra['aria-disabled'] = 'true';
        } else if (props.loading) {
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

      if (!props.loading) {
        return cloned;
      }

      const loadingNodes = slots.loading?.() ?? [];
      if (isSvg) {
        const svgProps = mergeProps(cloned.props ?? {}, {
          class: 'pl-icon__spinner',
          viewBox: '0 0 16 16',
          fill: 'none',
        });
        const rebuiltSvg = h('svg', svgProps, [
          h('circle', {
            class: 'pl-icon__spinner-track',
            cx: 8,
            cy: 8,
            r: 6,
            stroke: 'currentColor',
            'stroke-width': 2,
          }),
          h('path', {
            class: 'pl-icon__spinner-arc',
            d: 'M14 8a6 6 0 0 0-6-6',
            stroke: 'currentColor',
            'stroke-width': 2,
            'stroke-linecap': 'round',
          }),
        ]);
        rebuiltSvg.ref = cloned.ref;
        return rebuiltSvg;
      }

      if (typeof cloned.type === 'string') {
        const rebuilt = h(cloned.type, cloned.props ?? undefined, loadingNodes);
        rebuilt.ref = cloned.ref;
        return rebuilt;
      }

      const origSlots =
        cloned.children && typeof cloned.children === 'object' && !Array.isArray(cloned.children)
          ? (cloned.children as { [name: string]: ((...args: unknown[]) => VNode[]) | undefined })
          : {};

      const wrappedSlots = {
        ...origSlots,
        default: () => loadingNodes,
      };

      const rebuilt = h(cloned.type as Component, cloned.props ?? undefined, wrappedSlots);
      rebuilt.ref = cloned.ref;
      return rebuilt;
    };
  },
});
