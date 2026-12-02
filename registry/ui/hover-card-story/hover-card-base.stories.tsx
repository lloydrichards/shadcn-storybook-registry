import preview from "@/.storybook/preview";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/bases/base/components/ui/hover-card";

/**
 * For sighted users to preview content available behind a link.
 */
const meta = preview.meta({
  id: "ui-base-hovercard",
  title: "ui/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  argTypes: {},
  args: {},
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger>Hover</HoverCardTrigger>
      <HoverCardContent>
        The React Framework - created and maintained by @vercel.
      </HoverCardContent>
    </HoverCard>
  ),
  parameters: {
    layout: "centered",
  },
});

export default meta;

/**
 * The default form of the hover card.
 */
export const Default = meta.story();

/**
 * Use the `delay` and `closeDelay` props to control the delay before the
 * hover card opens and closes.
 */
export const Instant = meta.story({
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger delay={0} closeDelay={0}>
        Hover
      </HoverCardTrigger>
      <HoverCardContent>
        The React Framework - created and maintained by @vercel.
      </HoverCardContent>
    </HoverCard>
  ),
});

export const ShouldShowOnHover = meta.story({
  name: "when hovering over trigger, should show hover card content",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("Hover over the trigger element", async () => {
      await userEvent.hover(await canvasBody.findByText(/hover/i));
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.body.querySelector(
            "[data-slot=hover-card-content]",
          ),
        ).toBeVisible(),
      );
    });
    await step("Unhover the trigger element", async () => {
      await userEvent.unhover(await canvasBody.findByText(/hover/i));
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.body.querySelector(
            "[data-slot=hover-card-content]",
          ),
        ).toBeNull(),
      );
    });
  },
});
