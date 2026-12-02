import preview from "@/.storybook/preview";
import { action } from "storybook/actions";
import { expect, userEvent } from "storybook/test";
import { ReactHookFormProfileForm } from "./form-react-hook-example-radix";

/**
 * Building forms with React Hook Form and Zod.
 */
const meta = preview.meta({
  id: "ui-radix-form-react-hook-form",
  title: "ui/Form (React Hook Form)",
  component: ReactHookFormProfileForm,
  tags: ["autodocs"],
  decorators: [
    (Story, { args }) => (
      <Story
        args={{ ...args, onSubmit: args.onSubmit ?? action("onSubmit") }}
      />
    ),
  ],
});

export default meta;

/**
 * Validate a username and pass the submitted values to the form callback.
 */
export const Default = meta.story();

export const ShouldSucceedWhenValidInput = meta.story({
  name: "when typing a valid username, should not show an error message",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvas, step }) => {
    await step("Type a valid username", async () => {
      await userEvent.type(
        await canvas.findByRole("textbox", { name: /username/i }),
        "mockuser",
      );
    });

    await step("Click the submit button", async () => {
      await userEvent.click(
        await canvas.findByRole("button", { name: /submit/i }),
      );
      expect(
        await canvas.queryByText(/username must be at least 6 characters/i, {
          exact: true,
        }),
      ).toBeNull();
    });
  },
});

export const ShouldShowErrorWhenInvalidInput = meta.story({
  name: "when typing a short username, should show an error message",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvas, step }) => {
    await step("Type a short username", async () => {
      await userEvent.type(
        await canvas.findByRole("textbox", { name: /username/i }),
        "fail",
      );
    });

    await step("Click the submit button", async () => {
      await userEvent.click(
        await canvas.findByRole("button", { name: /submit/i }),
      );
      expect(
        await canvas.queryByText(/username must be at least 6 characters/i, {
          exact: true,
        }),
      ).toBeVisible();
    });
  },
});
