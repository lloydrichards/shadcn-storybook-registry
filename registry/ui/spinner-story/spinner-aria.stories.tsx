import preview from "@/.storybook/preview";
import { ArrowUpIcon } from "lucide-react";

import { Badge } from "@/bases/aria/components/ui/badge";
import { Button } from "@/bases/aria/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/bases/aria/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "@/bases/aria/components/ui/input-group";
import {
  Item,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/bases/aria/components/ui/item";
import { Spinner } from "@/bases/aria/components/ui/spinner";

/**
 * An indicator that can be used to show a loading state.
 */
const meta = preview.meta({
  id: "ui-aria-spinner",
  title: "ui/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
});

export default meta;

/** Show a loading indicator. */
export const Default = meta.story();

/**
 * The default spinner with payment processing example.
 */
export const WithItem = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
      <Item variant="muted">
        <ItemMedia>
          <Spinner {...args} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle className="line-clamp-1">Processing payment...</ItemTitle>
        </ItemContent>
        <ItemContent className="flex-none justify-end">
          <span className="text-sm tabular-nums">$100.00</span>
        </ItemContent>
      </Item>
    </div>
  ),
});

/**
 * Add a spinner to a button to indicate a loading state.
 */
export const WithButton = meta.story({
  render: (args) => (
    <Button isDisabled size="sm">
      <Spinner {...args} />
      Loading...
    </Button>
  ),
});

/**
 * You can also use a spinner inside a badge.
 */
export const WithBadge = meta.story({
  render: (args) => (
    <Badge>
      <Spinner {...args} />
      Syncing
    </Badge>
  ),
});

/**
 * Input Group can have spinners inside InputGroupAddon.
 */
export const WithInputGroup = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Send a message..." disabled />
        <InputGroupAddon align="inline-end">
          <Spinner {...args} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Send a message..." disabled />
        <InputGroupAddon align="block-end">
          <Spinner /> Validating...
          <InputGroupButton className="ml-auto" variant="default">
            <ArrowUpIcon />
            <span className="sr-only">Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
});

/**
 * Spinner used in Empty component for loading states.
 */
export const WithEmpty = meta.story({
  render: (args) => (
    <Empty className="w-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner {...args} />
        </EmptyMedia>
        <EmptyTitle>Processing your request</EmptyTitle>
        <EmptyDescription>
          Please wait while we process your request. Do not refresh the page.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Cancel
        </Button>
      </EmptyContent>
    </Empty>
  ),
});
