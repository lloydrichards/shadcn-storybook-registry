import preview from "@/.storybook/preview";
import {
  BadgeCheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  Plus,
  PlusIcon,
  ShieldAlertIcon,
} from "lucide-react";
import Image from "next/image";
import * as React from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/bases/radix/components/ui/avatar";
import { Button } from "@/bases/radix/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/bases/radix/components/ui/dropdown-menu";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/bases/radix/components/ui/item";

/**
 * A versatile component that you can use to display any content.
 */
const meta = preview.meta({
  id: "ui-radix-item",
  title: "ui/Item",
  component: Item,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "muted"],
    },
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "default",
    size: "default",
  },
});

export default meta;

/**
 * Basic item with title, description, and actions.
 */
export const Default = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>
            A simple item with title and description.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm" asChild>
        <a href="#">
          <ItemMedia>
            <BadgeCheckIcon className="size-5" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          </ItemActions>
        </a>
      </Item>
    </div>
  ),
});

/**
 * Use the `outline` variant to add a visible border to the item.
 */
export const Outline = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemMedia>
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/shadcn.png" alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Software Update Available</ItemTitle>
          <ItemDescription>
            Version 2.0 is now available for download.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Update
          </Button>
        </ItemActions>
      </Item>
    </div>
  ),
});

/**
 * Use the `muted` variant to add a subtle background to the item.
 */
export const Muted = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args} variant="muted">
        <ItemMedia variant="icon">
          <BadgeCheckIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Account Verified</ItemTitle>
          <ItemDescription>
            Your account has been successfully verified.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="ghost">
            Dismiss
          </Button>
        </ItemActions>
      </Item>
    </div>
  ),
});

/**
 * Use the `sm` size for a more compact item layout.
 */
export const Small = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <ItemGroup>
        <Item {...args} variant="outline" size="sm" role="listitem">
          <ItemMedia>
            <Avatar className="size-8">
              <AvatarImage src="https://github.com/shadcn.png" alt="" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>New message from shadcn</ItemTitle>
            <ItemDescription>Hey, how are you doing?</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator aria-hidden="true" />
        <Item variant="outline" size="sm" role="listitem">
          <ItemMedia>
            <Avatar className="size-8">
              <AvatarImage src="https://github.com/maxleiter.png" alt="" />
              <AvatarFallback>ML</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>New message from maxleiter</ItemTitle>
            <ItemDescription>Check out this new feature!</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </div>
  ),
});

/**
 * Item with icon media element.
 */
export const WithIcon = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security Alert</ItemTitle>
          <ItemDescription>
            New login detected from unknown device.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Review
          </Button>
        </ItemActions>
      </Item>
    </div>
  ),
});

/**
 * Items with avatar media elements.
 */
export const WithAvatar = meta.story({
  render: (args) => (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemMedia>
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/evilrabbit.png" alt="" />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Evil Rabbit</ItemTitle>
          <ItemDescription>Last seen 5 months ago</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button
            size="icon-sm"
            variant="outline"
            className="rounded-full"
            aria-label="Invite"
          >
            <Plus />
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia>
          <div className="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale">
            <Avatar className="hidden sm:flex">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar className="hidden sm:flex">
              <AvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>No Team Members</ItemTitle>
          <ItemDescription>
            Invite your team to collaborate on this project.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Invite
          </Button>
        </ItemActions>
      </Item>
    </div>
  ),
});

/**
 * Items with image media elements for music playlist.
 */
export const WithImage = meta.story({
  render: (args) => {
    const music = [
      {
        title: "Midnight City Lights",
        artist: "Neon Dreams",
        album: "Electric Nights",
        duration: "3:45",
      },
      {
        title: "Coffee Shop Conversations",
        artist: "The Morning Brew",
        album: "Urban Stories",
        duration: "4:05",
      },
      {
        title: "Digital Rain",
        artist: "Cyber Symphony",
        album: "Binary Beats",
        duration: "3:30",
      },
    ];

    return (
      <div className="flex w-full max-w-md flex-col gap-6">
        <ul
          // biome-ignore lint/a11y/noRedundantRoles: Safari needs an explicit list role when CSS removes the bullets.
          role="list"
          className="flex flex-col gap-4"
        >
          {music.map((song) => (
            <li key={song.title}>
              <Item {...args} variant="outline" asChild>
                <a href="#">
                  <ItemMedia variant="image">
                    <Image
                      src={`https://avatar.vercel.sh/${song.title}`}
                      alt={song.title}
                      width={32}
                      height={32}
                      className="object-cover grayscale"
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle className="line-clamp-1">
                      {song.title} -{" "}
                      <span className="text-muted-foreground">
                        {song.album}
                      </span>
                    </ItemTitle>
                    <ItemDescription>{song.artist}</ItemDescription>
                  </ItemContent>
                  <ItemContent className="flex-none text-center">
                    <ItemDescription>{song.duration}</ItemDescription>
                  </ItemContent>
                </a>
              </Item>
            </li>
          ))}
        </ul>
      </div>
    );
  },
});

/**
 * Grouped items with separators.
 */
export const WithGroup = meta.story({
  render: (args) => {
    const people = [
      {
        username: "shadcn",
        avatar: "https://github.com/shadcn.png",
        email: "shadcn@vercel.com",
      },
      {
        username: "maxleiter",
        avatar: "https://github.com/maxleiter.png",
        email: "maxleiter@vercel.com",
      },
      {
        username: "evilrabbit",
        avatar: "https://github.com/evilrabbit.png",
        email: "evilrabbit@vercel.com",
      },
    ];

    return (
      <div className="flex w-full max-w-md flex-col gap-6">
        <ItemGroup>
          {people.map((person, index) => (
            <React.Fragment key={person.username}>
              <Item {...args} role="listitem">
                <ItemMedia>
                  <Avatar>
                    <AvatarImage
                      src={person.avatar}
                      alt=""
                      className="grayscale"
                    />
                    <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent className="gap-1">
                  <ItemTitle>{person.username}</ItemTitle>
                  <ItemDescription>{person.email}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label={`Add ${person.username}`}
                  >
                    <PlusIcon />
                  </Button>
                </ItemActions>
              </Item>
              {index !== people.length - 1 && (
                <ItemSeparator aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </ItemGroup>
      </div>
    );
  },
});

/**
 * Items with header sections for model cards.
 */
export const WithHeader = meta.story({
  render: (args) => {
    const models = [
      {
        name: "v0-1.5-sm",
        description: "Everyday tasks and UI generation.",
        image:
          "https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop",
        credit: "Valeria Reverdo on Unsplash",
      },
      {
        name: "v0-1.5-lg",
        description: "Advanced thinking or reasoning.",
        image:
          "https://images.unsplash.com/photo-1610280777472-54133d004c8c?q=80&w=640&auto=format&fit=crop",
        credit: "Michael Oeser on Unsplash",
      },
      {
        name: "v0-2.0-mini",
        description: "Open Source model for everyone.",
        image:
          "https://images.unsplash.com/photo-1602146057681-08560aee8cde?q=80&w=640&auto=format&fit=crop",
        credit: "Cherry Laithang on Unsplash",
      },
    ];

    return (
      <div className="flex w-full max-w-xl flex-col gap-6">
        <ItemGroup className="grid grid-cols-3 gap-4">
          {models.map((model) => (
            <Item key={model.name} {...args} variant="outline" role="listitem">
              <ItemHeader>
                <Image
                  src={model.image}
                  alt={model.name}
                  width={128}
                  height={128}
                  unoptimized
                  className="aspect-square w-full rounded-sm object-cover"
                />
              </ItemHeader>
              <ItemContent>
                <ItemTitle>{model.name}</ItemTitle>
                <ItemDescription>{model.description}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </div>
    );
  },
});

/**
 * Items in a dropdown menu.
 */
export const WithDropdown = meta.story({
  render: (args) => {
    const people = [
      {
        username: "shadcn",
        avatar: "https://github.com/shadcn.png",
        email: "shadcn@vercel.com",
      },
      {
        username: "maxleiter",
        avatar: "https://github.com/maxleiter.png",
        email: "maxleiter@vercel.com",
      },
      {
        username: "evilrabbit",
        avatar: "https://github.com/evilrabbit.png",
        email: "evilrabbit@vercel.com",
      },
    ];

    return (
      <div className="flex min-h-64 w-full max-w-md flex-col items-center gap-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="w-fit">
              Select <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-72 [--radius:0.65rem]" align="end">
            {people.map((person) => (
              <DropdownMenuItem key={person.username} className="p-0">
                <Item {...args} size="sm" className="w-full p-2">
                  <ItemMedia>
                    <Avatar className="size-8">
                      <AvatarImage
                        src={person.avatar}
                        alt=""
                        className="grayscale"
                      />
                      <AvatarFallback>
                        {person.username.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent className="gap-0.5">
                    <ItemTitle>{person.username}</ItemTitle>
                    <ItemDescription>{person.email}</ItemDescription>
                  </ItemContent>
                </Item>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  },
});
