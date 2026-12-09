import { describe, expect, it } from "vitest"
import { DIAGRAM_IDS, getDiagram } from "../src/lib/diagrams"
import { buildOrthogonalPath, computeLabelMask, computeTagWidth } from "../src/lib/diagrams/geometry"
import type { DiagramLocale } from "../src/lib/diagrams/types"

const LOCALES: DiagramLocale[] = ["es", "en"]

function rectsOverlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

describe("blog SVG diagrams contract (diagram-design + artifact-diagramming)", () => {
  for (const id of DIAGRAM_IDS) {
    for (const locale of LOCALES) {
      it(`${id} (${locale}) satisfies grid, budget, orthogonal routing, and non-overlap rules`, () => {
        const spec = getDiagram(id, locale)

        // Complexity budget: <= 9 nodes, <= 12 edges, <= 2 focal nodes.
        expect(spec.nodes.length).toBeGreaterThanOrEqual(3)
        expect(spec.nodes.length).toBeLessThanOrEqual(9)
        expect(spec.edges.length).toBeLessThanOrEqual(12)
        expect(spec.nodes.filter((n) => n.role === "focal").length).toBeLessThanOrEqual(2)

        // Accessible naming metadata.
        expect(spec.title.length).toBeGreaterThan(10)
        expect(spec.description.length).toBeGreaterThan(20)
        expect(spec.caption.length).toBeGreaterThan(20)

        // 4px structural grid and viewBox containment for nodes.
        for (const n of spec.nodes) {
          expect(n.x % 4).toBe(0)
          expect(n.y % 4).toBe(0)
          expect(n.w % 4).toBe(0)
          expect(n.h % 4).toBe(0)
          expect(n.x).toBeGreaterThanOrEqual(0)
          expect(n.y).toBeGreaterThanOrEqual(0)
          expect(n.x + n.w).toBeLessThanOrEqual(spec.width)
          expect(n.y + n.h).toBeLessThanOrEqual(spec.height)
        }

        // No overlapping node boxes.
        for (let i = 0; i < spec.nodes.length; i++) {
          for (let j = i + 1; j < spec.nodes.length; j++) {
            expect(rectsOverlap(spec.nodes[i], spec.nodes[j])).toBe(false)
          }
        }

        // Zones stay on 4px grid and inside viewBox.
        for (const z of spec.zones ?? []) {
          expect(z.x % 4).toBe(0)
          expect(z.y % 4).toBe(0)
          expect(z.w % 4).toBe(0)
          expect(z.h % 4).toBe(0)
          expect(z.x + z.w).toBeLessThanOrEqual(spec.width)
          expect(z.y + z.h).toBeLessThanOrEqual(spec.height)
        }

        // Orthogonal connectors only, and label masks never collide with nodes.
        for (const edge of spec.edges) {
          const path = buildOrthogonalPath(edge)
          expect(path.startsWith("M ")).toBe(true)

          if (edge.label) {
            expect(edge.label.text.length).toBeLessThanOrEqual(16)
            const mask = computeLabelMask(edge.label.text, edge.label.x, edge.label.y, edge.label.anchor)
            const maskBox = { x: mask.x, y: mask.y, w: mask.width, h: mask.height }
            for (const n of spec.nodes) {
              expect(
                rectsOverlap(maskBox, n),
                `label "${edge.label.text}" overlaps node "${n.id}" in ${id}/${locale}`,
              ).toBe(false)
            }
          }
        }
      })
    }
  }

  it("handles degenerate paths, collinear continuation, diagonal rejection, and tag sizing", () => {
    expect(buildOrthogonalPath({ points: [{ x: 0, y: 0 }], role: "default" })).toBe("")
    expect(
      buildOrthogonalPath({
        points: [
          { x: 0, y: 0 },
          { x: 20, y: 0 },
          { x: 40, y: 0 },
        ],
        role: "default",
      }),
    ).toBe("M 0,0 H 20 H 40")
    expect(
      buildOrthogonalPath({
        points: [
          { x: 0, y: 0 },
          { x: 0, y: 20 },
          { x: 0, y: 40 },
        ],
        role: "default",
      }),
    ).toBe("M 0,0 V 20 V 40")
    expect(() =>
      buildOrthogonalPath({
        points: [
          { x: 0, y: 0 },
          { x: 12, y: 12 },
        ],
        role: "default",
      }),
    ).toThrow(/Non-orthogonal/)
    expect(computeTagWidth("AI")).toBe(28)
    expect(computeTagWidth("TELEMETRY") % 4).toBe(0)
    expect(computeTagWidth("TELEMETRY")).toBeGreaterThan(28)
    expect(getDiagram("kintumed").locale).toBe("es")
  })
})
