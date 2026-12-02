# AGENTS.md

## Project Overview

This is a shadcn/ui Storybook registry focused on component documentation and
distribution. The registry now ships separate Base UI, Radix UI, and React Aria story sets,
with CSF 4 stories for Storybook 11. The v3 outputs are CSF 3 snapshots.

## Quick Commands

- **Dev server**: `bun run storybook:<library>` for `base`, `radix`, or `aria` (port 6006)
- **Build**: `bun run build` (builds Next.js app + Storybook)
- **Test all**: `bun run test`
- **Test Storybook**: `bun run test:storybook` (browser tests for all libraries)
- **Test unit**: `bun run test:unit`
- **Lint**: `bun run lint`
- **Type check**: `bun run type-check`
- **Format**: `bun run format:write`

## Registry Development

### File Structure

- Stories: `registry/**/` with `*-base.stories.tsx`, `*-radix.stories.tsx`, and
  `*-aria.stories.tsx` variants where supported
- Design tokens: `registry/tokens/**/` with library-specific story variants
- Component implementations: `bases/{base,radix,aria}/components/ui/*`
- Registry configs: `registry.base.json`, `registry.radix.json`, and `registry.aria.json`
- Registry outputs: `public/v4/{base,radix,aria}`

### Story Categories

- `ui/ComponentName` - UI component stories in each library build
- `design/TokenName` - Design token stories in each library build

### Story Naming & Documentation

- Name story files with the matching registry suffix, such as `button-aria.stories.tsx`
- Keep titles flat within their category (`ui/...` or `design/...`).
- Set an explicit `id` to preserve existing registry-qualified preview URLs.
- Follow existing JSDoc comment pattern for each story export
- Example:
  `/** Use the 'outline' button to reduce emphasis on secondary actions */`
- Main component gets descriptive JSDoc explaining overall purpose

## Storybook Conventions

### Story Structure

```typescript
import preview from "@/.storybook/preview";
import { Component } from "@/bases/base/components/ui/component";

const meta = preview.meta({
  id: "ui-base-component",
  title: "ui/Component",
  component: Component,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    // Default args here unless story needs variants
  },
});

export default meta;

/** Shows the standard component. */
export const Default = meta.story({});
```

### Required Stories

- `Default`: Basic component usage
- Interactive components with state changes need `play` function test stories
- Common variants: Loading, Disabled, Small, Large, WithIcon as applicable

### Testing Stories

- Use `tags: ["!dev", "!autodocs", "!manifest"]` to keep test-only stories
  out of the sidebar, Autodocs, and MCP docs while keeping them runnable.
- Include both success and error case tests for forms/validation
- Use `play` functions with `userEvent` and `expect` for interactions

## Code Style

### Imports

- **Story imports**: use `@/bases/<library>/components/ui/`
- **Registry output**: postbuild rewrites `@/bases/*/components` to
  `@/components` for published JSON
- **Preview**: import `@/.storybook/preview` for typed story factories
- **Icons**: `lucide-react` for consistent iconography

### TypeScript

- Use `preview.type<{ args: CustomArgs }>()` to declare custom story args
- Prefer explicit types over `any`
- Define schemas with `zod` for forms

## Registry System

### Dependencies

- `registryDependencies`: shadcn/ui components (e.g., `["button", "form"]`)
- `dependencies`: External npm packages (e.g., `["lucide-react", "zod"]`)

### Registry Entry

Each story needs a corresponding entry in its library manifest:

```json
{
  "name": "component-story",
  "title": "Component Story",
  "type": "registry:ui",
  "meta": { "type": "ui", "story": "ui-component" },
  "registryDependencies": ["component"],
  "dependencies": ["external-lib"],
  "files": [
    {
      "path": "registry/ui/component-story/component-base.stories.tsx",
      "type": "registry:component"
    }
  ]
}
```

## Testing Strategy

- **Storybook tests**: Browser-based with Playwright
- **Accessibility**: a11y addon configured with 'todo' level
- **Visual testing**: Stories serve as visual regression tests
- Run `bun run lint && bun run type-check` before completing tasks

## Common Patterns

### Form Components

- Use `react-hook-form` with `zod` validation
- Include both success/error test scenarios
- Use `action()` from Storybook for form submissions

### Charts

- Use `recharts` with `ChartContainer` wrapper
- Define `ChartConfig` for consistent theming
- Support responsive design

### Design Tokens

- Use `getComputedStyle()` to read CSS custom properties
- Display both CSS variable names and computed values
- Organize by functional vs component token types

## Important Notes

- **Focus on registry development**: Most work lives in `registry/`, and component
  implementations live under `bases/`
- **Registry builds**: run `bun run registry:build` to generate all v4
  registries and apply postbuild import rewrites
- **Maintain consistency**: Follow existing patterns in story structure and
  naming
- **Test interactivity**: Add play functions for components with state changes
- **Registry dependencies**: Use correct dependency types (registry vs npm)
- **Always use @/ imports**: Required for registry build system

Always maintain consistency with existing patterns and run quality checks before
completion.
