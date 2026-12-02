import { RESOURCE_EXTRA } from '../resourceExtra'
import type { SkillType } from '../types'

const ICONSBase: Record<SkillType, string> = {
  frontend: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14"/>',
  languages: '<path d="M4 6l6 6-6 6M12 18h8"/>',
  backend:
    '<rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/><path d="M8 7h.01M8 17h.01M12 7h4M12 17h4"/>',
  databases:
    '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  devops: '<path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 .5 9H7z"/>',
  tools:
    '<path d="M12 3l9 4.5-9 4.5L3 7.5 12 3z"/><path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>',
  docs: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H18v14H6.5A1.5 1.5 0 0 0 5 18.5v-14z"/><path d="M5 18.5A1.5 1.5 0 0 0 6.5 20H18v-3M10 3v6l2-1.5L14 9V3"/>',
  practice:
    '<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="M11 13L20 4M16 4h4v4"/>',
  reverse:
    '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  security: '<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  network:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'
}

const EXTRA_ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(RESOURCE_EXTRA as unknown as Record<string, unknown>)
    .filter(([, value]) => typeof value === "string")
    .map(([key, value]) => [key, value as string])
)

export const ICONS: Record<string, string> = { ...ICONSBase, ...EXTRA_ICONS }
