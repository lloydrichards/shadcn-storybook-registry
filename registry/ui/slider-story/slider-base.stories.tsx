import preview from "@/.storybook/preview";

import { Slider } from "@/bases/base/components/ui/slider";

/**
 * An input where the user selects a value from within a given range.
 */
const meta = preview.meta({
  id: "ui-base-slider",
  title: "ui/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    defaultValue: [33],
    max: 100,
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
 * Use the `disabled` prop to disable the slider.
 */
export const Disabled = meta.story({
  args: {
    disabled: true,
  },
});
