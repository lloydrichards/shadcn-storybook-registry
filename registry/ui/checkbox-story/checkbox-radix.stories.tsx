import preview from "@/.storybook/preview";

import { Checkbox } from "@/bases/radix/components/ui/checkbox";
import { Label } from "@/bases/radix/components/ui/label";
import { expect, userEvent, within } from "storybook/test";

/**
 * A control that allows the user to toggle between checked and not checked.
 */
const meta = preview.meta({
  id: "ui-radix-checkbox",
  title: "ui/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    id: "terms",
    disabled: false,
  },
  render: (args) => (
    <div className="flex space-x-2">
      <Checkbox {...args} />
      <Label htmlFor={args.id}>Accept terms and conditions</Label>
    </div>
  ),
  parameters: {
    layout: "centered",
  },
});

export default meta;

/**
 * The default form of the checkbox.
 */
export const Default = meta.story();

/**
 * Use the `disabled` prop to disable the checkbox.
 */
export const Disabled = meta.story({
  args: {
    id: "disabled-terms",
    disabled: true,
  },
});

export const ShouldToggleCheck = meta.story({
  name: "when the checkbox is clicked, should toggle between checked and not checked",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = await canvas.getByRole("checkbox");
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    await userEvent.click(checkbox, { delay: 100 });
    expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox, { delay: 100 });
    expect(checkbox).toBeChecked();
  },
});
