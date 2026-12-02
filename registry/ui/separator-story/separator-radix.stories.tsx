import preview from "@/.storybook/preview";

import { Separator } from "@/bases/radix/components/ui/separator";

/**
 * Visually or semantically separates content.
 */
const meta = preview.meta({
  id: "ui-radix-separator",
  title: "ui/Separator",
  component: Separator,
  tags: ["autodocs"],
  argTypes: {},
});

export default meta;

/**
 * The default horizontal separator between vertical items.
 */
export const Default = meta.story({
  render: () => (
    <div className="flex flex-col items-center justify-center gap-2">
      <div>Top</div>
      <Separator orientation="horizontal" />
      <div>Bottom</div>
    </div>
  ),
});

/**
 * Use `orientation="vertical"` for a vertical separator between horizontal items.
 */
export const Vertical = meta.story({
  render: () => (
    <div className="flex h-12 items-center justify-center gap-2">
      <div>Left</div>
      <Separator orientation="vertical" />
      <div>Right</div>
    </div>
  ),
});
