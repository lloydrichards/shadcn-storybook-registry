import preview from "@/.storybook/preview";
import { expect } from "storybook/test";

import { ScrollArea } from "@/bases/aria/components/ui/scroll-area";

/**
 * Augments native scroll functionality for custom, cross-browser styling.
 */
const meta = preview.meta({
  id: "ui-aria-scrollarea",
  title: "ui/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
    },
  },
  args: {
    role: "region",
    "aria-label": "The Jokester story",
    tabIndex: 0,
    className: "h-32 w-80 rounded-md border p-4",
    children:
      "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop Jokester. And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started laughing, they couldn't stop. The king was so angry that he banished Jokester from the kingdom, but the people still laughed, and they laughed, and they laughed. And they all lived happily ever after.",
  },
  parameters: {
    layout: "centered",
    a11y: { test: "error" },
  },
});

export default meta;

/** Make a text-only scroll area reachable by keyboard. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const region = canvas.getByRole("region", { name: "The Jokester story" });
    await expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
    await userEvent.tab();
    await expect(region).toHaveFocus();
  },
});
