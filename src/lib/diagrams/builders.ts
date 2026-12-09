import type { DiagramEdge, DiagramNode, EdgeRole, NodeRole, Point } from "./types"

export const pt = (x: number, y: number): Point => ({ x, y })

export function node(
  id: string,
  x: number,
  y: number,
  w: number,
  h: number,
  role: NodeRole,
  tag: string,
  name: string,
  sublabel: string,
): DiagramNode {
  return { id, x, y, w, h, role, tag, name, sublabel }
}

export function edge(
  coords: [number, number][],
  role: EdgeRole,
  label?: [string, number, number, ("middle" | "start" | "end")?],
): DiagramEdge {
  return {
    points: coords.map(([x, y]) => ({ x, y })),
    role,
    ...(label ? { label: { text: label[0], x: label[1], y: label[2], anchor: label[3] } } : {}),
  }
}

export const NODE_STYLE: Record<NodeRole, { fill: string; stroke: string; width: string; dash?: string }> = {
  focal: { fill: "var(--fill)", stroke: "var(--fg)", width: "1.5" },
  store: { fill: "var(--fill)", stroke: "var(--fg-muted)", width: "1" },
  service: { fill: "var(--bg)", stroke: "var(--fg-muted)", width: "1" },
  input: { fill: "var(--bg)", stroke: "var(--fg-muted)", width: "1" },
  external: { fill: "var(--bg)", stroke: "var(--fg-faint)", width: "1", dash: "4,3" },
}

export const EDGE_STYLE: Record<EdgeRole, { stroke: string; width: string; dash?: string; suffix: string }> = {
  focal: { stroke: "var(--fg)", width: "1.5", suffix: "arrow-focal" },
  default: { stroke: "var(--fg-muted)", width: "1.2", suffix: "arrow" },
  dashed: { stroke: "var(--fg-faint)", width: "1", dash: "5,4", suffix: "arrow-dashed" },
}
