import preview from "@/.storybook/preview";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/bases/radix/components/ui/popover";
import { expect, userEvent, within } from "storybook/test";

/**
 * Displays rich content in a portal, triggered by a button.
 */
const meta = preview.meta({
  id: "ui-radix-popover",
  title: "ui/Popover",
  component: Popover,
  tags: ["autodocs"],
  argTypes: {},

  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger>Open keyboard shortcuts</PopoverTrigger>
      <PopoverContent aria-label="Keyboard shortcuts">
        <PopoverTitle>Keyboard shortcuts</PopoverTitle>
        <PopoverDescription>
          Press Escape to close this popover.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  ),
  parameters: {
    layout: "centered",
    a11y: { test: "error" },
  },
});

export default meta;

/**
 * The default form of the popover.
 */
export const Default = meta.story();

export const ShouldOpenClose = meta.story({
  name: "when clicking the trigger, should open and close the popover",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("click the trigger to open the popover", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toBeInTheDocument();
    });

    await step("click the trigger to close the popover", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
});
