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

export const PlDialogTrigger = defineComponent({
  name: 'PlDialogTrigger',
  inheritAttrs: false,
  props: {
    dialogId: {
      type: String,
      required: true,
    },
    isOpen: {
      type: Boolean,
      required: true,
    },
    controlsReady: {
      type: Boolean,
      required: true,
    },
    disabled: {
      type: Boolean,
      required: true,
    },
    asChild: {
      type: Boolean,
      required: true,
    },
    setElRef: {
      type: Function as PropType<(el: Element | ComponentPublicInstance | null) => void>,
      default: undefined,
    },
    onTriggerOpen: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    function handleActivate(e: Event) {
      if (props.disabled) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      props.onTriggerOpen();
    }

    function buildChildAria(childProps: Record<string, unknown>) {
      const ariaAttrs: Record<string, unknown> = {};
      if (!hasExplicitAttr(childProps, 'aria-haspopup', 'ariaHaspopup')) {
        ariaAttrs['aria-haspopup'] = 'dialog';
      }
      if (!hasExplicitAttr(childProps, 'aria-expanded', 'ariaExpanded')) {
        ariaAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
      }
      if (
        props.controlsReady
        && !hasExplicitAttr(childProps, 'aria-controls', 'ariaControls')
      ) {
        ariaAttrs['aria-controls'] = props.dialogId;
      }
      if (props.disabled && !hasExplicitAttr(childProps, 'aria-disabled', 'ariaDisabled')) {
        ariaAttrs['aria-disabled'] = 'true';
      }
      return ariaAttrs;
    }

    return () => {
      const rawChildren = slots.default?.() ?? [];
      const flatChildren = flattenVNodes(rawChildren);

      if (flatChildren.length === 0) {
        return null;
      }

      const isSingleElement = flatChildren.length === 1 && flatChildren[0].type !== Text;

      if (props.asChild && isSingleElement) {
        const firstChild = flatChildren[0];
        const childProps = (firstChild.props ?? {}) as Record<string, unknown>;
        const ariaAttrs = buildChildAria(childProps);
        const merged = mergeProps(attrs, ariaAttrs, {
          onClick: handleActivate,
        });
        return cloneVNode(
          firstChild,
          props.setElRef ? { ...merged, ref: props.setElRef } : merged,
          true,
        );
      }

      if (isSingleElement) {
        const firstChild = flatChildren[0];
        const childProps = (firstChild.props ?? {}) as Record<string, unknown>;
        const ariaAttrs = buildChildAria(childProps);
        const enhancedChild = cloneVNode(firstChild, ariaAttrs, true);

        const wrapperAttrs: Record<string, unknown> = {
          class: ['pl-dialog__trigger', { 'pl-dialog__trigger--disabled': props.disabled }],
          onClick: handleActivate,
        };
        const merged = mergeProps(attrs, wrapperAttrs);
        return h(
          'span',
          props.setElRef ? { ...merged, ref: props.setElRef } : merged,
          [enhancedChild],
        );
      }

      const wrapperAttrs: Record<string, unknown> = {
        class: ['pl-dialog__trigger', { 'pl-dialog__trigger--disabled': props.disabled }],
        role: 'button',
        tabindex: props.disabled ? -1 : 0,
        'aria-haspopup': 'dialog',
        'aria-expanded': props.isOpen ? 'true' : 'false',
        'aria-disabled': props.disabled ? 'true' : undefined,
        onClick: handleActivate,
        onKeydown: (e: KeyboardEvent) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleActivate(e);
          } else if (e.key === ' ') {
            e.preventDefault();
          }
        },
        onKeyup: (e: KeyboardEvent) => {
          if (e.key === ' ') {
            handleActivate(e);
          }
        },
      };

      if (props.controlsReady) {
        wrapperAttrs['aria-controls'] = props.dialogId;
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
