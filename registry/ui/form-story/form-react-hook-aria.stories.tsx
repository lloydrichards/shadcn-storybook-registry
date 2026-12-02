import preview from "@/.storybook/preview";
import { action } from "storybook/actions";
import { expect, fn, userEvent, waitFor } from "storybook/test";
import { ReactHookFormProfileForm } from "./form-react-hook-example-aria";

/**
 * Building forms with React Hook Form and Zod.
 */
const meta = preview.meta({
  id: "ui-aria-form-react-hook-form",
  title: "ui/Form (React Hook Form)",
  component: ReactHookFormProfileForm,
  tags: ["autodocs"],
  decorators: [
    (Story, { args }) => (
      <Story args={{ ...args, onSave: args.onSave ?? action("onSubmit") }} />
    ),
  ],
});

export default meta;

/**
 * Validate a username and pass the submitted values to the form callback.
 */
export const Default = meta.story();

export const ShouldSucceedWhenValidInput = meta.story({
  name: "Submit the validated username",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ mount, step }) => {
    const onSave = fn();
    const canvas = await mount(<ReactHookFormProfileForm onSave={onSave} />);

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
      await waitFor(() =>
        expect(onSave).toHaveBeenCalledWith({ username: "mockuser" }),
      );
    });
  },
});

export const ShouldShowErrorWhenInvalidInput = meta.story({
  name: "when typing a short username, should show an error message",
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ mount, step }) => {
    const onSave = fn();
    const canvas = await mount(<ReactHookFormProfileForm onSave={onSave} />);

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
        await canvas.findByText(/username must be at least 6 characters/i, {
          exact: true,
        }),
      ).toBeVisible();
      expect(onSave).not.toHaveBeenCalled();
    });
  },
});
