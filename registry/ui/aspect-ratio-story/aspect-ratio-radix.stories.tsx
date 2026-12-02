import preview from "@/.storybook/preview";
import Image from "next/image";

import { AspectRatio } from "@/bases/radix/components/ui/aspect-ratio";

/**
 * Displays content within a desired ratio.
 */
const meta = preview.meta({
  id: "ui-radix-aspectratio",
  title: "ui/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
  argTypes: {},
  render: (args) => (
    <AspectRatio {...args} className="bg-slate-50 dark:bg-slate-800">
      <Image
        src="https://images.unsplash.com/photo-1576075796033-848c2a5f3696?w=800&dpr=2&q=80"
        alt="Photo by Alvaro Pinot"
        fill
        unoptimized
        className="rounded-md object-cover"
      />
    </AspectRatio>
  ),
  decorators: [
    (Story) => (
      <div className="w-1/2">
        <Story />
      </div>
    ),
  ],
});

export default meta;

/**
 * The default form of the aspect ratio.
 */
export const Default = meta.story({
  args: {
    ratio: 16 / 9,
  },
});

/**
 * Use the `1:1` aspect ratio to display a square image.
 */
export const Square = meta.story({
  args: {
    ratio: 1,
  },
});

/**
 * Use the `4:3` aspect ratio to display a landscape image.
 */
export const Landscape = meta.story({
  args: {
    ratio: 4 / 3,
  },
});

/**
 * Use the `2.35:1` aspect ratio to display a cinemascope image.
 */
export const Cinemascope = meta.story({
  args: {
    ratio: 2.35 / 1,
  },
});
