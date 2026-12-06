import {
  Comment,
  Fragment,
  Text,
  VNode,
  cloneVNode,
  defineComponent,
  isVNode,
  mergeProps,
  type ComponentPublicInstance,
  type PropType,
} from 'vue';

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

export const PlAlertSlot = defineComponent({
  name: 'PlAlertSlot',
  inheritAttrs: false,
  props: {
    disabled: {
      type: Boolean,
      required: true,
    },
    loading: {
      type: Boolean,
      required: true,
    },
    href: {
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
    setElRef: {
      type: Function as PropType<(el: Element | ComponentPublicInstance | null) => void>,
      default: undefined,
    },
    onActivate: {
      type: Function as PropType<(e: MouseEvent) => void>,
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

      const isBlocked = props.disabled || props.loading;
      const isAnchor = firstChild.type === 'a';
      const childProps = (firstChild.props ?? {}) as Record<string, unknown>;

      const extraProps: Record<string, unknown> = {
        onClick: (e: MouseEvent) => {
          props.onActivate(e);
        },
      };

      if (isAnchor) {
        if (isBlocked) {
          extraProps.href = undefined;
          extraProps.tabindex = -1;
        } else if (props.href && !childProps.href) {
          extraProps.href = props.href;
        }
        const effectiveTarget = (childProps.target as string | undefined) ?? props.target;
        if (props.target && !childProps.target) {
          extraProps.target = props.target;
        }
        if (props.rel && !childProps.rel) {
          extraProps.rel = props.rel;
        } else if (effectiveTarget === '_blank' && !childProps.rel) {
          extraProps.rel = 'noopener noreferrer';
        }
      }

      const merged = mergeProps(attrs, extraProps);
      return cloneVNode(
        firstChild,
        props.setElRef ? { ...merged, ref: props.setElRef } : merged,
        true,
      );
    };
  },
});
