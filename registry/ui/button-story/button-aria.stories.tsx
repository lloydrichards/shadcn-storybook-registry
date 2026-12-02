import preview from "@/.storybook/preview";
import { Loader2, Mail } from "lucide-react";

import { Button } from "@/bases/aria/components/ui/button";

/**
 * Use a button for actions such as submitting a form or opening a dialog.
 *
 * @summary Trigger an action with a text or icon button.
 */
const meta = preview.meta({
  id: "ui-aria-button",
  title: "ui/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
    },
    size: {
      control: "select",
      options: [
        "default",
        "xs",
        "sm",
        "lg",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
      ],
      if: { arg: "variant", neq: "link" },
    },
    children: {
      control: "text",
    },
    isDisabled: {
      control: "boolean",
    },
  },
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "default",
    size: "default",
    children: "Button",
    isDisabled: false,
  },
});

export default meta;

/**
 * The default form of the button, used for primary actions and commands.
 */
export const Default = meta.story();

/**
 * Prevent repeat submissions and show progress while an action is pending.
 */
export const Loading = meta.story({
  render: (args) => (
    <Button {...args}>
      <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" />
      Saving…
    </Button>
  ),
  args: {
    variant: "outline",
    "aria-busy": true,
    isDisabled: true,
  },
});

/**
 * When space is limited, give the icon-only button a name that describes the action.
 */
export const Icon = meta.story({
  args: {
    variant: "secondary",
    size: "icon",
    "aria-label": "Open inbox",
    children: <Mail aria-hidden="true" />,
  },
});

/**
 * Use the `outline` button to reduce emphasis on secondary actions, such as
 * canceling or dismissing a dialog.
 */
export const Outline = meta.story({
  args: {
    variant: "outline",
  },
});

/**
 * Use the `ghost` button is minimalistic and subtle, for less intrusive
 * actions.
 */
export const Ghost = meta.story({
  args: {
    variant: "ghost",
  },
});

/**
 * Use the `secondary` button to call for less emphasized actions, styled to
 * complement the primary button while being less conspicuous.
 */
export const Secondary = meta.story({
  args: {
    variant: "secondary",
  },
});

/**
 * Use the `destructive` button to indicate errors, alerts, or the need for
 * immediate attention.
 */
export const Destructive = meta.story({
  args: {
    variant: "destructive",
  },
});

/**
 * Use the `link` button to reduce emphasis on tertiary actions, such as
 * hyperlink or navigation, providing a text-only interactive element.
 */
export const Link = meta.story({
  args: {
    variant: "link",
  },
});

/**
 * Add an icon element to a button to enhance visual communication and
 * providing additional context for the action.
 */
export const WithIcon = meta.story({
  render: (args) => (
    <Button {...args}>
      <Mail className="mr-2 h-4 w-4" /> Login with Email Button
    </Button>
  ),
  args: {
    ...Secondary.input.args,
  },
});

/**
 * Use the `sm` size for a smaller button, suitable for interfaces needing
 * compact elements without sacrificing usability.
 */
export const Small = meta.story({
  args: {
    size: "sm",
  },
});

/**
 * Use the `lg` size for a larger button, offering better visibility and
 * easier interaction for users.
 */
export const Large = meta.story({
  args: {
    size: "lg",
  },
});

/**
 * Use the `icon-sm` size for a smaller icon-only button.
 */
export const IconSmall = meta.story({
  args: {
    variant: "secondary",
    size: "icon-sm",
    "aria-label": "Open inbox",
    children: <Mail aria-hidden="true" />,
  },
});

/**
 * Use the `icon-lg` size for a larger icon-only button.
 */
export const IconLarge = meta.story({
  args: {
    variant: "secondary",
    size: "icon-lg",
    "aria-label": "Open inbox",
    children: <Mail aria-hidden="true" />,
  },
});

/**
 * Add the `isDisabled` prop to prevent interactions with the button.
 */
export const Disabled = meta.story({
  args: {
    isDisabled: true,
  },
});
