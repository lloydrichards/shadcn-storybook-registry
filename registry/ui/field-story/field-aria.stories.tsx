import preview from "@/.storybook/preview";
import { expect, userEvent } from "storybook/test";
import * as React from "react";

import { Checkbox } from "@/bases/aria/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/bases/aria/components/ui/field";
import { Input } from "@/bases/aria/components/ui/input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/bases/aria/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/bases/aria/components/ui/select";
import { Slider } from "@/bases/aria/components/ui/slider";
import { Switch } from "@/bases/aria/components/ui/switch";
import { Textarea } from "@/bases/aria/components/ui/textarea";

/**
 * Combine labels, controls, and help text to compose accessible form fields and grouped inputs.
 */
const meta = preview.meta({
  id: "ui-aria-field",
  title: "ui/Field",
  component: Field,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
    },
  },
  parameters: {
    layout: "centered",
  },
  args: {
    orientation: "vertical",
  },
  decorators: (Story) => (
    <div className="w-full min-w-sm max-w-md">
      <Story />
    </div>
  ),
});

export default meta;

/**
 * Field with Input component for text input.
 */
export const Default = meta.story({
  render: (args) => (
    <FieldSet>
      <FieldGroup>
        <Field {...args}>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input id="username" type="text" placeholder="Max Leiter" />
          <FieldDescription>
            Choose a unique username for your account.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
});

/**
 * Field with textarea for longer text input.
 */
export const WithTextarea = meta.story({
  render: (args) => (
    <FieldSet>
      <FieldGroup>
        <Field {...args}>
          <FieldLabel htmlFor="feedback">Feedback</FieldLabel>
          <Textarea
            id="feedback"
            placeholder="Your feedback helps us improve..."
            rows={4}
          />
          <FieldDescription>
            Share your thoughts about our service.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
});

/**
 * Field with Select component for dropdown selections.
 */
export const WithSelect = meta.story({
  render: (args) => (
    <Field {...args}>
      <FieldLabel>Department</FieldLabel>
      <Select aria-label="Department" placeholder="Choose department">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem id="engineering">Engineering</SelectItem>
          <SelectItem id="design">Design</SelectItem>
          <SelectItem id="marketing">Marketing</SelectItem>
          <SelectItem id="sales">Sales</SelectItem>
          <SelectItem id="support">Customer Support</SelectItem>
          <SelectItem id="hr">Human Resources</SelectItem>
          <SelectItem id="finance">Finance</SelectItem>
          <SelectItem id="operations">Operations</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription>
        Select your department or area of work.
      </FieldDescription>
    </Field>
  ),
});

/**
 * Field with Slider component and dynamic value display.
 */
export const WithSlider = meta.story({
  render: () => {
    const [value, setValue] = React.useState<number[]>([200, 800]);
    return (
      <Field>
        <FieldTitle>Price Range</FieldTitle>
        <FieldDescription>
          Set your budget range ($
          <span className="font-medium tabular-nums">{value[0]}</span> -{" "}
          <span className="font-medium tabular-nums">{value[1]}</span>).
        </FieldDescription>
        <Slider
          value={value}
          onChange={setValue}
          maxValue={1000}
          minValue={0}
          step={10}
          className="mt-2 w-full"
          aria-label="Price Range"
        />
      </Field>
    );
  },
});

/**
 * FieldSet with multiple related fields in a grid layout.
 */
export const WithFieldset = meta.story({
  render: () => (
    <div className="w-full max-w-md space-y-6">
      <FieldSet>
        <FieldLegend>Address Information</FieldLegend>
        <FieldDescription>
          We need your address to deliver your order.
        </FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="street">Street Address</FieldLabel>
            <Input id="street" type="text" placeholder="123 Main St" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="city">City</FieldLabel>
              <Input id="city" type="text" placeholder="New York" />
            </Field>
            <Field>
              <FieldLabel htmlFor="zip">Postal Code</FieldLabel>
              <Input id="zip" type="text" placeholder="90502" />
            </Field>
          </div>
        </FieldGroup>
      </FieldSet>
    </div>
  ),
});

/**
 * Field with checkbox inputs using FieldSet structure.
 */
export const WithCheckbox = meta.story({
  render: () => (
    <FieldGroup>
      <FieldSet>
        <FieldLegend variant="label">
          Show these items on the desktop
        </FieldLegend>
        <FieldDescription>
          Select the items you want to show on the desktop.
        </FieldDescription>
        <FieldGroup className="gap-3">
          <Field orientation="horizontal">
            <Checkbox id="finder-pref-9k2-hard-disks-ljj" defaultSelected />
            <FieldLabel
              htmlFor="finder-pref-9k2-hard-disks-ljj"
              className="font-normal"
            >
              Hard disks
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="finder-pref-9k2-external-disks-1yg" />
            <FieldLabel
              htmlFor="finder-pref-9k2-external-disks-1yg"
              className="font-normal"
            >
              External disks
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="finder-pref-9k2-cds-dvds-fzt" />
            <FieldLabel
              htmlFor="finder-pref-9k2-cds-dvds-fzt"
              className="font-normal"
            >
              CDs, DVDs, and iPods
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="finder-pref-9k2-connected-servers-6l2" />
            <FieldLabel
              htmlFor="finder-pref-9k2-connected-servers-6l2"
              className="font-normal"
            >
              Connected servers
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <Field orientation="horizontal">
        <Checkbox id="finder-pref-9k2-sync-folders-nep" defaultSelected />
        <FieldContent>
          <FieldLabel htmlFor="finder-pref-9k2-sync-folders-nep">
            Sync Desktop & Documents folders
          </FieldLabel>
          <FieldDescription>
            Your Desktop & Documents folders are being synced with iCloud Drive.
            You can access them from other devices.
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
});

/**
 * Field with RadioGroup for single selection.
 */
export const WithRadio = meta.story({
  render: () => (
    <FieldSet>
      <FieldLabel>Subscription Plan</FieldLabel>
      <FieldDescription>
        Yearly and lifetime plans offer significant savings.
      </FieldDescription>
      <RadioGroup aria-label="Subscription plan" defaultValue="monthly">
        <Field orientation="horizontal">
          <RadioGroupItem value="monthly" id="plan-monthly" />
          <FieldLabel htmlFor="plan-monthly" className="font-normal">
            Monthly ($9.99/month)
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="yearly" id="plan-yearly" />
          <FieldLabel htmlFor="plan-yearly" className="font-normal">
            Yearly ($99.99/year)
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="lifetime" id="plan-lifetime" />
          <FieldLabel htmlFor="plan-lifetime" className="font-normal">
            Lifetime ($299.99)
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
});

/**
 * Field with Switch in horizontal orientation.
 */
export const WithSwitch = meta.story({
  render: () => (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="2fa">Multi-factor authentication</FieldLabel>
        <FieldDescription>
          Enable multi-factor authentication. If you do not have a two-factor
          device, you can use a one-time code sent to your email.
        </FieldDescription>
      </FieldContent>
      <Switch id="2fa" />
    </Field>
  ),
});

/**
 * Selectable field groups with RadioItem for choice cards.
 */
export const ChoiceCard = meta.story({
  render: () => (
    <FieldGroup>
      <FieldSet>
        <FieldLegend>Compute Environment</FieldLegend>
        <FieldDescription>
          Select the compute environment for your cluster.
        </FieldDescription>
        <RadioGroup aria-label="Compute environment" defaultValue="kubernetes">
          <FieldLabel htmlFor="kubernetes-r2h">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle id="kubernetes-r2h-title">Kubernetes</FieldTitle>
                <FieldDescription>
                  Run GPU workloads on a K8s configured cluster.
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem
                value="kubernetes"
                id="kubernetes-r2h"
                aria-labelledby="kubernetes-r2h-title"
              />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor="vm-z4k">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle id="vm-z4k-title">Virtual Machine</FieldTitle>
                <FieldDescription>
                  Access a VM configured cluster to run GPU workloads.
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem
                value="vm"
                id="vm-z4k"
                aria-labelledby="vm-z4k-title"
              />
            </Field>
          </FieldLabel>
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  ),
});

/** Click a labeled checkbox and observe its new checked state. */
export const ShouldToggleCheckbox = meta.story({
  ...WithCheckbox.input,
  tags: ["!dev", "!autodocs", "!manifest"],
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Hard disks" });
    await expect(checkbox).toBeChecked();
    await userEvent.click(canvas.getByText("Hard disks"));
    await expect(checkbox).not.toBeChecked();
  },
});
