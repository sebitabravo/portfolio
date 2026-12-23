// Durations are rounded to the nearest second. Keep local URLs so a project can
// play without third-party embeds or additional hosts in the content policy.
const durations = {
  kintumed: "1:56",
  nodo: "1:00",
  "breach-protocol": "0:15",
  copiloto: "0:21",
  agrovoz: "0:13",
  wenuke: "0:15",
  vulcania: "0:16",
  manttoai: "0:19",
}

export function projectDemo(slug?: string) {
  if (!slug || !Object.hasOwn(durations, slug)) return undefined
  return { path: `/demos/${slug}`, duration: durations[slug as keyof typeof durations] }
}
