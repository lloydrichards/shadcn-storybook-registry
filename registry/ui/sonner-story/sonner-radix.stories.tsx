import preview from "@/.storybook/preview";
import { action } from "storybook/actions";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { toast } from "sonner";

import { Button } from "@/bases/radix/components/ui/button";
import { Toaster } from "@/bases/radix/components/ui/sonner";

/**
 * An opinionated toast component for React.
 */
const meta = preview.meta({
  id: "ui-radix-sonner",
  title: "ui/Sonner",
  component: Toaster,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    position: "bottom-right",
  },
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => (
    <div className="flex min-h-96 items-center justify-center space-x-2">
      <Button
        onClick={() =>
          toast("Event has been created", {
            description: new Date().toLocaleString(),
            action: {
              label: "Undo",
              onClick: action("Undo clicked"),
            },
          })
        }
      >
        Show Toast
      </Button>
      <Toaster {...args} />
    </div>
  ),
});

export default meta;

/**
 * The default form of the toaster.
 */
export const Default = meta.story();

export const ShouldShowToast = meta.story({
  name: "when clicking Show Toast button, should show a toast",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    toast.dismiss();
    await waitFor(() =>
      expect(canvasBody.queryByRole("listitem")).not.toBeInTheDocument(),
    );

    const triggerBtn = await canvasBody.findByRole("button", {
      name: /show/i,
    });

    await step("create a toast", async () => {
      await userEvent.click(triggerBtn);
      await waitFor(() =>
        expect(canvasBody.queryByRole("listitem")).toBeInTheDocument(),
      );
    });

    await step("create more toasts", async () => {
      await userEvent.click(triggerBtn);
      await userEvent.click(triggerBtn);
      await waitFor(() =>
        expect(canvasBody.getAllByRole("listitem")).toHaveLength(3),
      );
    });
  },
});

export const ShouldCloseToast = meta.story({
  name: "when clicking the close button, should close the toast",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    toast.dismiss();
    await waitFor(() =>
      expect(canvasBody.queryByRole("listitem")).not.toBeInTheDocument(),
    );

    const triggerBtn = await canvasBody.findByRole("button", {
      name: /show/i,
    });

    await step("create a toast", async () => {
      await userEvent.click(triggerBtn);
    });

    await step("close the toast", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /undo/i }),
      );
      await waitFor(() =>
        expect(canvasBody.queryByRole("listitem")).not.toBeInTheDocument(),
      );
    });
  },
});
