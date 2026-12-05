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

export const PlPopupReferenceSlot = defineComponent({
  name: 'PlPopupReferenceSlot',
  inheritAttrs: false,
  props: {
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

      const merged = mergeProps(attrs);
      return cloneVNode(firstChild, { ...merged, ref: props.setElRef }, true);
    };
  },
});
