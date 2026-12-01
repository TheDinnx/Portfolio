import type { Roadmap, RoadmapCategory, TutorialLevel } from './types'

type Step = readonly [title: string, topics: readonly string[]]

function road(
  id: string,
  name: string,
  category: RoadmapCategory,
  level: TutorialLevel,
  weeks: number,
  description: string,
  steps: readonly Step[]
): Roadmap {
  return {
    id,
    name,
    description,
    category,
    level,
    weeks,
    steps: steps.map(([title, topics]) => ({ title, topics: [...topics] }))
  }
}

export const CATEGORIES: ReadonlyArray<readonly [key: RoadmapCategory, label: string]> = [
  ['web', 'web'],
  ['backend', 'back-end'],
  ['data', 'data'],
  ['ops', 'devops'],
  ['security', 'security'],
  ['core', 'core cs']
]

export const roadmapList: Roadmap[] = [
  road('fullstack', 'Full-Stack', 'web', 'intermediate', 24, 'from the first html page to a deployed app with a database.', [
    ['Foundations', ['HTML', 'CSS', 'JavaScript', 'Git and GitHub', 'Terminal basics']],
    ['Front-end', ['TypeScript', 'A bundler like Vite', 'Responsive layouts', 'State and routing', 'Accessibility']],
    ['Back-end', ['Node.js', 'REST APIs', 'Auth and sessions', 'Validation', 'Background jobs']],
    ['Data', ['SQL basics', 'PostgreSQL', 'SQLite', 'Redis caching', 'Migrations']],
    ['Ship it', ['Docker', 'Linux servers', 'CI with GitHub Actions', 'Cloudflare Pages', 'Logs and monitoring']],
    ['Level up', ['Testing', 'Security basics', 'Performance', 'System design basics']]
  ]),
  road('frontend', 'Front-End', 'web', 'beginner', 14, 'everything that runs in the browser, in the order that makes sense.', [
    ['The web', ['How the browser works', 'HTML semantics', 'CSS layout with flexbox and grid', 'Forms']],
    ['JavaScript', ['Syntax and types', 'DOM and events', 'Async and fetch', 'Modules']],
    ['Tooling', ['npm', 'Vite', 'TypeScript', 'Linting and formatting']],
    ['Real apps', ['Routing', 'State management', 'Animations', 'Accessibility', 'Performance']]
  ]),
  road('react', 'React', 'web', 'intermediate', 8, 'components, state and the ecosystem around them.', [
    ['Core ideas', ['JSX', 'Components and props', 'State with useState', 'Effects with useEffect', 'Lists and keys']],
    ['Going deeper', ['useReducer', 'Context', 'Custom hooks', 'Refs', 'Memoization']],
    ['Ecosystem', ['React Router', 'Data fetching', 'Forms and validation', 'Next.js basics']],
    ['Quality', ['Component testing', 'Error boundaries', 'Accessibility', 'Bundle size']]
  ]),
  road('typescript', 'TypeScript', 'web', 'intermediate', 5, 'types that catch bugs before your users do.', [
    ['Basics', ['Primitive types', 'Interfaces and type aliases', 'Unions and literals', 'Functions']],
    ['Everyday types', ['Generics', 'Narrowing', 'Utility types', 'Enums vs unions']],
    ['Advanced', ['Mapped types', 'Conditional types', 'Template literal types', 'Type guards']],
    ['In projects', ['tsconfig strict mode', 'Declaration files', 'Typing APIs', 'Migrating JavaScript']]
  ]),
  road('webperf', 'Web Performance', 'web', 'advanced', 4, 'make pages load fast and stay smooth.', [
    ['Measure', ['Core Web Vitals', 'Lighthouse', 'Performance panel', 'Real user monitoring']],
    ['Load', ['Critical rendering path', 'Image formats and sizing', 'Fonts', 'Code splitting', 'Caching headers']],
    ['Run', ['Layout thrashing', 'Compositing and animations', 'Long tasks', 'Web workers']]
  ]),
  road('backend', 'Back-End', 'backend', 'intermediate', 14, 'servers, apis and data, built to be reliable.', [
    ['Basics', ['HTTP', 'A language: Python or Node.js', 'JSON', 'Git']],
    ['APIs', ['REST design', 'Authentication', 'Rate limiting', 'Error handling']],
    ['Storage', ['SQL and PostgreSQL', 'SQLite', 'Redis', 'Backups']],
    ['Running it', ['Linux', 'systemd services', 'Docker', 'Logging']]
  ]),
  road('python', 'Python', 'backend', 'beginner', 8, 'from print to packages, scripts and small services.', [
    ['Language', ['Syntax and types', 'Functions', 'Classes', 'Modules and packages', 'Error handling']],
    ['Standard library', ['pathlib and files', 'json and csv', 'asyncio', 'logging', 'subprocess']],
    ['Tooling', ['Virtual environments', 'pip and pyproject', 'Type hints', 'pytest', 'Formatting with ruff']],
    ['Build things', ['CLI tools', 'Web APIs with FastAPI', 'Scraping', 'Automation scripts']]
  ]),
  road('nodejs', 'Node.js', 'backend', 'intermediate', 8, 'javascript on the server, from scripts to apis.', [
    ['Runtime', ['Modules', 'Event loop', 'Streams', 'fs and path', 'Environment variables']],
    ['Web', ['http module', 'Express or Fastify', 'Middleware', 'Validation', 'WebSockets']],
    ['Quality', ['Error handling', 'Testing', 'Logging', 'Profiling']],
    ['Production', ['Process managers', 'Clustering', 'Graceful shutdown', 'Security headers']]
  ]),
  road('api', 'API Design', 'backend', 'intermediate', 5, 'interfaces other developers actually enjoy using.', [
    ['REST', ['Resources and verbs', 'Status codes', 'Pagination', 'Filtering and sorting', 'Versioning']],
    ['Safety', ['Authentication', 'Authorization', 'Rate limiting', 'Idempotency', 'Input validation']],
    ['Beyond REST', ['GraphQL basics', 'Webhooks', 'Server-sent events', 'OpenAPI docs']]
  ]),
  road('bots', 'Telegram Bots', 'backend', 'beginner', 6, 'from the first command to a bot that runs on its own server.', [
    ['Python basics', ['Syntax', 'Functions and classes', 'async and await', 'Virtual environments']],
    ['Bot API', ['Tokens from BotFather', 'Updates', 'Webhooks vs polling', 'Commands']],
    ['Libraries', ['Telethon', 'Pyrogram', 'Inline keyboards', 'Callbacks and media']],
    ['Storage', ['SQLite', 'Redis', 'Settings per chat']],
    ['Deploy', ['Ubuntu server', 'systemd service', 'Logs', 'Flood limits']]
  ]),
  road('sysdesign', 'System Design', 'backend', 'advanced', 10, 'how big systems are drawn, reasoned about and kept alive.', [
    ['Building blocks', ['Load balancers', 'Caching layers', 'Queues', 'CDNs', 'Databases and replicas']],
    ['Trade-offs', ['Latency vs throughput', 'Consistency models', 'CAP theorem', 'Sharding']],
    ['Reliability', ['Retries and backoff', 'Circuit breakers', 'Observability', 'Disaster recovery']],
    ['Practice', ['URL shortener', 'Chat service', 'News feed', 'Rate limiter']]
  ]),
  road('sql', 'SQL and Databases', 'data', 'beginner', 8, 'ask questions of your data and design tables that last.', [
    ['Querying', ['SELECT and WHERE', 'JOINs', 'GROUP BY and aggregates', 'Subqueries', 'Window functions']],
    ['Design', ['Normalization', 'Keys and constraints', 'Indexes', 'Transactions']],
    ['Engines', ['SQLite', 'PostgreSQL', 'MySQL', 'MongoDB basics']],
    ['Operations', ['Migrations', 'Backups and restore', 'Query plans', 'Connection pooling']]
  ]),
  road('redis', 'Redis and Caching', 'data', 'intermediate', 3, 'fast storage for sessions, queues and counters.', [
    ['Data types', ['Strings', 'Hashes', 'Lists and sets', 'Sorted sets', 'Streams']],
    ['Patterns', ['Cache aside', 'Expiry and eviction', 'Rate limiting', 'Pub/Sub', 'Job queues']],
    ['Operations', ['Persistence', 'Replication', 'Memory limits']]
  ]),
  road('devops', 'DevOps', 'ops', 'intermediate', 12, 'getting code from your laptop to production and keeping it alive.', [
    ['Linux', ['Shell and scripting', 'Users and permissions', 'Processes and systemd', 'Networking basics']],
    ['Containers', ['Docker images', 'Docker Compose', 'Registries']],
    ['Automation', ['GitHub Actions', 'Deploy pipelines', 'Environment secrets']],
    ['Operations', ['Reverse proxies', 'TLS certificates', 'Monitoring', 'Backups']]
  ]),
  road('linux', 'Linux', 'ops', 'beginner', 6, 'live in the terminal without being afraid of it.', [
    ['Daily use', ['Filesystem layout', 'Navigation and files', 'Pipes and redirects', 'grep, sed and awk', 'Text editors']],
    ['Admin', ['Users and groups', 'Permissions', 'Package managers', 'Services with systemd', 'Cron and timers']],
    ['Networking', ['ip and ss', 'SSH and keys', 'Firewalls', 'DNS tools']],
    ['Scripting', ['Bash basics', 'Functions and arguments', 'Error handling', 'zsh tweaks']]
  ]),
  road('docker', 'Docker and Kubernetes', 'ops', 'advanced', 9, 'containers first, clusters when you need them.', [
    ['Docker', ['Images and layers', 'Dockerfile best practices', 'Volumes', 'Networks', 'Compose']],
    ['Shipping', ['Multi-stage builds', 'Registries', 'Image scanning', 'Health checks']],
    ['Kubernetes', ['Pods', 'Deployments', 'Services', 'ConfigMaps and Secrets', 'Ingress']],
    ['Running it', ['kubectl workflow', 'Autoscaling', 'Helm', 'Observability']]
  ]),
  road('git', 'Git and GitHub', 'ops', 'beginner', 2, 'history, branches and collaboration without the fear.', [
    ['Local', ['init, add, commit', 'Branches', 'Merge vs rebase', 'Stash', 'Undoing mistakes']],
    ['Remote', ['Clone, push, pull', 'Pull requests', 'Code review', 'Forks']],
    ['Habits', ['Conventional commits', 'Tags and releases', 'Gitignore', 'Signed commits', 'GitHub Actions']]
  ]),
  road('cicd', 'CI/CD', 'ops', 'intermediate', 4, 'every push tested, built and shipped by a machine.', [
    ['Pipelines', ['Triggers', 'Jobs and steps', 'Caching dependencies', 'Matrix builds']],
    ['Quality gates', ['Linting', 'Unit tests', 'Type checks', 'Preview deployments']],
    ['Delivery', ['Environment secrets', 'Rollbacks', 'Release tagging', 'Zero-downtime deploys']]
  ]),
  road('websec', 'Web Security', 'security', 'intermediate', 8, 'break it to understand it, then build it so it does not break.', [
    ['Foundations', ['How HTTP and cookies work', 'Same-origin policy', 'TLS basics', 'Threat modelling']],
    ['Common bugs', ['XSS', 'CSRF', 'SQL injection', 'SSRF', 'Broken access control']],
    ['Defence', ['Input validation', 'Content Security Policy', 'Password hashing', 'Secrets management', 'Dependency audits']],
    ['Practice', ['PortSwigger Academy labs', 'OWASP Juice Shop', 'Reading CVE write-ups']]
  ]),
  road('cyber', 'Cyber Security', 'security', 'beginner', 16, 'the wide map: networks, systems and how defenders think.', [
    ['Basics', ['Networking fundamentals', 'Linux and Windows internals', 'Cryptography basics', 'Scripting with Python']],
    ['Defence', ['Hardening systems', 'Logging and SIEM basics', 'Incident response', 'Backups and recovery']],
    ['Offence', ['Reconnaissance', 'Vulnerability scanning', 'Exploitation concepts', 'Post-exploitation concepts']],
    ['Practice', ['CTF platforms', 'Home lab', 'Reading advisories', 'Responsible disclosure']]
  ]),
  road('reverse', 'Reverse Engineering', 'security', 'advanced', 20, 'read programs you do not have the source for.', [
    ['Foundations', ['C and memory layout', 'x86-64 assembly', 'ARM assembly', 'Calling conventions', 'Executable formats: ELF and PE']],
    ['Tooling', ['Ghidra', 'IDA Free', 'Cutter and rizin', 'gdb and pwndbg', 'x64dbg']],
    ['Static analysis', ['Strings and imports', 'Control flow graphs', 'Decompiler output', 'Renaming and typing', 'Signatures and patterns']],
    ['Dynamic analysis', ['Breakpoints and tracing', 'Memory inspection', 'Syscall tracing', 'Anti-debugging concepts']],
    ['Malware analysis', ['Isolated lab setup', 'Behaviour analysis', 'Unpacking basics', 'Writing YARA rules', 'Reporting findings']],
    ['Practice', ['Crackmes', 'CTF reversing challenges', 'Reading write-ups', 'Patch diffing']]
  ]),
  road('algo', 'Algorithms and Data Structures', 'core', 'intermediate', 14, 'the toolbox behind every fast program.', [
    ['Basics', ['Big O notation', 'Arrays and strings', 'Hash maps and sets', 'Stacks and queues']],
    ['Structures', ['Linked lists', 'Trees and BSTs', 'Heaps', 'Graphs', 'Tries']],
    ['Techniques', ['Two pointers', 'Sliding window', 'Binary search', 'Recursion and backtracking', 'Dynamic programming']],
    ['Algorithms', ['Sorting', 'BFS and DFS', "Dijkstra's shortest path", 'Union find']]
  ]),
  road('testing', 'Testing', 'core', 'intermediate', 4, 'ship changes without holding your breath.', [
    ['Unit', ['Arrange, act, assert', 'Mocks and stubs', 'Test doubles vs real things', 'Coverage as a hint']],
    ['Integration', ['Database tests', 'API tests', 'Contract tests']],
    ['End to end', ['Playwright basics', 'Flaky test hygiene', 'Visual regression']]
  ])
]
