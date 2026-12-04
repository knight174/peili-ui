import type { Meta, StoryObj } from '@storybook/vue3';
import { fn } from '@storybook/test';
import { PlButton } from '@peili-ui/button';

const meta = {
  title: 'UI/PlButton',
  component: PlButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
    size: {
      control: 'select',
      options: ['xs', 'small', 'default', 'large'],
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    block: { control: 'boolean' },
    icon: { control: 'boolean' },
    href: { control: 'text' },
    target: { control: 'text' },
  },
  args: {
    variant: 'default',
    size: 'default',
    type: 'button',
    disabled: false,
    loading: false,
    block: false,
    icon: false,
    onClick: fn(),
  },
} satisfies Meta<typeof PlButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { PlButton },
    setup() {
      return { args };
    },
    template: '<PlButton v-bind="args">Default Button</PlButton>',
  }),
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
  render: (args) => ({
    components: { PlButton },
    setup() {
      return { args };
    },
    template: '<PlButton v-bind="args">Secondary Button</PlButton>',
  }),
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
  },
  render: (args) => ({
    components: { PlButton },
    setup() {
      return { args };
    },
    template: '<PlButton v-bind="args">Destructive Button</PlButton>',
  }),
};

export const Loading: Story = {
  args: {
    loading: true,
  },
  render: (args) => ({
    components: { PlButton },
    setup() {
      return { args };
    },
    template: '<PlButton v-bind="args">Loading Button</PlButton>',
  }),
};

export const AsLink: Story = {
  args: {
    variant: 'outline',
    href: 'https://github.com/Knight174/peili-ui',
    target: '_blank',
  },
  render: (args) => ({
    components: { PlButton },
    setup() {
      return { args };
    },
    template: '<PlButton v-bind="args">Link Button</PlButton>',
  }),
};
