import type { SkillType } from '../types'

export const ICONS: Record<SkillType, string> = {
  frontend: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14"/>',
  languages: '<path d="M4 6l6 6-6 6M12 18h8"/>',
  backend:
    '<rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/><path d="M8 7h.01M8 17h.01M12 7h4M12 17h4"/>',
  databases:
    '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  devops: '<path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 .5 9H7z"/>',
  tools:
    '<path d="M14.6 4.2a4.6 4.6 0 0 0-4.3 6.2L4.4 16.3a2 2 0 0 0 2.8 2.8l5.9-5.9a4.6 4.6 0 0 0 6.2-4.3l-2.9 2.9-2.5-.6-.6-2.5 2.9-2.9a4.6 4.6 0 0 0-2.6-.7z"/>',
  docs: '<path d="M3 5.5C5.2 4.6 8.2 4.7 12 6.3c3.8-1.6 6.8-1.7 9-.8V19c-2.2-.9-5.2-.8-9 .8-3.8-1.6-6.8-1.7-9-.8V5.5zM12 6.3v13.5"/>',
  practice:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  reverse:
    '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  security: '<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>'
}
