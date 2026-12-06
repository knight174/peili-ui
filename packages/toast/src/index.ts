import { createApp, h } from 'vue';
import PlToast from './toast.vue';
import PlToaster from './toaster.vue';
import { registerAutoHostFactory, toast, useToast } from './store';
import './toast.scss';
import 'virtual:uno.css';

registerAutoHostFactory((toasterId: string) => {
  if (typeof document === 'undefined' || !document.body) {
    return null;
  }
  const hostEl = document.createElement('div');
  hostEl.setAttribute('data-pl-toast-auto-host', toasterId);
  document.body.appendChild(hostEl);
  const app = createApp({
    render: () => h(PlToaster, { toasterId }),
  });
  app.mount(hostEl);
  return {
    unmount: () => {
      app.unmount();
      hostEl.remove();
    },
  };
});

export { PlToast, PlToaster, toast, useToast };
export type { UseToastReturn } from './store';
export * from './props';
