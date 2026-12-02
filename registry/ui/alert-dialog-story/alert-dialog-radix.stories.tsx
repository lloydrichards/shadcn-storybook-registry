import preview from "@/.storybook/preview";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/bases/radix/components/ui/alert-dialog";
import { expect, waitFor, within } from "storybook/test";

/**
 * A modal dialog that interrupts the user with important content and expects
 * a response.
 */
const meta = preview.meta({
  id: "ui-radix-alertdialog",
  title: "ui/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  argTypes: {},
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger>Open</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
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
  play: async ({ canvasElement, canvas, step, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open" });

    await step("Open the alert dialog", async () => {
      await userEvent.click(trigger);
      await waitFor(() =>
        expect(
          body.getByRole("alertdialog", { name: "Are you absolutely sure?" }),
        ).toBeVisible(),
      );
    });

    await step("Cancel to dismiss the dialog and return focus", async () => {
      const dialog = body.getByRole("alertdialog");
      await userEvent.click(
        within(dialog).getByRole("button", { name: "Cancel" }),
      );
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await expect(trigger).toHaveFocus();
    });
  },
});
