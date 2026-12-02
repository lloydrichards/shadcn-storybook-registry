import preview from "@/.storybook/preview";

import { Skeleton } from "@/bases/radix/components/ui/skeleton";

/**
 * Use to show a placeholder while content is loading.
 */
const meta = preview.meta({
  id: "ui-radix-skeleton",
  title: "ui/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  argTypes: {},
  parameters: {
    layout: "centered",
  },
});

export default meta;

/**
 * The default form of the skeleton.
 */
export const Default = meta.story({
  render: (args) => (
    <div className="flex items-center space-x-4">
      <Skeleton {...args} className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton {...args} className="h-4 w-[250px]" />
        <Skeleton {...args} className="h-4 w-[200px]" />
      </div>
    </div>
  ),
});
