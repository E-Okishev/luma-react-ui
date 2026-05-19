import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./Button";
import { Icon } from "../Icon";

const meta: Meta<typeof Button> = {
  title: "Components/Button",

  component: Button,

  tags: ["autodocs"],

  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "outlined", "text"],
    },

    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },

    color: {
      control: "select",

      options: [
        "default",
        "accent",
        "dark",
        "success",
        "warning",
        "danger",
        "info",
        "neutral",
      ],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Playground: Story = {
  args: {
    children: "Button",
  },
};

export const Variants: Story = {
  render: () => (
    <>
      <Button>Default</Button>

      <Button variant="outlined">Outlined</Button>

      <Button variant="text">Text</Button>
    </>
  ),
};

export const Colors: Story = {
  render: () => (
    <>
      <Button color="accent">Accent</Button>

      <Button color="success">Success</Button>

      <Button color="warning">Warning</Button>

      <Button color="danger">Danger</Button>

      <Button color="info">Info</Button>
    </>
  ),
};

export const Loading: Story = {
  args: {
    children: "Loading",
    loading: true,
  },
};

export const Icons: Story = {
  render: () => (
    <>
      <Button beforeIcon={<Icon />}>Before</Button>

      <Button afterIcon={<Icon />}>After</Button>

      <Button beforeIcon={<Icon />} afterIcon={<Icon />}>
        Both
      </Button>
    </>
  ),
};
