import { copilotoDiagram, manttoaiDiagram } from "./spec-copiloto-mantto"
import { breachProtocolDiagram } from "./spec-breach"
import { kintumedDiagram, nodoDiagram } from "./spec-flagship"
import { vulcaniaDiagram } from "./spec-vulcania"
import { webaudioDspDiagram, wenukeDiagram } from "./spec-wenuke-dsp"
import type { DiagramId, DiagramLocale, DiagramSpec } from "./types"

const builders: Record<DiagramId, (locale: DiagramLocale) => DiagramSpec> = {
  copiloto: copilotoDiagram,
  manttoai: manttoaiDiagram,
  wenuke: wenukeDiagram,
  vulcania: vulcaniaDiagram,
  "webaudio-dsp": webaudioDspDiagram,
  kintumed: kintumedDiagram,
  nodo: nodoDiagram,
  "breach-protocol": breachProtocolDiagram,
}

export function getDiagram(id: DiagramId, locale: DiagramLocale = "es"): DiagramSpec {
  return builders[id](locale)
}

export const DIAGRAM_IDS = Object.keys(builders) as DiagramId[]
