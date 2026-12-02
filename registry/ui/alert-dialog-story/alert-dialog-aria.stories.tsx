import preview from "@/.storybook/preview";
import { Button } from "@/bases/aria/components/ui/button";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/bases/aria/components/ui/alert-dialog";
import { expect, userEvent, waitFor, within } from "storybook/test";

/**
 * A modal dialog that interrupts the user with important content and expects
 * a response.
 */
const meta = preview.meta({
  id: "ui-aria-alertdialog",
  title: "ui/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  argTypes: {},
  args: { children: null },
  render: (args) => (
    <AlertDialogTrigger>
      <Button>Open</Button>
      <AlertDialog {...args}>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialog>
    </AlertDialogTrigger>
  ),
  parameters: {
    layout: "centered",
  },
});

export default meta;

/**
 * The default form of the alert dialog.
 */
export const Default = meta.story();

export const ShouldOpenClose = meta.story({
  name: "when alert dialog trigger is pressed, should open the dialog and be able to close it",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, canvas, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("open the alert dialog", async () => {
      await userEvent.click(
        await canvas.getByRole("button", {
          name: /open/i,
        }),
      );
    });

    await step("close the alert dialog", async () => {
      await userEvent.click(
        await canvasBody.getByRole("button", {
          name: /cancel/i,
        }),
        { delay: 100 },
      );
      await waitFor(() =>
        expect(canvasBody.queryByRole("alertdialog")).not.toBeInTheDocument(),
      );
      await expect(canvas.getByRole("button", { name: "Open" })).toHaveFocus();
    });
  },
});
