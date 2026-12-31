import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const expectedUses = {
  ".github/workflows/ci.yml": [
    "actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1",
    "oven-sh/setup-bun@0c5077e51419868618aeaa5fe8019c62421857d6 # v2.2.0",
    "actions/cache@55cc8345863c7cc4c66a329aec7e433d2d1c52a9 # v6.1.0",
    "actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0",
    "actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2",
  ],
  ".github/workflows/lighthouse.yml": [
    "actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1",
    "oven-sh/setup-bun@0c5077e51419868618aeaa5fe8019c62421857d6 # v2.2.0",
    "actions/cache@55cc8345863c7cc4c66a329aec7e433d2d1c52a9 # v6.1.0",
    "actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0",
    "treosh/lighthouse-ci-action@f7e634c1119b73c70851271c2182a2be93d762a1 # 13.8.0",
  ],
} as const;

const usesLine = /^\s*uses:\s*(\S+)\s+#\s+(v?\d+\.\d+\.\d+)\s*$/;

describe("GitHub Actions immutable references", () => {
  it.each(Object.entries(expectedUses))("pins every action in %s", async (path, expected) => {
    const workflow = await readFile(path, "utf8");
    const uses = workflow.split("\n").filter((line) => /^\s*uses:/.test(line));

    expect(uses).toHaveLength(expected.length);
    for (const line of uses) {
      expect(line).toMatch(usesLine);
      expect(line.match(usesLine)?.[1]).toMatch(/^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/);
    }
    expect(uses.map((line) => line.trim().replace(/^uses:\s*/, ""))).toEqual(expected);
  });

  it("schedules weekly updates for GitHub Actions at the repository root", async () => {
    const config = await readFile(".github/dependabot.yml", "utf8");

    expect(config).toMatch(/^version:\s*2\s*$/m);
    expect(config).toMatch(
      /^[ \t]*-[ \t]*package-ecosystem:\s*["']?github-actions["']?\s*\n[ \t]*directory:\s*["']?\/["']?\s*\n[ \t]*schedule:\s*\n[ \t]*interval:\s*["']?weekly["']?/m,
    );
  });

  it("gates automated Bun updates behind a 14-day cooldown", async () => {
    const config = await readFile(".github/dependabot.yml", "utf8");

    const bun = config.split(/^\s*- package-ecosystem:\s*/m).find((entry) => entry.startsWith("bun\n"));
    expect(bun).toMatch(/directory:\s*\/\s+schedule:\s+interval:\s*weekly\s+cooldown:\s+default-days:\s*14\b/);
    // All release types inherit the same fourteen-day period.
    expect(bun).not.toMatch(/(?:exclude|semver-\w+-days):/);
  });
});
