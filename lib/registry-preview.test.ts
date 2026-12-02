import { readFileSync } from "node:fs";
import path from "node:path";
import { toId } from "storybook/internal/csf";
import { loadCsf } from "storybook/internal/csf-tools";
import { describe, expect, it } from "vitest";

import { getRegistryPreviewPath } from "@/lib/registry-preview";
import ariaRegistry from "@/registry.aria.json";
import baseRegistry from "@/registry.base.json";
import radixRegistry from "@/registry.radix.json";

function readStoryId(filePath: string): string {
  const fileName = path.resolve(import.meta.dirname, "..", filePath);
  const { id, title } = loadCsf(readFileSync(fileName, "utf8"), {
    fileName,
    makeTitle: (title) => title ?? "",
  }).parse().meta;
  if (id) return id;
  if (!title) throw new Error(`Missing story title in ${filePath}`);
  return toId(title);
}

for (const [registry, manifest] of [
  ["aria", ariaRegistry],
  ["base", baseRegistry],
  ["radix", radixRegistry],
] as const) {
  describe(`${registry} registry previews`, () => {
    for (const item of manifest.items) {
      if (item.categories.includes("collection")) {
        it(`${item.name} opens the Storybook collection`, () => {
          expect(getRegistryPreviewPath(item, registry)).toBe(
            `/storybook/${registry}/`,
          );
        });
        continue;
      }
      it(`${item.name} opens its story's docs`, () => {
        const storyFiles = item.files.filter((file) =>
          file.path.endsWith(".stories.tsx"),
        );
        expect(storyFiles).toHaveLength(1);
        const id = readStoryId(storyFiles[0].path);
        expect(getRegistryPreviewPath(item, registry)).toBe(
          `/storybook/${registry}/?path=/docs/${id}--docs`,
        );
      });
    }
  });
}
