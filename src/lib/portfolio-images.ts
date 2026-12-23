import type { ImageMetadata } from "astro"
import agrovozCard from "../assets/screenshots/agrovoz-1600.webp"
import breachProtocolCard from "../assets/screenshots/breach-protocol-1600.webp"
import breachProtocolSocial from "../assets/screenshots/breach-protocol.webp"
import copilotoCard from "../assets/screenshots/copiloto-1600.webp"
import copilotoSocial from "../assets/screenshots/copiloto.webp"
import kintumedCard from "../assets/screenshots/kintumed-1600.webp"
import kintumedSocial from "../assets/screenshots/kintumed.webp"
import manttoaiCard from "../assets/screenshots/manttoai-1600.webp"
import manttoaiSocial from "../assets/screenshots/manttoai.webp"
import nodoCard from "../assets/screenshots/nodo-1600.webp"
import nodoSocial from "../assets/screenshots/nodo.webp"
import rapidoSurCard from "../assets/screenshots/rapido-sur-1600.webp"
import rapidoSurSocial from "../assets/screenshots/rapido-sur.webp"
import vulcaniaCard from "../assets/screenshots/vulcania-1600.webp"
import vulcaniaSocial from "../assets/screenshots/vulcania.webp"
import wenukeCard from "../assets/screenshots/wenuke-1600.webp"
import wenukeSocial from "../assets/screenshots/wenuke.webp"

// Explicit imports keep the project key lookup safe and visible to Astro's image pipeline.
const cardImages: Record<string, ImageMetadata> = {
  agrovoz: agrovozCard,
  "breach-protocol": breachProtocolCard,
  copiloto: copilotoCard,
  kintumed: kintumedCard,
  manttoai: manttoaiCard,
  nodo: nodoCard,
  "rapido-sur": rapidoSurCard,
  vulcania: vulcaniaCard,
  wenuke: wenukeCard,
}

const socialImages: Record<string, ImageMetadata> = {
  agrovoz: agrovozCard,
  "breach-protocol": breachProtocolSocial,
  copiloto: copilotoSocial,
  kintumed: kintumedSocial,
  manttoai: manttoaiSocial,
  nodo: nodoSocial,
  "rapido-sur": rapidoSurSocial,
  vulcania: vulcaniaSocial,
  wenuke: wenukeSocial,
}

export function getProjectScreenshot(slug: string): ImageMetadata | undefined {
  return Object.hasOwn(cardImages, slug) ? cardImages[slug] : undefined
}

export function getProjectSocialImage(key: string | undefined): ImageMetadata | undefined {
  return key && Object.hasOwn(socialImages, key) ? socialImages[key] : undefined
}
