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

export const PlDropdownTrigger = defineComponent({
  name: 'PlDropdownTrigger',
  inheritAttrs: false,
  props: {
    triggerId: {
      type: String,
      required: true,
    },
    menuId: {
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
    onTriggerKeydown: {
      type: Function as PropType<(e: KeyboardEvent, isFallbackWrapper: boolean) => void>,
      default: undefined,
    },
    onTriggerKeyup: {
      type: Function as PropType<(e: KeyboardEvent, isFallbackWrapper: boolean) => void>,
      default: undefined,
    },
    onTriggerPointerdown: {
      type: Function as PropType<(e: PointerEvent | MouseEvent) => void>,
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
        const extraAttrs: Record<string, unknown> = {};

        if (!hasExplicitAttr(childProps, 'id', 'id')) {
          extraAttrs.id = props.triggerId;
        }

        if (props.active) {
          if (!hasExplicitAttr(childProps, 'aria-haspopup', 'ariaHaspopup')) {
            extraAttrs['aria-haspopup'] = 'menu';
          }
          if (!hasExplicitAttr(childProps, 'aria-expanded', 'ariaExpanded')) {
            extraAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
          }
          if (
            props.controlsReady
            && !hasExplicitAttr(childProps, 'aria-controls', 'ariaControls')
          ) {
            extraAttrs['aria-controls'] = props.menuId;
          }
          extraAttrs.onKeydown = (e: KeyboardEvent) => {
            props.onTriggerKeydown?.(e, false);
          };
          extraAttrs.onKeyup = (e: KeyboardEvent) => {
            props.onTriggerKeyup?.(e, false);
          };
          extraAttrs.onMousedown = (e: MouseEvent) => {
            props.onTriggerPointerdown?.(e);
          };
        }

        const merged = mergeProps(attrs, extraAttrs);
        return cloneVNode(
          firstChild,
          props.setElRef ? { ...merged, ref: props.setElRef } : merged,
          true,
        );
      }

      const wrapperAttrs: Record<string, unknown> = {
        id: props.triggerId,
        class: ['pl-dropdown__trigger', { 'pl-dropdown__trigger--disabled': !props.active }],
      };

      if (props.focusableFallback) {
        wrapperAttrs.tabindex = 0;
      }

      if (props.active) {
        wrapperAttrs['aria-haspopup'] = 'menu';
        wrapperAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
        if (props.controlsReady) {
          wrapperAttrs['aria-controls'] = props.menuId;
        }
        if (props.isClickTrigger) {
          wrapperAttrs.role = 'button';
        }
        wrapperAttrs.onKeydown = (e: KeyboardEvent) => {
          props.onTriggerKeydown?.(e, true);
        };
        wrapperAttrs.onKeyup = (e: KeyboardEvent) => {
          props.onTriggerKeyup?.(e, true);
        };
        wrapperAttrs.onMousedown = (e: MouseEvent) => {
          props.onTriggerPointerdown?.(e);
        };
      } else {
        wrapperAttrs['aria-disabled'] = 'true';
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
