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

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function extractVNodeText(node: VNode): string {
  if (typeof node.children === 'string') {
    return normalizeText(node.children);
  }
  if (Array.isArray(node.children)) {
    return normalizeText(
      node.children
        .map((child) => {
          if (typeof child === 'string') {
            return child;
          }
          if (isVNode(child)) {
            return extractVNodeText(child);
          }
          return '';
        })
        .join(' '),
    );
  }
  return '';
}

function hasExplicitAttr(propsObj: Record<string, unknown>, kebab: string, camel: string): boolean {
  return (
    (propsObj[kebab] !== undefined && propsObj[kebab] !== null && propsObj[kebab] !== '')
    || (propsObj[camel] !== undefined && propsObj[camel] !== null && propsObj[camel] !== '')
  );
}

export const PlTooltipTrigger = defineComponent({
  name: 'PlTooltipTrigger',
  inheritAttrs: false,
  props: {
    tooltipId: {
      type: String,
      required: true,
    },
    active: {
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
    plainContentText: {
      type: String,
      default: '',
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
          if (props.isClickTrigger) {
            if (!hasExplicitAttr(childProps, 'aria-expanded', 'ariaExpanded')) {
              ariaAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
            }
          } else {
            const normalizedHint = normalizeText(props.plainContentText);
            const triggerLabel = normalizeText(
              childProps['aria-label'] ?? childProps.ariaLabel ?? childProps.title,
            ) || extractVNodeText(firstChild);
            const repeatsName = normalizedHint.length > 0 && normalizedHint === triggerLabel;

            if (
              !repeatsName
              && !hasExplicitAttr(childProps, 'aria-describedby', 'ariaDescribedby')
            ) {
              ariaAttrs['aria-describedby'] = props.tooltipId;
            }
          }
        }

        const merged = mergeProps(attrs, ariaAttrs);
        return cloneVNode(firstChild, merged, true);
      }

      const wrapperAttrs: Record<string, unknown> = {
        class: 'pl-tooltip__trigger',
      };

      if (props.focusableFallback) {
        wrapperAttrs.tabindex = 0;
      }

      if (props.active) {
        if (props.isClickTrigger) {
          wrapperAttrs['aria-expanded'] = props.isOpen ? 'true' : 'false';
        } else {
          wrapperAttrs['aria-describedby'] = props.tooltipId;
        }
      }

      return h('span', mergeProps(attrs, wrapperAttrs), rawChildren);
    };
  },
});
