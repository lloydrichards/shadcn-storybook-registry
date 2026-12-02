import type { ComponentProps } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import preview from "@/.storybook/preview";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/bases/base/components/ui/sheet";

/**
 * Use a sheet for supporting controls such as filters or settings. Set
 * `side` on `SheetContent` to choose which edge it opens from.
 *
 * @summary Open supporting content from the edge of the screen.
 */
const meta = preview
  .type<{ args: Pick<ComponentProps<typeof SheetContent>, "side"> }>()
  .meta({
    id: "ui-base-sheet",
    title: "ui/Sheet",
    component: Sheet,
    subcomponents: { SheetContent },
    tags: ["autodocs"],
    argTypes: {
      side: {
        options: ["top", "bottom", "left", "right"],
        control: {
          type: "radio",
        },
      },
    },
    args: {
      side: "right",
    },
    render: (args) => (
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent {...args}>
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose className="hover:underline">Cancel</SheetClose>
            <SheetClose className="rounded bg-primary px-4 py-2 text-primary-foreground">
              Submit
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    ),
    parameters: {
      layout: "centered",
    },
  });

export default meta;

/**
 * Open the sheet from the right to show content alongside the current screen.
 */
export const Default = meta.story();

export const ShouldOpenCloseWithSubmit = meta.story({
  name: "when clicking Submit button, should close the sheet",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      const sheet = await canvasBody.findByRole("dialog");
      await waitFor(() => {
        expect(sheet).toHaveAttribute("data-open");
      });
    });

    await step("close the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /submit/i }),
      );
      await waitFor(() => {
        expect(canvasBody.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });
  },
});

export const ShouldOpenCloseWithCancel = meta.story({
  name: "when clicking Cancel button, should close the sheet",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      const sheet = await canvasBody.findByRole("dialog");
      await waitFor(() => {
        expect(sheet).toHaveAttribute("data-open");
      });
    });

    await step("close the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /cancel/i }),
      );
      await waitFor(() => {
        expect(canvasBody.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });
  },
});

export const ShouldOpenCloseWithClose = meta.story({
  name: "when clicking Close icon, should close the sheet",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      const sheet = await canvasBody.findByRole("dialog");
      await waitFor(() => {
        expect(sheet).toHaveAttribute("data-open");
      });
    });

    await step("close the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /close/i }),
      );
      await waitFor(() => {
        expect(canvasBody.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });
  },
});
