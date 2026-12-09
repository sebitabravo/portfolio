export type DiagramLocale = "es" | "en"

export type DiagramId =
  "copiloto" | "manttoai" | "wenuke" | "vulcania" | "webaudio-dsp" | "kintumed" | "nodo" | "breach-protocol"

export type NodeRole = "focal" | "service" | "store" | "external" | "input"
export type EdgeRole = "focal" | "default" | "dashed"

export interface Point {
  x: number
  y: number
}

export interface DiagramZone {
  x: number
  y: number
  w: number
  h: number
  label: string
}

export interface DiagramNode {
  id: string
  x: number
  y: number
  w: number
  h: number
  role: NodeRole
  tag: string
  name: string
  sublabel: string
}

export interface DiagramEdgeLabel {
  text: string
  x: number
  y: number
  anchor?: "middle" | "start" | "end"
}

export interface DiagramEdge {
  /** Orthogonal polyline vertices (all segments horizontal or vertical, 4px grid). */
  points: Point[]
  role: EdgeRole
  label?: DiagramEdgeLabel
  /** Optional semicircle bridge over another orthogonal stroke at a single crossing. */
  hop?: {
    x: number
    y: number
    axis: "h" | "v"
  }
}

export interface DiagramLegendItem {
  kind: "focal" | "default" | "dashed" | "zone"
  label: string
}

export interface DiagramSpec {
  id: DiagramId
  locale: DiagramLocale
  width: number
  height: number
  title: string
  description: string
  caption: string
  zones?: DiagramZone[]
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  legend?: DiagramLegendItem[]
}
