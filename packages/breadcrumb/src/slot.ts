import { defineComponent, h, type PropType } from 'vue';
import { PlAsChild, type ClickHandler } from '@peili-ui/shared';

/**
 * Breadcrumb asChild adapter — delegates to shared PlAsChild with aria-current support.
 */
export const PlBreadcrumbSlot = defineComponent({
  name: 'PlBreadcrumbSlot',
  inheritAttrs: false,
  props: {
    disabled: {
      type: Boolean,
      required: true,
    },
    current: {
      type: Boolean,
      required: true,
    },
    onActivate: {
      type: Function as PropType<ClickHandler>,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    function render() {
      return h(
        PlAsChild,
        {
          ...attrs,
          disabled: props.disabled,
          onActivate: props.onActivate,
          childAttrs: props.current ? { 'aria-current': 'page' } : undefined,
        },
        {
          default: slots.default,
          prefix: slots.prefix,
          suffix: slots.suffix,
        },
      );
    }

    return render;
  },
});
