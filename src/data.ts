import type { Donation, Experience, Profile, Project, SkillCategory, SocialLink, Track } from './types'

export const PROFILE: Profile = {
  handle: 'dinnx',
  name: 'MX',
  role: 'Desktop App Developer',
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
    'Available for remote desktop application development with QML and Python.'
}

export const ABOUT: string[] = [
  "I'm MX, a desktop application developer based in Hillah, Babil, Iraq.",
  'I build desktop apps only, using QML for both the code and the interface design.',
  'Python handles the rest: building releases, packaging, setup and tuning the apps before they ship.'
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
  '** connection stable ** you are exactly where the signal says you are ** best viewed in a dark room at 800x600 ** desktop app developer ** open for remote work ** three songs on rotation: sabbath, duvet, no surprises ** more nodes coming soon ** '

export const TERM: string[] = [
  'whoami',
  'fastfetch',
  'cat skills.txt',
  'cat contact.txt',
  'echo $STATUS'
]

export const SKILLS: SkillCategory[] = [
  {
    category: 'Front-End',
    short: 'FRONT-END',
    description:
      'Everything users see, touch, and interact with. Fully responsive, interactive, and visually polished interfaces, built with React, Next.js, Svelte, and Vue.js.',
    items: ['React', 'Next.js', 'Svelte', 'Vue.js', 'HTML5', 'CSS3', 'SASS'],
    type: 'frontend'
  },
  {
    category: 'Languages',
    short: 'LANGUAGES',
    description:
      'QML for desktop app code and design, Python for builds, packaging and setup, plus the rest I write around them.',
    items: ['QML', 'Python', 'TypeScript', 'JavaScript', 'Shell', 'zsh'],
    type: 'languages'
  },
  {
    category: 'Back-End & Automation',
    short: 'BACK-END',
    description:
      'The brain behind the scenes: application logic, authentication, caching, and custom background automations like Telegram bots. Rapid, scalable server modules and secure REST/GraphQL API nodes.',
    items: ['Node.js', 'Bun', 'REST', 'GraphQL', 'Telegram bots'],
    type: 'backend'
  },
  {
    category: 'Databases',
    short: 'DATABASES',
    description: 'Where the data lives: queries, structured storage, and performance caching.',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Redis'],
    type: 'databases'
  },
  {
    category: 'DevOps & Cloud Infrastructure',
    short: 'DEVOPS',
    description:
      'DevOps secures, deploys, and maintains live servers and databases so your apps stay online and run smoothly under load. I provision isolated virtualization processes, manage standard container actions, and coordinate robust web deployments.',
    items: ['Docker', 'Kubernetes', 'Firebase', 'Heroku', 'Linux'],
    type: 'devops'
  },
  {
    category: 'Developer Toolkit',
    short: 'TOOLS',
    description:
      'Tools and environments that optimize developer velocity and enable transparent code tracking. I coordinate source code version controls, test integration payloads, and maintain polished development systems.',
    items: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'VSCode', 'Postman'],
    type: 'tools'
  }
]

export const EXPERIENCE: Experience[] = [
  {
    role: 'Full-Stack Developer',
    company: 'Independent',
    period: '2023 - Present',
    description:
      'Developing modern web applications, custom automated bot systems, and clean developer utilities.'
  },
  {
    role: 'Desktop App Developer',
    company: 'Independent',
    period: '2025 - Present',
    description:
      'Building desktop applications with QML for logic and design, and using Python to build releases, package and set them up.'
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
  number: '7156799525'
}
