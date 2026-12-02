import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import preview from "@/.storybook/preview";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/bases/radix/components/ui/combobox";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/bases/radix/components/ui/input-group";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

/**
 * Use a combobox when users need to filter a list before choosing one or
 * more values. Give the search input and the popup toggle distinct names.
 *
 * @summary Search suggestions and select one or more values.
 */
const meta = preview.meta({
  id: "ui-radix-combobox",
  title: "ui/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  parameters: { layout: "centered", a11y: { test: "error" } },
  render: (args) => (
    <Combobox {...args} items={frameworks}>
      <InputGroup className="w-72">
        <ComboboxPrimitive.Input
          aria-label="Framework"
          placeholder="Select a framework"
          render={<InputGroupInput />}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton asChild size="icon-xs" tabIndex={-1}>
            <ComboboxTrigger aria-label="Show frameworks" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList aria-label="Framework suggestions">
          {(item: string) => (
            <ComboboxItem key={item} value={item} disabled={item === "Nuxt.js"}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
});

export default meta;

/** Search the frameworks, with Nuxt.js unavailable for selection. */
export const Default = meta.story();

/** Disable the combobox when the selection cannot be changed. */
export const Disabled = meta.story({ args: { disabled: true } });

/** Start with a selection and let the user clear it. */
export const WithClear = meta.story({
  render: () => (
    <Combobox items={frameworks} defaultValue="Next.js">
      <ComboboxInput
        aria-label="Framework"
        placeholder="Select a framework"
        showTrigger={false}
        className="w-72"
      >
        <ComboboxPrimitive.Clear
          aria-label="Clear selection"
          className="px-2 text-xs"
        >
          Clear
        </ComboboxPrimitive.Clear>
      </ComboboxInput>
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList aria-label="Framework suggestions">
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
});

function MultipleExample() {
  const [value, setValue] = useState<string[]>(["Next.js"]);
  const anchor = useComboboxAnchor();

  return (
    <Combobox
      items={frameworks}
      multiple
      value={value}
      onValueChange={setValue}
    >
      <ComboboxChips ref={anchor} className="w-80">
        <ComboboxValue>
          {value.map((item) => (
            <ComboboxChip key={item} showRemove={false}>
              {item}
              <ComboboxPrimitive.ChipRemove
                aria-label="Remove selection"
                className="px-1"
              >
                ×
              </ComboboxPrimitive.ChipRemove>
            </ComboboxChip>
          ))}
        </ComboboxValue>
        <ComboboxChipsInput
          aria-label="Frameworks"
          placeholder="Add a framework"
        />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList aria-label="Framework suggestions">
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

/** Select several frameworks and remove individual selections with their chip buttons. */
export const Multiple = meta.story({ render: () => <MultipleExample /> });

/** Searching narrows the suggestions and selecting an option updates the input. */
export const ShouldSearchAndSelect = meta.story({
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const input = canvas.getByRole("combobox", { name: "Framework" });
    await userEvent.click(
      canvas.getByRole("button", { name: "Show frameworks" }),
    );
    await waitFor(() => expect(input).toHaveAttribute("aria-expanded", "true"));
    await userEvent.type(input, "sve");
    await userEvent.click(
      await body.findByRole("option", { name: "SvelteKit" }),
    );
    await expect(input).toHaveValue("SvelteKit");
    await expect(input).toHaveAttribute("aria-expanded", "false");
  },
});

/** An unmatched search explains that there are no suggestions. */
export const ShouldShowEmptyResults = meta.story({
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox", {
      name: "Framework",
    });
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.type(input, "unavailable framework");
    await expect(await body.findByText("No frameworks found.")).toBeVisible();
    await expect(body.queryByRole("option")).not.toBeInTheDocument();
  },
});

/** Arrow keys select a suggestion, and Escape dismisses the reopened list. */
export const ShouldNavigateWithKeyboard = meta.story({
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox", {
      name: "Framework",
    });
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(input).toHaveValue("Next.js");
    await userEvent.keyboard("{ArrowDown}");
    await expect(input).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(input).toHaveAttribute("aria-expanded", "false");
    await expect(input).toHaveValue("Next.js");
  },
});

/** Clearing removes the selected value and returns the input to its placeholder. */
export const ShouldClearSelection = meta.story({
  ...WithClear.input,
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox", { name: "Framework" });
    await expect(input).toHaveValue("Next.js");
    await userEvent.click(
      canvas.getByRole("button", { name: "Clear selection" }),
    );
    await expect(input).toHaveValue("");
  },
});

/** Multiple selection adds a chip, and its remove button removes only that value. */
export const ShouldAddAndRemoveSelection = meta.story({
  ...Multiple.input,
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Frameworks" }),
      "sve",
    );
    await userEvent.click(
      await body.findByRole("option", { name: "SvelteKit" }),
    );
    await expect(canvas.getByText("SvelteKit")).toBeVisible();
    await userEvent.click(
      within(canvas.getByText("SvelteKit")).getByRole("button", {
        name: "Remove selection",
      }),
    );
    await waitFor(() =>
      expect(canvas.queryByText("SvelteKit")).not.toBeInTheDocument(),
    );
    await expect(canvas.getByText("Next.js")).toBeVisible();
  },
});
