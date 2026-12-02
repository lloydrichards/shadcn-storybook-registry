import preview from "@/.storybook/preview";

import { Label } from "@/bases/radix/components/ui/label";

/**
 * Renders an accessible label associated with controls.
 */
const meta = preview.meta({
  id: "ui-radix-label",
  title: "ui/Label",
  component: Label,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
    },
  },
  args: {
    children: "Your email address",
    htmlFor: "email",
  },
});

export default meta;

/**
 * The default form of the label.
 */
export const Default = meta.story();
