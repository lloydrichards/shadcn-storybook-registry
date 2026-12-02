import preview from "@/.storybook/preview";
import { expect, userEvent } from "storybook/test";

import { Label } from "@/bases/radix/components/ui/label";
import { Switch } from "@/bases/radix/components/ui/switch";

/**
 * A control that allows the user to toggle between checked and not checked.
 */
const meta = preview.meta({
  id: "ui-radix-switch",
  title: "ui/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {},
  parameters: {
    layout: "centered",
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch {...args} aria-label="Airplane Mode" />
      <Label htmlFor={args.id}>Airplane Mode</Label>
    </div>
  ),
});

export default meta;

/**
 * The default form of the switch.
 */
export const Default = meta.story({
  args: {
    id: "default-switch",
  },
});

/**
 * Use the `disabled` prop to disable the switch.
 */
export const Disabled = meta.story({
  args: {
    id: "disabled-switch",
    disabled: true,
  },
});

export const ShouldToggle = meta.story({
  name: "when clicking the switch, should toggle it on and off",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvas, step }) => {
    const switchBtn = await canvas.findByRole("switch", {
      name: "Airplane Mode",
    });

    await step("toggle the switch on", async () => {
      await userEvent.click(switchBtn);
      await expect(switchBtn).toBeChecked();
    });

    await step("toggle the switch off", async () => {
      await userEvent.click(switchBtn);
      await expect(switchBtn).not.toBeChecked();
    });
  },
});
