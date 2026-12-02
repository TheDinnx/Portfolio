import { RESOURCE_EXTRA } from './resourceExtra'
import type { ResourceGroup, TutorialFolder } from './types'

export const tutorialFolders: TutorialFolder[] = [
  {
    name: 'Web basics',
    type: 'frontend',
    items: [
      {
        title: 'MDN Learn Web Development',
        href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
        level: 'beginner',
        note: 'html, css and javascript from zero'
      },
      {
        title: 'web.dev Learn',
        href: 'https://web.dev/learn',
        level: 'beginner',
        note: 'responsive design, accessibility, performance'
      },
      {
        title: 'javascript.info',
        href: 'https://javascript.info/',
        level: 'intermediate',
        note: 'the modern javascript tutorial'
      },
      {
        title: 'TypeScript Handbook',
        href: 'https://www.typescriptlang.org/docs/handbook/intro.html',
        level: 'intermediate',
        note: 'types for real projects'
      },
      {
        title: 'Vite guide',
        href: 'https://vite.dev/guide/',
        level: 'beginner',
        note: 'fast dev server and production builds'
      }
    ]
  },
  {
    name: 'Languages',
    type: 'languages',
    items: [
      {
        title: 'The Python Tutorial',
        href: 'https://docs.python.org/3/tutorial/',
        level: 'beginner',
        note: 'the official walkthrough of the language'
      },
      {
        title: 'Eloquent JavaScript',
        href: 'https://eloquentjavascript.net/',
        level: 'intermediate',
        note: 'a free book about programming with javascript'
      },
      {
        title: 'Learn Shell',
        href: 'https://www.learnshell.org/',
        level: 'beginner',
        note: 'interactive shell scripting basics'
      }
    ]
  },
  {
    name: 'Back-end',
    type: 'backend',
    items: [
      {
        title: 'Node.js Learn',
        href: 'https://nodejs.org/en/learn',
        level: 'beginner',
        note: 'official guides from first script to production'
      },
      {
        title: 'MDN HTTP guide',
        href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
        level: 'intermediate',
        note: 'requests, headers, status codes, caching'
      },
      {
        title: 'Telegram Bot API',
        href: 'https://core.telegram.org/bots/api',
        level: 'intermediate',
        note: 'every method and type a bot can use'
      },
      {
        title: 'Telethon docs',
        href: 'https://docs.telethon.dev/',
        level: 'intermediate',
        note: 'python client for the telegram api'
      }
    ]
  },
  {
    name: 'Databases',
    type: 'databases',
    items: [
      {
        title: 'SQLBolt',
        href: 'https://sqlbolt.com/',
        level: 'beginner',
        note: 'short interactive sql lessons'
      },
      {
        title: 'SQLite quick start',
        href: 'https://www.sqlite.org/quickstart.html',
        level: 'beginner',
        note: 'a database in a single file'
      },
      {
        title: 'PostgreSQL tutorial',
        href: 'https://www.postgresql.org/docs/current/tutorial.html',
        level: 'intermediate',
        note: 'the official getting started section'
      },
      {
        title: 'Redis get started',
        href: 'https://redis.io/docs/latest/get-started/',
        level: 'intermediate',
        note: 'caching and fast key-value storage'
      }
    ]
  },
  {
    name: 'DevOps',
    type: 'devops',
    items: [
      {
        title: 'Linux Journey',
        href: 'https://linuxjourney.com/',
        level: 'beginner',
        note: 'learn linux step by step'
      },
      {
        title: 'Docker get started',
        href: 'https://docs.docker.com/get-started/',
        level: 'beginner',
        note: 'containers, images and compose'
      },
      {
        title: 'Cloudflare Pages docs',
        href: 'https://developers.cloudflare.com/pages/',
        level: 'beginner',
        note: 'deploy static sites and functions'
      },
      {
        title: 'GitHub Actions docs',
        href: 'https://docs.github.com/en/actions',
        level: 'intermediate',
        note: 'automate builds, tests and deploys'
      }
    ]
  },
  {
    name: 'Tools',
    type: 'tools',
    items: [
      {
        title: 'Pro Git',
        href: 'https://git-scm.com/book/en/v2',
        level: 'beginner',
        note: 'the whole git book, free'
      },
      {
        title: 'VS Code docs',
        href: 'https://code.visualstudio.com/docs',
        level: 'beginner',
        note: 'editor shortcuts, debugging, extensions'
      },
      {
        title: 'Postman Learning Center',
        href: 'https://learning.postman.com/',
        level: 'beginner',
        note: 'test and document apis'
      },
      {
        title: 'OWASP Top Ten',
        href: 'https://owasp.org/www-project-top-ten/',
        level: 'intermediate',
        note: 'the most common web security risks'
      }
    ]
  },
  {
    name: 'Reverse Engineering',
    type: 'reverse',
    items: [
      {
        title: 'Reverse Engineering for Beginners',
        href: 'https://beginners.re/',
        level: 'beginner',
        note: 'a free book on reading compiled code'
      },
      {
        title: 'Malware Unicorn: RE101',
        href: 'https://malwareunicorn.org/workshops/re101.html',
        level: 'beginner',
        note: 'a free beginner workshop'
      },
      {
        title: 'OpenSecurityTraining2',
        href: 'https://p.ost2.fyi/',
        level: 'intermediate',
        note: 'free courses on assembly, reversing and more'
      },
      {
        title: 'Practical Binary Analysis',
        href: 'https://practicalbinaryanalysis.com/',
        level: 'intermediate',
        note: 'a book on binary analysis and instrumentation'
      },
      {
        title: 'Practical Malware Analysis',
        href: 'https://nostarch.com/malwareanalysis',
        level: 'advanced',
        note: 'the classic hands-on malware analysis book'
      },
      {
        title: 'Azeria Labs',
        href: 'https://azeria-labs.com/',
        level: 'intermediate',
        note: 'ARM assembly and exploitation tutorials'
      }
    ]
  }
]

const resourceGroupsBase: ResourceGroup[] = [
  {
    key: 'docs',
    name: 'Docs',
    type: 'docs',
    items: [
      {
        title: 'MDN Web Docs',
        description: 'the reference for html, css, javascript and web apis',
        href: 'https://developer.mozilla.org/',
        meta: 'reference'
      },
      {
        title: 'TypeScript docs',
        description: 'handbook, tsconfig reference and release notes',
        href: 'https://www.typescriptlang.org/docs/',
        meta: 'reference'
      },
      {
        title: 'Node.js docs',
        description: 'the full api reference for every node module',
        href: 'https://nodejs.org/docs/latest/api/',
        meta: 'reference'
      },
      {
        title: 'Python docs',
        description: 'library reference and language guides',
        href: 'https://docs.python.org/3/',
        meta: 'reference'
      },
      {
        title: 'DevDocs',
        description: 'many api docs in one fast, searchable place',
        href: 'https://devdocs.io/',
        meta: 'search'
      }
    ]
  },
  {
    key: 'practice',
    name: 'Practice',
    type: 'practice',
    items: [
      {
        title: 'freeCodeCamp',
        description: 'free full-stack curriculum with projects',
        href: 'https://www.freecodecamp.org/learn',
        meta: 'courses'
      },
      {
        title: 'The Odin Project',
        description: 'a full web development path, project based',
        href: 'https://www.theodinproject.com/',
        meta: 'courses'
      },
      {
        title: 'CS50x',
        description: 'harvard intro to computer science, free online',
        href: 'https://cs50.harvard.edu/x/',
        meta: 'courses'
      },
      {
        title: 'Exercism',
        description: 'coding exercises with mentor feedback',
        href: 'https://exercism.org/',
        meta: 'exercises'
      },
      {
        title: 'Frontend Mentor',
        description: 'real design briefs to build as practice',
        href: 'https://www.frontendmentor.io/',
        meta: 'projects'
      }
    ]
  },
  {
    key: 'tools',
    name: 'Tools',
    type: 'tools',
    items: [
      {
        title: 'Can I use',
        description: 'browser support tables for web features',
        href: 'https://caniuse.com/',
        meta: 'browser'
      },
      {
        title: 'regex101',
        description: 'build and explain regular expressions',
        href: 'https://regex101.com/',
        meta: 'text'
      },
      {
        title: 'explainshell',
        description: 'paste a shell command and see what each part does',
        href: 'https://explainshell.com/',
        meta: 'shell'
      },
      {
        title: 'jq playground',
        description: 'try jq filters on json in the browser',
        href: 'https://jqplay.org/',
        meta: 'json'
      }
    ]
  },
  {
    key: 'security',
    name: 'Security',
    type: 'security',
    items: [
      {
        title: 'OWASP Cheat Sheet Series',
        description: 'short, practical guides for secure development',
        href: 'https://cheatsheetseries.owasp.org/',
        meta: 'guides'
      },
      {
        title: 'PortSwigger Web Security Academy',
        description: 'free labs for learning web vulnerabilities',
        href: 'https://portswigger.net/web-security',
        meta: 'labs'
      }
    ]
  },
  {
    key: 'disassemblers',
    name: 'Disassemblers and Decompilers',
    type: 'reverse',
    items: [
      {
        title: 'Ghidra',
        description: 'free disassembler and decompiler',
        href: 'https://ghidra-sre.org/',
        meta: 'nsa open source'
      },
      {
        title: 'IDA Free',
        description: 'the free edition of the industry standard disassembler',
        href: 'https://hex-rays.com/ida-free',
        meta: 'free edition'
      },
      {
        title: 'Cutter',
        description: 'a friendly gui for the rizin reverse engineering framework',
        href: 'https://cutter.re/',
        meta: 'open source'
      },
      {
        title: 'radare2',
        description: 'a command line framework for disassembly and debugging',
        href: 'https://rada.re/',
        meta: 'open source'
      },
      {
        title: 'Binary Ninja Cloud',
        description: 'try the binary ninja disassembler in the browser',
        href: 'https://cloud.binary.ninja/',
        meta: 'free online'
      },
      {
        title: 'Compiler Explorer',
        description: 'see the assembly a compiler produces for your code',
        href: 'https://godbolt.org/',
        meta: 'online'
      },
      {
        title: 'x64dbg',
        description: 'an open source debugger for windows binaries',
        href: 'https://x64dbg.com/',
        meta: 'debugger'
      },
      {
        title: 'jadx',
        description: 'decompile android dex and apk files to java',
        href: 'https://github.com/skylot/jadx',
        meta: 'android'
      }
    ]
  }
]

export const resourceGroups: typeof resourceGroupsBase = resourceGroupsBase.map((g) => ({
  ...g,
  items: [...g.items, ...(RESOURCE_EXTRA[g.key] ?? [])]
}))
