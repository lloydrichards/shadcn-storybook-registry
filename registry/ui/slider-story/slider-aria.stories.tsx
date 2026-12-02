import preview from "@/.storybook/preview";
import { expect, userEvent } from "storybook/test";

import { Slider } from "@/bases/aria/components/ui/slider";

/**
 * An input where the user selects a value from within a given range.
 */
const meta = preview.meta({
  id: "ui-aria-slider",
  title: "ui/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    "aria-label": "Volume",
    defaultValue: 33,
    maxValue: 100,
    step: 1,
  },
});

export default meta;

/**
 * The default form of the slider.
 */
export const Default = meta.story();

/**
 * Use the `orientation` prop to render a vertical slider.
 */
export const Vertical = meta.story({
  args: {
    orientation: "vertical",
    className: "h-40",
  },
});

/**
 * Use the `isDisabled` prop to disable the slider.
 */
export const Disabled = meta.story({
  args: {
    isDisabled: true,
  },
});

/** Adjust the volume one step with the arrow keys. */
export const KeyboardInteraction = meta.story({
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvas }) => {
    const slider = canvas.getByRole("slider");
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(slider).toHaveValue("34");
  },
});
