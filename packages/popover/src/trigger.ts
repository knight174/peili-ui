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

function hasExplicitAttr(propsObj: Record<string, unknown>, kebab: string, camel: string): boolean {
  return (
    (propsObj[kebab] !== undefined && propsObj[kebab] !== null && propsObj[kebab] !== '')
    || (propsObj[camel] !== undefined && propsObj[camel] !== null && propsObj[camel] !== '')
  );
}

export const PlPopoverTrigger = defineComponent({
  name: 'PlPopoverTrigger',
  inheritAttrs: false,
  props: {
    popoverId: {
      type: String,
      required: true,
    },
    active: {
      type: Boolean,
      required: true,
    },
    controlsReady: {
      type: Boolean,
      required: true,
    },
    isOpen: {
      type: Boolean,
      required: true,
    },
    hasDialogPopup: {
      type: Boolean,
      required: true,
    },
    isClickTrigger: {
      type: Boolean,
      required: true,
    },
    focusableFallback: {
      type: Boolean,
      required: true,
    },
    setElRef: {
      type: Function as PropType<(el: Element | ComponentPublicInstance | null) => void>,
      default: undefined,
    },
    onKeyboardToggle: {
      type: Function as PropType<() => void>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const rawChildren = slots.default?.() ?? [];
      const flatChildren = flattenVNodes(rawChildren);

      if (flatChildren.length === 0) {
        return null;
      }

      const isSingleElement = flatChildren.length === 1 && flatChildren[0].type !== Text;

      if (isSingleElement) {
        const firstChild = flatChildren[0];
        const childProps = (firstChild.props ?? {}) as Record<string, unknown>;
        const ariaAttrs: Record<string, unknown> = {};

        if (props.active) {
          if (!hasExplicitAttr(childProps, 'aria-expanded', 'ariaExpanded')) {
            ariaAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
          }
          if (
            props.controlsReady
            && !hasExplicitAttr(childProps, 'aria-controls', 'ariaControls')
          ) {
            ariaAttrs['aria-controls'] = props.popoverId;
          }
          if (
            props.hasDialogPopup
            && !hasExplicitAttr(childProps, 'aria-haspopup', 'ariaHaspopup')
          ) {
            ariaAttrs['aria-haspopup'] = 'dialog';
          }
        }

        const merged = mergeProps(attrs, ariaAttrs);
        return cloneVNode(
          firstChild,
          props.setElRef ? { ...merged, ref: props.setElRef } : merged,
          true,
        );
      }

      const wrapperAttrs: Record<string, unknown> = {
        class: 'pl-popover__trigger',
      };

      if (props.focusableFallback) {
        wrapperAttrs.tabindex = 0;
      }

      if (props.active) {
        wrapperAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
        if (props.controlsReady) {
          wrapperAttrs['aria-controls'] = props.popoverId;
        }
        if (props.hasDialogPopup) {
          wrapperAttrs['aria-haspopup'] = 'dialog';
        }
        if (props.isClickTrigger) {
          wrapperAttrs.role = 'button';
          wrapperAttrs.onKeydown = (e: KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              props.onKeyboardToggle?.();
            }
          };
        }
      }

      const merged = mergeProps(attrs, wrapperAttrs);
      return h(
        'span',
        props.setElRef ? { ...merged, ref: props.setElRef } : merged,
        rawChildren,
      );
    };
  },
});
