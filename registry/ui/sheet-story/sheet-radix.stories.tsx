import preview from "@/.storybook/preview";
import type { ComponentProps } from "react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/bases/radix/components/ui/sheet";
import { expect, userEvent, within } from "storybook/test";

/**
 * Extends the Dialog component to display content that complements the main
 * content of the screen.
 */
const meta = preview
  .type<{ args: Pick<ComponentProps<typeof SheetContent>, "side"> }>()
  .meta({
    id: "ui-radix-sheet",
    title: "ui/Sheet",
    component: Sheet,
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

/**
 * The default form of the sheet.
 */
export const Default = meta.story();

export const ShouldOpenCloseWithSubmit = meta.story({
  name: "when clicking Submit button, should close the sheet",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      const sheet = await canvasBody.findByRole("dialog");
      expect(sheet).toBeInTheDocument();
      expect(sheet).toHaveAttribute("data-state", "open");
    });

    await step("close the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /submit/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
});

export const ShouldOpenCloseWithCancel = meta.story({
  name: "when clicking Cancel button, should close the sheet",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      const sheet = await canvasBody.findByRole("dialog");
      expect(sheet).toBeInTheDocument();
      expect(sheet).toHaveAttribute("data-state", "open");
    });

    await step("close the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /cancel/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
});

export const ShouldOpenCloseWithClose = meta.story({
  name: "when clicking Close icon, should close the sheet",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      const sheet = await canvasBody.findByRole("dialog");
      expect(sheet).toBeInTheDocument();
      expect(sheet).toHaveAttribute("data-state", "open");
    });

    await step("close the sheet", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /close/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
});
