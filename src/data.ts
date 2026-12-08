import { SKILL_URLS, skillGroups, skillNames } from './skillList'
import type { Donation, Experience, Profile, Project, SkillCategory, SocialLink, Track } from './types'

export const PROFILE: Profile = {
  handle: 'dinnx',
  name: 'MX',
  role: 'Full-Stack & Desktop App Developer',
  location: 'Hillah, Babil, Iraq',
  email: 'ssdcv@proton.me',
  github: 'https://github.com/TheDinnx',
  githubUser: 'TheDinnx',
  telegram: 'https://t.me/Dinnx',
  tiktok: 'https://www.tiktok.com/@u7mf',
  twitter: 'https://x.com/Tsb7x',
  discord: '8_2a',
  site: 'https://dinnx.pages.dev',
  openToWork:
    'Available for remote full-stack and desktop app development.'
}

export const ABOUT: string[] = [
  "I'm MX, a full-stack and desktop app developer based in Hillah, Babil, Iraq.",
  'I build web applications, desktop applications, automated bot systems and clean developer utilities, covering both the front-end and the back-end.',
  'TypeScript and Python are what I reach for most, with Electron, Tauri and Qt for desktop, and I take care of the shipping side too: builds, installers, packaging and setup.'
]

export const QUOTE = 'Visual feedback, clean architecture, smooth interactions.'

export const PLAYLIST: Track[] = [
  { title: 'Sabbath', artist: '川越好博', src: '/assets/songs/sabbath.mp3' },
  {
    title: 'Duvet',
    artist: 'b\u00f4a',
    credits: 'Juliana Chahayed',
    src: '/assets/songs/duvet.mp3'
  },
  { title: 'No Surprises', artist: 'Radiohead', src: '/assets/songs/no-surprises.mp3' }
]

export const TICKER =
  '** connection stable ** you are exactly where the signal says you are ** best viewed in a dark room at 800x600 ** full-stack and desktop app developer ** open for remote work ** three songs on rotation: sabbath, duvet, no surprises ** more nodes coming soon ** '

export const TERM: string[] = [
  'whoami',
  './connect.sh --wired',
  'cat /dev/wired',
  'ls ~/memories',
  'cat contact.txt',
  'echo $STATUS'
]

export const SKILLS: SkillCategory[] = [
  {
    category: 'Front-End',
    short: 'FRONT-END',
    description:
      'Everything users see, touch, and interact with. Fully responsive, interactive, and visually polished interfaces, built with React, Next.js, Svelte, and Vue.js.',
    items: skillNames('frontend'),
    groups: skillGroups('frontend'),
    type: 'frontend'
  },
  {
    category: 'Languages & Desktop Apps',
    short: 'LANGUAGES',
    description:
      'TypeScript and Python for most projects, JavaScript and Shell around them. I also build desktop applications for Windows and Linux: cross-platform apps with Electron, Tauri and Qt, native ones with C# and C++, packaged into installers.',
    items: skillNames('languages'),
    groups: skillGroups('languages'),
    type: 'languages'
  },
  {
    category: 'Back-End & Automation',
    short: 'BACK-END',
    description:
      'The brain behind the scenes: application logic, authentication, caching, and custom background automations like Telegram bots. Rapid, scalable server modules and secure REST/GraphQL API nodes.',
    items: skillNames('backend'),
    groups: skillGroups('backend'),
    type: 'backend'
  },
  {
    category: 'Databases',
    short: 'DATABASES',
    description: 'Where the data lives: queries, structured storage, and performance caching.',
    items: skillNames('databases'),
    groups: skillGroups('databases'),
    type: 'databases'
  },
  {
    category: 'DevOps & Cloud Infrastructure',
    short: 'DEVOPS',
    description:
      'DevOps secures, deploys, and maintains live servers and databases so your apps stay online and run smoothly under load. I provision isolated virtualization processes, manage standard container actions, and coordinate robust web deployments.',
    items: skillNames('devops'),
    groups: skillGroups('devops'),
    type: 'devops'
  },
  {
    category: 'Developer Toolkit',
    short: 'TOOLS',
    description:
      'Tools and environments that optimize developer velocity and enable transparent code tracking. I coordinate source code version controls, test integration payloads, and maintain polished development systems.',
    items: skillNames('tools'),
    groups: skillGroups('tools'),
    type: 'tools'
  },
  {
    category: 'Networking',
    short: 'NETWORK',
    description:
      'How data moves between machines: TCP/IP, DNS, HTTP, TLS and sockets, with the protocol specs, system calls and tools behind them.',
    items: skillNames('network'),
    groups: skillGroups('network'),
    type: 'network'
  }
]

export const SKILL_LINKS: Record<string, string> = SKILL_URLS

export const EXPERIENCE: Experience[] = [
  {
    role: 'Full-Stack & Desktop App Developer',
    company: 'Independent',
    period: '2023 - Present',
    description:
      'Developing modern web applications, cross-platform desktop apps, custom automated bot systems, and clean developer utilities.'
  },
  {
    role: 'Desktop App Developer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Building cross-platform desktop applications with Electron, Tauri and Qt: custom interfaces, system tray tools, auto updates and installers for Windows and Linux.'
  },
  {
    role: 'Front-End Developer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Responsive, animated interfaces with React, Svelte and Vue.js, styled with Tailwind CSS and SASS, bundled with Vite and tuned for speed and accessibility.'
  },
  {
    role: 'Back-End Developer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'REST and GraphQL APIs with Node.js, Bun and FastAPI, covering authentication with JWT and OAuth, validation, caching and background jobs.'
  },
  {
    role: 'Telegram & Discord Bot Developer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Custom bots for communities and small businesses: commands, inline menus, payments, moderation tools, scheduled messages and admin dashboards.'
  },
  {
    role: 'Automation & Scraping Engineer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Python and Node.js scripts that automate repetitive work: browser automation with Playwright and Puppeteer, data collection, reports and scheduled tasks.'
  },
  {
    role: 'Database Designer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Schema design, migrations, indexing and query tuning on PostgreSQL, MySQL, MongoDB, SQLite and Redis, with backups and sensible access rules.'
  },
  {
    role: 'DevOps & Deployment',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Docker and Docker Compose setups, Linux servers behind Nginx or Caddy, CI/CD with GitHub Actions, and deployments to Cloudflare, Vercel and VPS hosts.'
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub',
    period: '2024 - Present',
    description:
      'Publishing small tools, templates and experiments under TheDinnx, with clean READMEs, typed code and honest commit history.'
  },
  {
    role: 'Freelance Web Developer',
    company: 'Remote',
    period: '2024 - Present',
    description:
      'Landing pages, dashboards and full web apps for clients, from first sketch to deployment, with clear communication and fast revisions.'
  },
  {
    role: 'UI & Interaction Designer',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Retro and pixel-art inspired interfaces, CRT effects, cursor and click animations, and small details that make a page feel alive.'
  },
  {
    role: 'Technical Writer & Mentor',
    company: 'Independent',
    period: '2024 - Present',
    description:
      'Curated tutorials and roadmaps for learning full-stack development, plus answering questions and reviewing code for people starting out.'
  }
]

export const PROJECTS: Project[] = [
  {
    title: 'Portfolio',
    description:
      'A highly interactive, beautiful personal developer portfolio website showcasing responsive layouts, terminal-like sandboxes, and modern frontend designs.',
    link: 'https://github.com/TheDinnx/Portfolio/',
    tags: ['Svelte', 'Vite', 'Tailwind CSS', 'TypeScript']
  }
]

export const SOCIALS: SocialLink[] = [
  { cls: 'gh', label: 'GITHUB', href: PROFILE.github },
  { cls: 'tk', label: 'TIKTOK', href: PROFILE.tiktok },
  { cls: 'xx', label: 'X / TWITTER', href: PROFILE.twitter },
  { cls: 'dc', label: 'DISCORD', copy: PROFILE.discord },
  { cls: 'tg', label: 'TELEGRAM', href: PROFILE.telegram }
]

export const BADGES: ReadonlyArray<readonly [cls: string, label: string]> = [
  ['nd', 'NODE 001'],
  ['st2', 'SPACE+TIME'],
  ['sz', '800 x 600'],
  ['ao', 'ALWAYS ON']
]

export const DONATE: Donation = {
  text: 'If you like what I make, you can support it. Donations are optional and always appreciated.',
  method: 'Qi Card (Iraqi Mastercard)',
  number: ''
}
