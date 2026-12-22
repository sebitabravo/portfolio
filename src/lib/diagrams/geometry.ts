import type { DiagramEdge } from "./types"

const CORNER_RADIUS = 8

/**
 * Builds an orthogonal SVG path from 2+ axis-aligned vertices.
 * Right-angle corners get rounded quadratic curves (r=8 or clamped to half segment).
 */
export function buildOrthogonalPath(edge: DiagramEdge): string {
  const pts = edge.points
  if (pts.length < 2) return ""

  const segments: string[] = [`M ${pts[0].x},${pts[0].y}`]

  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]
    const curr = pts[i]
    const next = pts[i + 1]

    const isHorizontal = prev.y === curr.y
    const isVertical = prev.x === curr.x
    if (!isHorizontal && !isVertical) {
      throw new Error(`Non-orthogonal diagram segment: (${prev.x},${prev.y}) -> (${curr.x},${curr.y})`)
    }

    const segLen = Math.hypot(curr.x - prev.x, curr.y - prev.y)
    const dirX = Math.sign(curr.x - prev.x)
    const dirY = Math.sign(curr.y - prev.y)

    if (!next) {
      segments.push(isHorizontal ? `H ${curr.x}` : `V ${curr.y}`)
      continue
    }

    const nextLen = Math.hypot(next.x - curr.x, next.y - curr.y)
    const nextDirX = Math.sign(next.x - curr.x)
    const nextDirY = Math.sign(next.y - curr.y)

    if (dirX === nextDirX && dirY === nextDirY) {
      segments.push(isHorizontal ? `H ${curr.x}` : `V ${curr.y}`)
      continue
    }

    const r = Math.min(CORNER_RADIUS, Math.floor(segLen / 2), Math.floor(nextLen / 2))
    const preX = curr.x - dirX * r
    const preY = curr.y - dirY * r
    const postX = curr.x + nextDirX * r
    const postY = curr.y + nextDirY * r

    segments.push(isHorizontal ? `H ${preX}` : `V ${preY}`)
    segments.push(`Q ${curr.x},${curr.y} ${postX},${postY}`)
  }

  return segments.join(" ")
}

/**
 * Computes an opaque mask rect behind an uppercase mono arrow label (8px font, 0.06em tracking).
 * Uses the calibrated 0.62em/char + tracking budget rounded up to the 4px grid.
 */
export function computeLabelMask(
  text: string,
  x: number,
  y: number,
  anchor: "middle" | "start" | "end" = "middle",
): { x: number; y: number; width: number; height: number } {
  const charWidth = 5.6
  const rawW = Math.ceil(text.length * charWidth) + 8
  const width = Math.ceil(rawW / 4) * 4
  const height = 12
  const rectY = y - 9

  if (anchor === "start") {
    return { x: x - 4, y: rectY, width, height }
  }
  if (anchor === "end") {
    return { x: x - width + 4, y: rectY, width, height }
  }
  return { x: Math.round(x - width / 2), y: rectY, width, height }
}

/**
 * Computes the width of a rectangular node type tag (7.5px mono uppercase) on the 4px grid.
 */
export function computeTagWidth(tag: string): number {
  const raw = Math.ceil(tag.length * 5.4) + 10
  return Math.max(28, Math.ceil(raw / 4) * 4)
}
