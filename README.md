# shadcn Storybook Registry

This is a registry of [Storybook](https://storybook.js.org/) stories for
[shadcn/ui](https://ui.shadcn.com/) components. It is built from the
[shadcn-registry-template](https://github.com/shadcn-ui/registry-template) and
uses the shadcn CLI to publish separate registries for Base UI, Radix UI, and React Aria.

## How to Use

### Prepare your Storybook project

Start with a React + TypeScript project configured with shadcn/ui and Tailwind
CSS 4. Initialize shadcn/ui before installing stories, and choose the matching
Base UI, Radix UI, or React Aria registry. Installing a story does not configure Storybook.

Use Storybook 11 with the [Next.js + Vite framework](https://storybook.js.org/docs/get-started/frameworks/nextjs-vite)
or [React + Vite framework](https://storybook.js.org/docs/get-started/frameworks/react-vite).
Keep `storybook`, its framework package, and official addons on the same version.
Storybook 10 projects can continue to install the CSF 3 stories from `/v3/radix`,
`/v3/base`, or `/v3/aria`.

### Configure stories and styles

Include the directory where shadcn installs stories in `.storybook/main.ts`.
Install the Docs addon alongside Storybook to enable Autodocs.

```typescript
import { defineMain } from "@storybook/nextjs-vite/node";

export default defineMain({
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
});
```

Export a preview from `.storybook/preview.ts` with your framework's
`definePreview` and import your Tailwind CSS entry point.

```typescript
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";

import "../src/app/globals.css";

export default definePreview({
  addons: [addonDocs()],
  tags: ["autodocs"],
});
```

For React + Vite, use `@storybook/react-vite` in both config files and import
your Vite app's CSS, such as `../src/index.css`. Keep the Tailwind PostCSS or
Vite plugin active so Storybook generates the utilities.

Add the preview path to the TypeScript config that includes your installed
stories. Use `tsconfig.app.json` in a standard React + Vite project and
`tsconfig.json` in a Next.js project. Keep the existing application paths.

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/.storybook/preview": ["./.storybook/preview.ts"]
    }
  }
}
```

For React + Vite, update `resolve.alias` in `vite.config.ts` too. Keep the
existing plugins. Use an alias array with the preview rule before the general
`@` rule. Storybook reads this Vite config, and Vite applies the first
matching alias.

```typescript
import { fileURLToPath } from "node:url";

// Inside the Vite config:
resolve: {
  alias: [
    {
      find: "@/.storybook/preview",
      replacement: fileURLToPath(
        new URL("./.storybook/preview.ts", import.meta.url),
      ),
    },
    {
      find: "@",
      replacement: fileURLToPath(new URL("./src", import.meta.url)),
    },
  ],
},
```

For projects without `src/`, adjust the story glob, CSS import, and application
alias target to the project root.

The a11y addon is optional for accessibility checks. To run `play` functions in
CI, configure Storybook's [Vitest addon](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon)
and its browser dependencies. Neither addon is required to build the Button
example.

### Add Registry to Your Project

Configure this registry in your `components.json`:

```jsonc
{
  "registries": {
    "@storybook": "https://registry.lloydrichards.dev/v4/radix/{name}.json"
    // For React Aria projects
    // "@storybook": "https://registry.lloydrichards.dev/v4/aria/{name}.json"
    // For Base UI projects
    // "@storybook": "https://registry.lloydrichards.dev/v4/base/{name}.json"
  }
}
```

### Install Components

```bash
# Install using registry namespace
npx shadcn@latest add @storybook/button-story

# Or install directly via URL
npx shadcn@latest add https://registry.lloydrichards.dev/v4/radix/button-story.json
# npx shadcn@latest add https://registry.lloydrichards.dev/v4/base/button-story.json
# npx shadcn@latest add https://registry.lloydrichards.dev/v4/aria/button-story.json
```

You can visit the [storybook registry](https://registry.lloydrichards.dev/) to
browse available components and copy installation commands.

### Use registry examples from Storybook MCP

The Data Table and form stories ship their example components alongside the
stories. Install an item to get the table configuration, form schema, and
validation code used in its MCP examples.

```bash
npx shadcn@latest add @storybook/data-table-story @storybook/form-react-hook-story @storybook/form-tanstack-story
```

Use the registry URL for your component library in `components.json`. The
example modules land in your configured `ui` directory alongside the stories and
can also be imported from app code. For example, with the default shadcn
aliases, import `PaymentsTable` from `@/components/ui/payments-table` for Base UI,
or add the `-radix` or `-aria` suffix for the other registries. Pass an
`onSubmit` callback to the Base UI and Radix forms or `onSave` to the React Aria
forms to receive the validated values.

Other snippets from the registry's live MCP can show imports such as
`@/bases/base/components/ui/button`. In your app, use the installed component
path, such as `@/components/ui/button`.

### Troubleshoot installed stories

- **Stories do not appear:** Check the `stories` glob against the installed file
  location and restart Storybook.
- **Components are unstyled:** Import your application's CSS in `preview.ts` and
  check its Tailwind plugin and shadcn theme variables.
- **`@/components` cannot be resolved:** Match Storybook's alias to TypeScript
  and `components.json`. Check the installed component path.
- **`@/.storybook/preview` cannot be resolved:** Check the TypeScript config
  that includes your stories. In React + Vite, check that the preview alias
  comes before `@` in `vite.config.ts`. Restart Storybook after changing aliases.
- **Variants appear as `unknown` in docs:** This is tracked in
  [#28](https://github.com/lloydrichards/shadcn-storybook-registry/issues/28).
  Framework and version agnosticism is tracked separately in
  [#4](https://github.com/lloydrichards/shadcn-storybook-registry/issues/4).

## How to Contribute

### Getting Started

1. Clone the repository
2. Install the dependencies

   ```bash
   bun install
   ```

3. Run the development server

   ```bash
   bun dev
   ```

4. Add or update the story for each supported library in `registry/`. Use
   the `-base.stories.tsx`, `-radix.stories.tsx`, or `-aria.stories.tsx` suffix.
5. Update the matching `registry.<library>.json` manifests.
6. Build the v4 registries with the command below.

   ```bash
   bun run registry:build
   ```

   The build writes to `public/v4/<library>/`. Keep the committed `public/v3`
   snapshots for Storybook 10 installs.

### Run separate Storybooks

Use `base`, `radix`, or `aria` as the library name in these commands.

| Task | Command |
| --- | --- |
| Start one Storybook on port 6006 | `bun run storybook:<library>` |
| Build one Storybook | `bun run storybook:build:<library>` |
| Test one Storybook | `bun run test:storybook:<library>` |

`bun run storybook` opens Radix UI, the registry website's default.
The chooser at `/storybook/` links to `/storybook/base/`, `/storybook/radix/`,
and `/storybook/aria/`. Each build groups components under `ui/` and tokens
under `design/`. Each story has a library-specific preview URL.

The Aria registry uses shadcn's Aria Vega components. Its catalog excludes
Menubar and Navigation Menu, which Aria Vega does not publish.

`bun run storybook:build` builds all libraries and verifies registry preview
links. `bun run build` also builds the Next.js app. `bun run test` runs the
unit tests and each library's Storybook browser suite.

### Testing

1. Run the local development server

   ```bash
   bun dev
   ```

2. Test a registry item through the local route handler:

   ```bash
   npx shadcn@latest add http://localhost:3000/registry/radix/button-story
   # Or use /registry/base/button-story for the Base UI variant.
   ```

3. Run the project checks:

   ```bash
   bun run lint
   bun run type-check
   bun run test:unit
   bun run test:storybook
   ```

## Documentation

Visit the [shadcn documentation](https://ui.shadcn.com/docs/registry) to view
the full documentation.
