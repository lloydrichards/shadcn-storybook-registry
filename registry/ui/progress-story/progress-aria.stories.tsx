import preview from "@/.storybook/preview";

import { Progress } from "@/bases/aria/components/ui/progress";

/**
 * Displays an indicator showing the completion progress of a task, typically
 * displayed as a progress bar.
 */
const meta = preview.meta({
  id: "ui-aria-progress",
  title: "ui/Progress",
  component: Progress,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    "aria-label": "Progress",
    value: 30,
    maxValue: 100,
  },
});

export default meta;

/**
 * The default form of the progress.
 */
export const Default = meta.story();

/**
 * When the progress is indeterminate.
 */
export const Indeterminate = meta.story({
  args: {
    isIndeterminate: true,
  },
});

/**
 * When the progress is completed.
 */
export const Completed = meta.story({
  args: {
    value: 100,
  },
});
