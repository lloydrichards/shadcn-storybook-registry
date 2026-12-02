import preview from "@/.storybook/preview";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/bases/radix/components/ui/avatar";

/**
 * An image element with a fallback for representing the user.
 */
const meta = preview.meta({
  id: "ui-radix-avatar",
  title: "ui/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {},
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="https://github.com/shadcn.png" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  ),
  parameters: {
    layout: "centered",
  },
});

export default meta;

/**
 * The default form of the avatar.
 */
export const Default = meta.story();
