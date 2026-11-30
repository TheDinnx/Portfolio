import type { Experience, Profile, Project, SkillCategory, SocialLink, Track } from './types'

export const PROFILE: Profile = {
  handle: 'dinnx',
  name: 'MX',
  username: 'Dinnx',
  role: 'Full-Stack Developer',
  location: 'Hillah, Babil, Iraq',
  email: 'ssdcv@proton.me',
  github: 'https://github.com/TheDinnx',
  telegram: 'https://t.me/Dinnx',
  tiktok: 'https://www.tiktok.com/@u7mf',
  twitter: 'https://x.com/Tsb7x',
  discord: '8_2a',
  host: 'my.wired',
  openToWork:
    'Available for remote full-stack web development and automation solutions.'
}

export const ABOUT: string[] = [
  "I'm MX, a versatile developer based in Hillah, Babil, Iraq, focused on modern web applications and refined bot automation.",
  'My capabilities span responsive frontend architectures in React, Next.js, and Vue, and robust server automations.',
  'I prioritize visual feedback, clean component architectures, and shipping interfaces that feel smooth.'
]

export const QUOTE = 'Visual feedback, clean architecture, smooth interactions.'

export const PLAYLIST: Track[] = [
  { title: 'Sabbath', src: '/assets/songs/sabbath.mp3' },
  {
    title: 'Duvet',
    artist: 'b\u00f4a',
    credits: 'Juliana Chahayed',
    src: '/assets/songs/duvet.mp3'
  },
  { title: 'No Surprises', artist: 'Radiohead', src: '/assets/songs/no-surprises.mp3' }
]

export const TICKER =
  '** connection stable ** you are exactly where the signal says you are ** best viewed in a dark room at 800x600 ** full-stack developer ** open for remote work ** three songs on rotation: sabbath, duvet, no surprises ** more nodes coming soon ** '

export const TERM: string[] = [
  'hello world',
  'full-stack developer',
  'open for remote work'
]

export const SKILLS: SkillCategory[] = [
  {
    category: 'Front-End Developer (UI/UX Clients)',
    description:
      'What is it? The Front-End is the user-facing side of software — everything users see, touch, and interact with in their browser. I specialize in building fully responsive, interactive, and visually polished interfaces. For core JavaScript/TypeScript frameworks, I utilize React, Next.js, Svelte, and Vue.js to construct high-speed web architectures.',
    items: [
      'React',
      'Next.js',
      'Svelte',
      'Vue.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'SASS'
    ],
    type: 'frontend'
  },
  {
    category: 'Back-End Developer (Core APIs & Automations)',
    description:
      'What is it? The Back-End is the powerhouse and brain operating behind the scenes — it processes application logic, manages user authentication, queries databases, handles structured performance caching, and hosts custom background automations like automated Telegram bots. I design rapid, highly scalable server modules and secure REST/GraphQL API nodes.',
    items: [
      'Node.js',
      'Bun',
      'Python',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'SQLite',
      'Redis',
      'Shell',
      'zsh'
    ],
    type: 'backend'
  },
  {
    category: 'DevOps & Cloud Infrastructure',
    description:
      'What is it? DevOps secures, deploys, and maintains live servers and databases so your apps stay online and run smoothly under load. I provision isolated virtualization processes, manage standard container actions, and coordinate robust web deployments.',
    items: ['Docker', 'Kubernetes', 'Firebase', 'Heroku', 'Linux'],
    type: 'devops'
  },
  {
    category: 'Developer Toolkits',
    description:
      'What is it? Tools and environments that optimize developer velocity and enable transparent code tracking. I coordinate source code version controls, test integration payloads, and maintain polished development systems.',
    items: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'VSCode', 'Postman'],
    type: 'tools'
  }
]

export const EXPERIENCE: Experience[] = [
  {
    role: 'Full-Stack & App Developer',
    company: 'Independent',
    period: '2023 - Present',
    description:
      'Developing modern web applications, custom automated bot systems, and clean developer utilities.'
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
