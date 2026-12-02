import { EXTRA_TREE } from './skillExtra'

export interface SkillLeafData {
  name: string
  url: string
  desc: string
}

export interface SkillFolderData {
  name: string
  items: SkillLeafData[]
}

export const SKILL_TREE: Record<string, SkillFolderData[]> = {
  frontend: [
    {
      name: "frameworks",
      items: [
        { name: "React", url: "https://react.dev", desc: "component-based UI library" },
        { name: "Next.js", url: "https://nextjs.org", desc: "React framework with routing and SSR" },
        { name: "Svelte", url: "https://svelte.dev", desc: "compiler-first reactive framework" },
        { name: "Vue.js", url: "https://vuejs.org", desc: "progressive framework for interfaces" },
        { name: "Astro", url: "https://astro.build", desc: "content sites with zero default JS" },
        { name: "Angular", url: "https://angular.dev", desc: "full framework from Google" },
        { name: "SolidJS", url: "https://www.solidjs.com", desc: "fine-grained reactive UI" },
        { name: "Preact", url: "https://preactjs.com", desc: "tiny React-compatible library" },
        { name: "Qwik", url: "https://qwik.dev", desc: "resumable, instant-loading apps" },
        { name: "Remix", url: "https://remix.run", desc: "nested routes and web standards" },
        { name: "Nuxt", url: "https://nuxt.com", desc: "the Vue meta-framework" },
        { name: "SvelteKit", url: "https://svelte.dev/docs/kit", desc: "full-stack Svelte apps" },
        { name: "Gatsby", url: "https://www.gatsbyjs.com", desc: "static sites with React" },
        { name: "Alpine.js", url: "https://alpinejs.dev", desc: "light behaviour in your markup" },
        { name: "htmx", url: "https://htmx.org", desc: "hypermedia without a heavy framework" },
        { name: "jQuery", url: "https://jquery.com", desc: "the classic DOM helper" },
        { name: "Lit", url: "https://lit.dev", desc: "fast web components" }
      ]
    },
    {
      name: "markup and styling",
      items: [
        { name: "HTML5", url: "https://developer.mozilla.org/docs/Web/HTML", desc: "semantic structure of every page" },
        { name: "CSS3", url: "https://developer.mozilla.org/docs/Web/CSS", desc: "layout, colour and motion" },
        { name: "SASS", url: "https://sass-lang.com", desc: "variables, nesting and mixins" },
        { name: "Less", url: "https://lesscss.org", desc: "CSS with variables and functions" },
        { name: "PostCSS", url: "https://postcss.org", desc: "transform CSS with plugins" },
        { name: "CSS Modules", url: "https://github.com/css-modules/css-modules", desc: "locally scoped class names" },
        { name: "Flexbox", url: "https://developer.mozilla.org/docs/Learn_web_development/Core/CSS_layout/Flexbox", desc: "one-dimensional layouts" },
        { name: "CSS Grid", url: "https://developer.mozilla.org/docs/Learn_web_development/Core/CSS_layout/Grids", desc: "two-dimensional layouts" },
        { name: "CSS Animations", url: "https://developer.mozilla.org/docs/Web/CSS/CSS_animations", desc: "keyframes and transitions" },
        { name: "Responsive Design", url: "https://developer.mozilla.org/docs/Learn_web_development/Core/CSS_layout/Responsive_Design", desc: "layouts that fit any screen" },
        { name: "Tailwind CSS", url: "https://tailwindcss.com", desc: "utility-first styling" },
        { name: "Bootstrap", url: "https://getbootstrap.com", desc: "components and grid system" },
        { name: "Bulma", url: "https://bulma.io", desc: "modern CSS framework" },
        { name: "daisyUI", url: "https://daisyui.com", desc: "Tailwind component classes" },
        { name: "Styled Components", url: "https://styled-components.com", desc: "CSS in JavaScript" },
        { name: "Emotion", url: "https://emotion.sh", desc: "flexible CSS-in-JS" }
      ]
    },
    {
      name: "ui libraries",
      items: [
        { name: "shadcn/ui", url: "https://ui.shadcn.com", desc: "copy-paste accessible components" },
        { name: "Material UI", url: "https://mui.com", desc: "React components, Material design" },
        { name: "Chakra UI", url: "https://chakra-ui.com", desc: "accessible component system" },
        { name: "Ant Design", url: "https://ant.design", desc: "enterprise UI components" },
        { name: "Radix UI", url: "https://www.radix-ui.com", desc: "unstyled accessible primitives" },
        { name: "Storybook", url: "https://storybook.js.org", desc: "build components in isolation" }
      ]
    },
    {
      name: "state and data",
      items: [
        { name: "Redux", url: "https://redux.js.org", desc: "predictable global state" },
        { name: "Zustand", url: "https://zustand.docs.pmnd.rs", desc: "small and simple state store" },
        { name: "TanStack Query", url: "https://tanstack.com/query", desc: "server state and caching" },
        { name: "React Router", url: "https://reactrouter.com", desc: "client-side routing" },
        { name: "React Hook Form", url: "https://react-hook-form.com", desc: "fast, light forms" },
        { name: "Zod", url: "https://zod.dev", desc: "schema validation with types" },
        { name: "Fetch API", url: "https://developer.mozilla.org/docs/Web/API/Fetch_API", desc: "requests from the browser" }
      ]
    },
    {
      name: "graphics and motion",
      items: [
        { name: "Framer Motion", url: "https://motion.dev", desc: "animation for React" },
        { name: "GSAP", url: "https://gsap.com", desc: "professional timeline animation" },
        { name: "Lottie", url: "https://lottiefiles.com", desc: "vector animations from JSON" },
        { name: "Three.js", url: "https://threejs.org", desc: "3D in the browser" },
        { name: "Babylon.js", url: "https://www.babylonjs.com", desc: "3D engine for the web" },
        { name: "PixiJS", url: "https://pixijs.com", desc: "fast 2D rendering" },
        { name: "p5.js", url: "https://p5js.org", desc: "creative coding on canvas" },
        { name: "D3.js", url: "https://d3js.org", desc: "data-driven documents" },
        { name: "Chart.js", url: "https://www.chartjs.org", desc: "simple charts on canvas" },
        { name: "Recharts", url: "https://recharts.org", desc: "composable React charts" },
        { name: "Canvas API", url: "https://developer.mozilla.org/docs/Web/API/Canvas_API", desc: "draw pixels with JavaScript" },
        { name: "SVG", url: "https://developer.mozilla.org/docs/Web/SVG", desc: "scalable vector graphics" },
        { name: "WebGL", url: "https://developer.mozilla.org/docs/Web/API/WebGL_API", desc: "GPU graphics in the browser" },
        { name: "WebGPU", url: "https://developer.mozilla.org/docs/Web/API/WebGPU_API", desc: "the modern graphics API" },
        { name: "Web Audio API", url: "https://developer.mozilla.org/docs/Web/API/Web_Audio_API", desc: "sound synthesis and effects" }
      ]
    },
    {
      name: "build tools",
      items: [
        { name: "Vite", url: "https://vite.dev", desc: "instant dev server and builds" },
        { name: "Webpack", url: "https://webpack.js.org", desc: "the classic module bundler" },
        { name: "Rollup", url: "https://rollupjs.org", desc: "bundler for libraries" },
        { name: "esbuild", url: "https://esbuild.github.io", desc: "extremely fast bundler" },
        { name: "Parcel", url: "https://parceljs.org", desc: "zero-config bundler" },
        { name: "Turbopack", url: "https://turbo.build/pack", desc: "Rust-powered bundler" },
        { name: "Babel", url: "https://babeljs.io", desc: "compile modern JavaScript" }
      ]
    },
    {
      name: "platform",
      items: [
        { name: "PWA", url: "https://web.dev/progressive-web-apps", desc: "installable, offline-ready web apps" },
        { name: "Service Workers", url: "https://developer.mozilla.org/docs/Web/API/Service_Worker_API", desc: "offline and background logic" },
        { name: "Web Workers", url: "https://developer.mozilla.org/docs/Web/API/Web_Workers_API", desc: "threads for the browser" },
        { name: "Web Components", url: "https://developer.mozilla.org/docs/Web/API/Web_components", desc: "custom elements and shadow DOM" },
        { name: "DOM", url: "https://developer.mozilla.org/docs/Web/API/Document_Object_Model", desc: "the document object model" },
        { name: "Browser Extensions", url: "https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions", desc: "add features to browsers" },
        { name: "React Native", url: "https://reactnative.dev", desc: "native mobile apps with React" },
        { name: "Capacitor", url: "https://capacitorjs.com", desc: "web apps as native apps" },
        { name: "Ionic", url: "https://ionicframework.com", desc: "cross-platform mobile UI" },
        { name: "Expo", url: "https://expo.dev", desc: "React Native toolchain" }
      ]
    },
    {
      name: "quality",
      items: [
        { name: "Cypress", url: "https://www.cypress.io", desc: "end-to-end browser testing" },
        { name: "Lighthouse", url: "https://developer.chrome.com/docs/lighthouse", desc: "performance and quality audits" },
        { name: "Accessibility", url: "https://developer.mozilla.org/docs/Web/Accessibility", desc: "usable by everyone" },
        { name: "SEO", url: "https://developers.google.com/search/docs", desc: "be found by search engines" },
        { name: "i18n", url: "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl", desc: "translations and locales" }
      ]
    }
  ],
  languages: [
    {
      name: "core languages",
      items: [
        { name: "TypeScript", url: "https://www.typescriptlang.org", desc: "typed JavaScript for real projects" },
        { name: "Python", url: "https://www.python.org", desc: "scripts, bots and backends" },
        { name: "JavaScript", url: "https://developer.mozilla.org/docs/Web/JavaScript", desc: "the language of the web" },
        { name: "C", url: "https://en.cppreference.com/w/c", desc: "low-level systems programming" },
        { name: "C++", url: "https://isocpp.org", desc: "performance and native apps" },
        { name: "C#", url: "https://learn.microsoft.com/dotnet/csharp", desc: ".NET apps and tooling" },
        { name: "Rust", url: "https://www.rust-lang.org", desc: "safe, fast systems code" },
        { name: "Go", url: "https://go.dev", desc: "simple concurrent services" },
        { name: "Java", url: "https://dev.java", desc: "the long-running enterprise staple" },
        { name: "Lua", url: "https://www.lua.org", desc: "tiny embeddable scripting" },
        { name: "Kotlin", url: "https://kotlinlang.org", desc: "modern JVM language" },
        { name: "Swift", url: "https://www.swift.org", desc: "Apple platforms" },
        { name: "Dart", url: "https://dart.dev", desc: "the language behind Flutter" },
        { name: "PHP", url: "https://www.php.net", desc: "server-side web scripting" },
        { name: "Ruby", url: "https://www.ruby-lang.org", desc: "elegant scripting" },
        { name: "Perl", url: "https://www.perl.org", desc: "text-processing veteran" },
        { name: "R", url: "https://www.r-project.org", desc: "statistics and data" },
        { name: "Julia", url: "https://julialang.org", desc: "fast scientific computing" },
        { name: "Haskell", url: "https://www.haskell.org", desc: "pure functional programming" },
        { name: "Elixir", url: "https://elixir-lang.org", desc: "fault-tolerant functional code" },
        { name: "Zig", url: "https://ziglang.org", desc: "simple low-level language" },
        { name: "Nim", url: "https://nim-lang.org", desc: "compiled and expressive" },
        { name: "Assembly", url: "https://en.wikipedia.org/wiki/Assembly_language", desc: "talking to the CPU directly" },
        { name: "Objective-C", url: "https://developer.apple.com/documentation/objectivec", desc: "legacy Apple language" },
        { name: "Delphi", url: "https://www.embarcadero.com/products/delphi", desc: "rapid desktop development" },
        { name: "Visual Basic", url: "https://learn.microsoft.com/dotnet/visual-basic", desc: "classic Windows scripting" },
        { name: "F#", url: "https://fsharp.org", desc: "functional .NET" },
        { name: "Scala", url: "https://www.scala-lang.org", desc: "functional and object-oriented JVM" },
        { name: "Clojure", url: "https://clojure.org", desc: "modern Lisp on the JVM" },
        { name: "Groovy", url: "https://groovy-lang.org", desc: "dynamic JVM scripting" },
        { name: "SQL", url: "https://www.postgresql.org/docs/current/sql.html", desc: "query and shape data" },
        { name: "WebAssembly", url: "https://webassembly.org", desc: "near-native code in browsers" }
      ]
    },
    {
      name: "scripting and shells",
      items: [
        { name: "Shell", url: "https://www.gnu.org/software/bash/manual", desc: "command line automation" },
        { name: "Bash", url: "https://www.gnu.org/software/bash", desc: "the default Linux shell" },
        { name: "zsh", url: "https://www.zsh.org", desc: "a powerful interactive shell" },
        { name: "Fish", url: "https://fishshell.com", desc: "friendly shell" },
        { name: "PowerShell", url: "https://learn.microsoft.com/powershell", desc: "Windows automation" },
        { name: "Batch Scripting", url: "https://learn.microsoft.com/windows-server/administration/windows-commands/windows-commands", desc: "classic Windows .bat files" },
        { name: "AutoHotkey", url: "https://www.autohotkey.com", desc: "automate Windows with hotkeys" }
      ]
    },
    {
      name: "data and markup",
      items: [
        { name: "JSON", url: "https://www.json.org", desc: "universal data format" },
        { name: "YAML", url: "https://yaml.org", desc: "human-friendly config" },
        { name: "TOML", url: "https://toml.io", desc: "simple config files" },
        { name: "Markdown", url: "https://www.markdownguide.org", desc: "plain text with formatting" },
        { name: "Regex", url: "https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_expressions", desc: "pattern matching" },
        { name: "GLSL", url: "https://www.khronos.org/opengl/wiki/OpenGL_Shading_Language", desc: "shader programs for the GPU" },
        { name: "LaTeX", url: "https://www.latex-project.org", desc: "typeset documents" }
      ]
    },
    {
      name: "desktop frameworks",
      items: [
        { name: "Electron", url: "https://www.electronjs.org", desc: "web tech in desktop apps" },
        { name: "Tauri", url: "https://tauri.app", desc: "small, secure Rust desktop apps" },
        { name: "Qt", url: "https://www.qt.io", desc: "cross-platform C++ framework" },
        { name: "QML", url: "https://doc.qt.io/qt-6/qmlapplications.html", desc: "declarative Qt interfaces" },
        { name: "Qt Quick", url: "https://doc.qt.io/qt-6/qtquick-index.html", desc: "fluid touch-friendly UIs" },
        { name: "Qt Widgets", url: "https://doc.qt.io/qt-6/qtwidgets-index.html", desc: "classic native widgets" },
        { name: "PySide6", url: "https://doc.qt.io/qtforpython-6", desc: "official Qt for Python" },
        { name: "PyQt", url: "https://www.riverbankcomputing.com/software/pyqt", desc: "Qt bindings for Python" },
        { name: "KDE Frameworks", url: "https://develop.kde.org/frameworks", desc: "libraries for Qt apps" },
        { name: ".NET", url: "https://dotnet.microsoft.com", desc: "Microsoft's app platform" },
        { name: "WPF", url: "https://learn.microsoft.com/dotnet/desktop/wpf", desc: "rich Windows desktop UIs" },
        { name: "WinForms", url: "https://learn.microsoft.com/dotnet/desktop/winforms", desc: "quick Windows forms" },
        { name: "WinUI", url: "https://learn.microsoft.com/windows/apps/winui", desc: "modern Windows interface" },
        { name: ".NET MAUI", url: "https://dotnet.microsoft.com/apps/maui", desc: "cross-platform .NET apps" },
        { name: "Avalonia", url: "https://avaloniaui.net", desc: "cross-platform XAML UI" },
        { name: "Win32 API", url: "https://learn.microsoft.com/windows/win32", desc: "native Windows programming" },
        { name: "GTK", url: "https://www.gtk.org", desc: "the GNOME toolkit" },
        { name: "wxWidgets", url: "https://www.wxwidgets.org", desc: "native-looking C++ toolkit" },
        { name: "wxPython", url: "https://wxpython.org", desc: "wxWidgets for Python" },
        { name: "FLTK", url: "https://www.fltk.org", desc: "light C++ GUI toolkit" },
        { name: "Dear ImGui", url: "https://github.com/ocornut/imgui", desc: "immediate-mode tool UIs" },
        { name: "tkinter", url: "https://docs.python.org/3/library/tkinter.html", desc: "Python's built-in GUI" },
        { name: "CustomTkinter", url: "https://customtkinter.tomschimansky.com", desc: "modern-looking tkinter" },
        { name: "Kivy", url: "https://kivy.org", desc: "touch-ready Python apps" },
        { name: "Dear PyGui", url: "https://github.com/hoffstadt/DearPyGui", desc: "GPU-accelerated Python GUI" },
        { name: "Flet", url: "https://flet.dev", desc: "Flutter UIs from Python" },
        { name: "pywebview", url: "https://pywebview.flowrl.com", desc: "web UI in a native window" },
        { name: "Flutter", url: "https://flutter.dev", desc: "one codebase, every screen" },
        { name: "Wails", url: "https://wails.io", desc: "Go backend, web frontend" },
        { name: "NW.js", url: "https://nwjs.io", desc: "Node and Chromium apps" },
        { name: "Neutralinojs", url: "https://neutralino.js.org", desc: "lightweight desktop apps" },
        { name: "JavaFX", url: "https://openjfx.io", desc: "modern Java desktop UIs" },
        { name: "Java Swing", url: "https://docs.oracle.com/javase/tutorial/uiswing", desc: "classic Java GUI" },
        { name: "Compose Multiplatform", url: "https://www.jetbrains.com/compose-multiplatform", desc: "Kotlin UI everywhere" },
        { name: "SwiftUI", url: "https://developer.apple.com/xcode/swiftui", desc: "declarative Apple UIs" },
        { name: "SDL", url: "https://www.libsdl.org", desc: "low-level media and input" },
        { name: "SFML", url: "https://www.sfml-dev.org", desc: "simple multimedia library" },
        { name: "Raylib", url: "https://www.raylib.com", desc: "easy game and graphics library" },
        { name: "Pygame", url: "https://www.pygame.org", desc: "2D games in Python" }
      ]
    },
    {
      name: "desktop features",
      items: [
        { name: "System Tray Apps", url: "https://www.electronjs.org/docs/latest/tutorial/tray", desc: "background tools in the tray" },
        { name: "Auto Updaters", url: "https://www.electronjs.org/docs/latest/tutorial/updates", desc: "ship updates silently" },
        { name: "Native Modules", url: "https://nodejs.org/api/addons.html", desc: "C++ addons for apps" },
        { name: "IPC", url: "https://www.electronjs.org/docs/latest/tutorial/ipc", desc: "talk between processes" },
        { name: "Windows Registry", url: "https://learn.microsoft.com/windows/win32/sysinfo/registry", desc: "read and write settings" }
      ]
    },
    {
      name: "packaging",
      items: [
        { name: "PyInstaller", url: "https://pyinstaller.org", desc: "bundle Python into exe files" },
        { name: "Nuitka", url: "https://nuitka.net", desc: "compile Python to native code" },
        { name: "cx_Freeze", url: "https://cx-freeze.readthedocs.io", desc: "freeze Python apps" },
        { name: "Inno Setup", url: "https://jrsoftware.org/isinfo.php", desc: "Windows installer builder" },
        { name: "NSIS", url: "https://nsis.sourceforge.io", desc: "scriptable installers" },
        { name: "WiX Toolset", url: "https://wixtoolset.org", desc: "MSI installers" },
        { name: "MSIX", url: "https://learn.microsoft.com/windows/msix", desc: "modern Windows packaging" },
        { name: "AppImage", url: "https://appimage.org", desc: "portable Linux apps" },
        { name: "Flatpak", url: "https://flatpak.org", desc: "sandboxed Linux apps" },
        { name: "Snap", url: "https://snapcraft.io", desc: "universal Linux packages" },
        { name: "electron-builder", url: "https://www.electron.build", desc: "package Electron apps" },
        { name: "Electron Forge", url: "https://www.electronforge.io", desc: "build and publish Electron" }
      ]
    },
    {
      name: "build systems",
      items: [
        { name: "CMake", url: "https://cmake.org", desc: "cross-platform build generator" },
        { name: "Meson", url: "https://mesonbuild.com", desc: "fast, friendly build system" },
        { name: "Make", url: "https://www.gnu.org/software/make", desc: "the original build tool" },
        { name: "vcpkg", url: "https://vcpkg.io", desc: "C++ package manager" },
        { name: "Conan", url: "https://conan.io", desc: "C and C++ packages" },
        { name: "MSVC", url: "https://learn.microsoft.com/cpp", desc: "Microsoft C++ compiler" },
        { name: "GCC", url: "https://gcc.gnu.org", desc: "GNU compiler collection" },
        { name: "Clang", url: "https://clang.llvm.org", desc: "LLVM C and C++ compiler" },
        { name: "MinGW", url: "https://www.mingw-w64.org", desc: "GCC for Windows" }
      ]
    }
  ],
  backend: [
    {
      name: "runtimes",
      items: [
        { name: "Node.js", url: "https://nodejs.org", desc: "JavaScript on the server" },
        { name: "Bun", url: "https://bun.sh", desc: "all-in-one fast runtime" },
        { name: "Deno", url: "https://deno.com", desc: "secure TypeScript runtime" },
        { name: "Cloudflare Workers", url: "https://workers.cloudflare.com", desc: "code at the edge" },
        { name: "Serverless", url: "https://www.cloudflare.com/learning/serverless/what-is-serverless", desc: "run code without servers" },
        { name: "AWS Lambda", url: "https://aws.amazon.com/lambda", desc: "functions on demand" },
        { name: "Durable Objects", url: "https://developers.cloudflare.com/durable-objects", desc: "stateful edge compute" }
      ]
    },
    {
      name: "web frameworks",
      items: [
        { name: "Express", url: "https://expressjs.com", desc: "minimal Node framework" },
        { name: "Fastify", url: "https://fastify.dev", desc: "fast, low-overhead Node" },
        { name: "Hono", url: "https://hono.dev", desc: "tiny framework for any runtime" },
        { name: "Koa", url: "https://koajs.com", desc: "lean middleware framework" },
        { name: "NestJS", url: "https://nestjs.com", desc: "structured TypeScript backends" },
        { name: "Elysia", url: "https://elysiajs.com", desc: "ergonomic Bun framework" },
        { name: "FastAPI", url: "https://fastapi.tiangolo.com", desc: "typed Python APIs" },
        { name: "Flask", url: "https://flask.palletsprojects.com", desc: "lightweight Python web" },
        { name: "Django", url: "https://www.djangoproject.com", desc: "batteries-included Python" },
        { name: "Laravel", url: "https://laravel.com", desc: "elegant PHP framework" },
        { name: "Spring Boot", url: "https://spring.io/projects/spring-boot", desc: "Java services quickly" },
        { name: "ASP.NET Core", url: "https://dotnet.microsoft.com/apps/aspnet", desc: "fast C# web apps" },
        { name: "Gin", url: "https://gin-gonic.com", desc: "quick Go web framework" },
        { name: "Fiber", url: "https://gofiber.io", desc: "Express-style Go" },
        { name: "Actix", url: "https://actix.rs", desc: "powerful Rust web" },
        { name: "Axum", url: "https://github.com/tokio-rs/axum", desc: "ergonomic Rust web" },
        { name: "Ruby on Rails", url: "https://rubyonrails.org", desc: "convention over configuration" },
        { name: "Phoenix", url: "https://www.phoenixframework.org", desc: "real-time Elixir web" },
        { name: "Uvicorn", url: "https://www.uvicorn.org", desc: "ASGI server for Python" },
        { name: "Gunicorn", url: "https://gunicorn.org", desc: "production Python server" }
      ]
    },
    {
      name: "apis and protocols",
      items: [
        { name: "REST", url: "https://developer.mozilla.org/docs/Glossary/REST", desc: "resource-based HTTP APIs" },
        { name: "GraphQL", url: "https://graphql.org", desc: "ask for exactly what you need" },
        { name: "tRPC", url: "https://trpc.io", desc: "end-to-end typed APIs" },
        { name: "gRPC", url: "https://grpc.io", desc: "fast binary RPC" },
        { name: "Protobuf", url: "https://protobuf.dev", desc: "compact data schemas" },
        { name: "OpenAPI", url: "https://www.openapis.org", desc: "describe your API" },
        { name: "Swagger", url: "https://swagger.io", desc: "interactive API docs" },
        { name: "WebSockets", url: "https://developer.mozilla.org/docs/Web/API/WebSockets_API", desc: "two-way real-time messages" },
        { name: "Socket.IO", url: "https://socket.io", desc: "real-time events" },
        { name: "Server-Sent Events", url: "https://developer.mozilla.org/docs/Web/API/Server-sent_events", desc: "one-way live streams" },
        { name: "Webhooks", url: "https://developer.mozilla.org/docs/Glossary/Webhook", desc: "events pushed to your server" },
        { name: "HTTP/2", url: "https://developer.mozilla.org/docs/Web/HTTP/Evolution_of_HTTP", desc: "multiplexed requests" },
        { name: "CORS", url: "https://developer.mozilla.org/docs/Web/HTTP/CORS", desc: "cross-origin rules" },
        { name: "API Design", url: "https://learn.microsoft.com/azure/architecture/best-practices/api-design", desc: "clean, predictable endpoints" },
        { name: "Axios", url: "https://axios-http.com", desc: "promise-based HTTP client" }
      ]
    },
    {
      name: "auth and security",
      items: [
        { name: "JWT", url: "https://jwt.io", desc: "signed tokens" },
        { name: "OAuth", url: "https://oauth.net/2", desc: "log in with other services" },
        { name: "Passport.js", url: "https://www.passportjs.org", desc: "auth strategies for Node" },
        { name: "Auth0", url: "https://auth0.com", desc: "managed identity" },
        { name: "Session Auth", url: "https://developer.mozilla.org/docs/Web/HTTP/Authentication", desc: "cookies and sessions" },
        { name: "bcrypt", url: "https://github.com/kelektiv/node.bcrypt.js", desc: "hash passwords properly" },
        { name: "Argon2", url: "https://github.com/P-H-C/phc-winner-argon2", desc: "modern password hashing" },
        { name: "Rate Limiting", url: "https://developer.mozilla.org/docs/Web/HTTP/Status/429", desc: "stop abuse early" }
      ]
    },
    {
      name: "data layer",
      items: [
        { name: "Prisma", url: "https://www.prisma.io", desc: "typed ORM for Node" },
        { name: "Drizzle ORM", url: "https://orm.drizzle.team", desc: "SQL-like TypeScript ORM" },
        { name: "Sequelize", url: "https://sequelize.org", desc: "classic Node ORM" },
        { name: "TypeORM", url: "https://typeorm.io", desc: "decorators and entities" },
        { name: "Mongoose", url: "https://mongoosejs.com", desc: "MongoDB models" },
        { name: "SQLAlchemy", url: "https://www.sqlalchemy.org", desc: "Python SQL toolkit" },
        { name: "Alembic", url: "https://alembic.sqlalchemy.org", desc: "migrations for SQLAlchemy" },
        { name: "Pydantic", url: "https://docs.pydantic.dev", desc: "data validation in Python" },
        { name: "Caching", url: "https://developer.mozilla.org/docs/Web/HTTP/Caching", desc: "faster answers, less load" },
        { name: "Cloudflare R2", url: "https://developers.cloudflare.com/r2", desc: "object storage without egress fees" },
        { name: "File Uploads", url: "https://developer.mozilla.org/docs/Web/HTML/Element/input/file", desc: "receive and store files" }
      ]
    },
    {
      name: "bots and automation",
      items: [
        { name: "Telegram bots", url: "https://core.telegram.org/bots", desc: "commands, menus and payments" },
        { name: "Discord bots", url: "https://discord.com/developers/docs", desc: "moderation and community tools" },
        { name: "aiogram", url: "https://aiogram.dev", desc: "async Telegram bots in Python" },
        { name: "python-telegram-bot", url: "https://python-telegram-bot.org", desc: "friendly Telegram wrapper" },
        { name: "Telethon", url: "https://docs.telethon.dev", desc: "Telegram client library" },
        { name: "Pyrogram", url: "https://docs.pyrogram.org", desc: "modern Telegram client" },
        { name: "grammY", url: "https://grammy.dev", desc: "Telegram bots in TypeScript" },
        { name: "Telegraf", url: "https://telegrafjs.org", desc: "Telegram bots for Node" },
        { name: "discord.js", url: "https://discord.js.org", desc: "Discord bots in Node" },
        { name: "discord.py", url: "https://discordpy.readthedocs.io", desc: "Discord bots in Python" },
        { name: "Bots Automation", url: "https://core.telegram.org/bots/api", desc: "bots that do the boring work" },
        { name: "Cron jobs", url: "https://crontab.guru", desc: "run tasks on a schedule" },
        { name: "Task Schedulers", url: "https://crontab.guru", desc: "queued and timed work" },
        { name: "Celery", url: "https://docs.celeryq.dev", desc: "distributed task queue" }
      ]
    },
    {
      name: "scraping and browsers",
      items: [
        { name: "Puppeteer", url: "https://pptr.dev", desc: "control Chrome from code" },
        { name: "Playwright", url: "https://playwright.dev", desc: "cross-browser automation" },
        { name: "Selenium", url: "https://www.selenium.dev", desc: "classic browser automation" },
        { name: "BeautifulSoup", url: "https://www.crummy.com/software/BeautifulSoup", desc: "parse HTML in Python" },
        { name: "Scrapy", url: "https://scrapy.org", desc: "crawling framework" },
        { name: "Web Scraping", url: "https://scrapy.org", desc: "collect data from the web" }
      ]
    },
    {
      name: "messaging",
      items: [
        { name: "RabbitMQ", url: "https://www.rabbitmq.com", desc: "reliable message broker" },
        { name: "Kafka", url: "https://kafka.apache.org", desc: "event streaming" },
        { name: "NATS", url: "https://nats.io", desc: "fast cloud messaging" },
        { name: "BullMQ", url: "https://bullmq.io", desc: "Redis-backed job queues" },
        { name: "Message Queues", url: "https://www.rabbitmq.com/tutorials", desc: "decouple your services" },
        { name: "Nodemailer", url: "https://nodemailer.com", desc: "send email from Node" }
      ]
    },
    {
      name: "integrations",
      items: [
        { name: "Stripe API", url: "https://docs.stripe.com/api", desc: "payments" },
        { name: "OpenAI API", url: "https://platform.openai.com/docs", desc: "language models" },
        { name: "Anthropic API", url: "https://docs.claude.com", desc: "Claude models" }
      ]
    },
    {
      name: "practice",
      items: [
        { name: "Microservices", url: "https://microservices.io", desc: "small independent services" },
        { name: "Clean Architecture", url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html", desc: "layers that stay testable" },
        { name: "Pino", url: "https://getpino.io", desc: "fast JSON logging" },
        { name: "Winston", url: "https://github.com/winstonjs/winston", desc: "flexible logging" },
        { name: "Sentry", url: "https://sentry.io", desc: "error tracking" }
      ]
    }
  ],
  databases: [
    {
      name: "relational",
      items: [
        { name: "MySQL", url: "https://www.mysql.com", desc: "popular open-source SQL" },
        { name: "MariaDB", url: "https://mariadb.org", desc: "community MySQL fork" },
        { name: "PostgreSQL", url: "https://www.postgresql.org", desc: "the powerful open-source SQL" },
        { name: "SQLite", url: "https://www.sqlite.org", desc: "a database in one file" },
        { name: "SQL Server", url: "https://www.microsoft.com/sql-server", desc: "Microsoft's database" },
        { name: "Oracle Database", url: "https://www.oracle.com/database", desc: "enterprise SQL" },
        { name: "CockroachDB", url: "https://www.cockroachlabs.com", desc: "distributed SQL" },
        { name: "Neon", url: "https://neon.tech", desc: "serverless Postgres" },
        { name: "PlanetScale", url: "https://planetscale.com", desc: "scalable MySQL" },
        { name: "Turso", url: "https://turso.tech", desc: "SQLite at the edge" },
        { name: "libSQL", url: "https://github.com/tursodatabase/libsql", desc: "open fork of SQLite" },
        { name: "DuckDB", url: "https://duckdb.org", desc: "fast analytics in process" }
      ]
    },
    {
      name: "document and key-value",
      items: [
        { name: "MongoDB", url: "https://www.mongodb.com", desc: "flexible JSON documents" },
        { name: "MongoDB Atlas", url: "https://www.mongodb.com/atlas", desc: "managed MongoDB" },
        { name: "CouchDB", url: "https://couchdb.apache.org", desc: "sync-friendly documents" },
        { name: "Couchbase", url: "https://www.couchbase.com", desc: "document and key-value" },
        { name: "Firestore", url: "https://firebase.google.com/docs/firestore", desc: "realtime document store" },
        { name: "DynamoDB", url: "https://aws.amazon.com/dynamodb", desc: "managed key-value at scale" },
        { name: "Redis", url: "https://redis.io", desc: "in-memory data store" },
        { name: "Memcached", url: "https://memcached.org", desc: "simple memory cache" },
        { name: "etcd", url: "https://etcd.io", desc: "reliable config store" },
        { name: "LevelDB", url: "https://github.com/google/leveldb", desc: "embedded key-value" },
        { name: "RocksDB", url: "https://rocksdb.org", desc: "fast embedded storage" },
        { name: "Cassandra", url: "https://cassandra.apache.org", desc: "wide-column at scale" },
        { name: "ScyllaDB", url: "https://www.scylladb.com", desc: "Cassandra, faster" }
      ]
    },
    {
      name: "edge and browser",
      items: [
        { name: "Cloudflare D1", url: "https://developers.cloudflare.com/d1", desc: "SQLite on Cloudflare" },
        { name: "Cloudflare KV", url: "https://developers.cloudflare.com/kv", desc: "global key-value" },
        { name: "IndexedDB", url: "https://developer.mozilla.org/docs/Web/API/IndexedDB_API", desc: "client-side database" },
        { name: "Dexie.js", url: "https://dexie.org", desc: "friendly IndexedDB" },
        { name: "Local Storage", url: "https://developer.mozilla.org/docs/Web/API/Window/localStorage", desc: "tiny browser storage" },
        { name: "Embedded Databases", url: "https://www.sqlite.org/about.html", desc: "no server needed" }
      ]
    },
    {
      name: "backend platforms",
      items: [
        { name: "Supabase", url: "https://supabase.com", desc: "Postgres with batteries" },
        { name: "PocketBase", url: "https://pocketbase.io", desc: "backend in one file" },
        { name: "Appwrite", url: "https://appwrite.io", desc: "open-source backend" },
        { name: "Hasura", url: "https://hasura.io", desc: "instant GraphQL on data" }
      ]
    },
    {
      name: "graph, time series, analytics",
      items: [
        { name: "Neo4j", url: "https://neo4j.com", desc: "graph database" },
        { name: "ArangoDB", url: "https://arangodb.com", desc: "multi-model database" },
        { name: "SurrealDB", url: "https://surrealdb.com", desc: "multi-model database" },
        { name: "InfluxDB", url: "https://www.influxdata.com", desc: "time series data" },
        { name: "TimescaleDB", url: "https://www.timescale.com", desc: "time series on Postgres" },
        { name: "ClickHouse", url: "https://clickhouse.com", desc: "columnar analytics" }
      ]
    },
    {
      name: "search and vectors",
      items: [
        { name: "Elasticsearch", url: "https://www.elastic.co/elasticsearch", desc: "distributed search" },
        { name: "OpenSearch", url: "https://opensearch.org", desc: "open search suite" },
        { name: "Meilisearch", url: "https://www.meilisearch.com", desc: "instant typo-tolerant search" },
        { name: "Typesense", url: "https://typesense.org", desc: "fast search engine" },
        { name: "Algolia", url: "https://www.algolia.com", desc: "hosted search" },
        { name: "Full-Text Search", url: "https://www.postgresql.org/docs/current/textsearch.html", desc: "search inside your data" },
        { name: "pgvector", url: "https://github.com/pgvector/pgvector", desc: "vectors in Postgres" },
        { name: "Pinecone", url: "https://www.pinecone.io", desc: "managed vector database" },
        { name: "Chroma", url: "https://www.trychroma.com", desc: "AI-native embeddings store" },
        { name: "Qdrant", url: "https://qdrant.tech", desc: "vector search engine" },
        { name: "Weaviate", url: "https://weaviate.io", desc: "vector database" }
      ]
    },
    {
      name: "design and queries",
      items: [
        { name: "Schema Design", url: "https://www.postgresql.org/docs/current/ddl.html", desc: "model the data well" },
        { name: "Normalization", url: "https://en.wikipedia.org/wiki/Database_normalization", desc: "remove duplication" },
        { name: "ER Diagrams", url: "https://dbdiagram.io", desc: "draw your data model" },
        { name: "Indexing", url: "https://www.postgresql.org/docs/current/indexes.html", desc: "make queries fast" },
        { name: "Query Optimization", url: "https://www.postgresql.org/docs/current/using-explain.html", desc: "read the query plan" },
        { name: "SQL Joins", url: "https://www.postgresql.org/docs/current/tutorial-join.html", desc: "combine tables" },
        { name: "Views", url: "https://www.postgresql.org/docs/current/sql-createview.html", desc: "saved queries" },
        { name: "Stored Procedures", url: "https://www.postgresql.org/docs/current/sql-createprocedure.html", desc: "logic inside the database" },
        { name: "Triggers", url: "https://www.postgresql.org/docs/current/sql-createtrigger.html", desc: "react to data changes" },
        { name: "JSONB", url: "https://www.postgresql.org/docs/current/datatype-json.html", desc: "JSON inside Postgres" },
        { name: "Knex", url: "https://knexjs.org", desc: "SQL query builder" },
        { name: "Kysely", url: "https://kysely.dev", desc: "type-safe SQL builder" }
      ]
    },
    {
      name: "reliability",
      items: [
        { name: "Migrations", url: "https://www.prisma.io/docs/orm/prisma-migrate", desc: "evolve schemas safely" },
        { name: "Transactions", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html", desc: "all or nothing" },
        { name: "ACID", url: "https://en.wikipedia.org/wiki/ACID", desc: "guarantees that data stays correct" },
        { name: "Replication", url: "https://www.postgresql.org/docs/current/high-availability.html", desc: "copies for safety and speed" },
        { name: "Sharding", url: "https://www.mongodb.com/docs/manual/sharding", desc: "split data across servers" },
        { name: "Backups", url: "https://www.postgresql.org/docs/current/backup.html", desc: "restore when things break" },
        { name: "Connection Pooling", url: "https://www.pgbouncer.org", desc: "reuse connections" },
        { name: "Redis Pub/Sub", url: "https://redis.io/docs/latest/develop/interact/pubsub", desc: "simple real-time messages" }
      ]
    },
    {
      name: "clients",
      items: [
        { name: "DBeaver", url: "https://dbeaver.io", desc: "universal database client" },
        { name: "pgAdmin", url: "https://www.pgadmin.org", desc: "Postgres administration" },
        { name: "TablePlus", url: "https://tableplus.com", desc: "clean native client" },
        { name: "MongoDB Compass", url: "https://www.mongodb.com/products/tools/compass", desc: "explore MongoDB visually" }
      ]
    }
  ],
  devops: [
    {
      name: "containers",
      items: [
        { name: "Docker", url: "https://www.docker.com", desc: "package apps anywhere" },
        { name: "Docker Compose", url: "https://docs.docker.com/compose", desc: "multi-container setups" },
        { name: "Docker Swarm", url: "https://docs.docker.com/engine/swarm", desc: "simple orchestration" },
        { name: "Podman", url: "https://podman.io", desc: "daemonless containers" },
        { name: "Portainer", url: "https://www.portainer.io", desc: "manage containers visually" },
        { name: "Kubernetes", url: "https://kubernetes.io", desc: "orchestrate at scale" },
        { name: "Helm", url: "https://helm.sh", desc: "Kubernetes package manager" },
        { name: "Minikube", url: "https://minikube.sigs.k8s.io", desc: "Kubernetes on your laptop" },
        { name: "k3s", url: "https://k3s.io", desc: "lightweight Kubernetes" }
      ]
    },
    {
      name: "servers and linux",
      items: [
        { name: "Linux", url: "https://www.kernel.org", desc: "the heart of servers" },
        { name: "Ubuntu", url: "https://ubuntu.com", desc: "friendly server distro" },
        { name: "Debian", url: "https://www.debian.org", desc: "stable and dependable" },
        { name: "Arch Linux", url: "https://archlinux.org", desc: "rolling and minimal" },
        { name: "Fedora", url: "https://fedoraproject.org", desc: "modern and fresh" },
        { name: "Rocky Linux", url: "https://rockylinux.org", desc: "enterprise-compatible" },
        { name: "Alpine Linux", url: "https://alpinelinux.org", desc: "tiny container base" },
        { name: "systemd", url: "https://systemd.io", desc: "services and timers" },
        { name: "Bash Scripting", url: "https://www.gnu.org/software/bash/manual", desc: "automate the server" },
        { name: "Shell Automation", url: "https://www.gnu.org/software/bash/manual", desc: "scripts that run themselves" },
        { name: "tmux", url: "https://github.com/tmux/tmux/wiki", desc: "persistent terminal sessions" },
        { name: "Cron", url: "https://crontab.guru", desc: "scheduled jobs" },
        { name: "VPS", url: "https://www.hetzner.com/cloud", desc: "your own virtual server" }
      ]
    },
    {
      name: "web servers and proxies",
      items: [
        { name: "Nginx", url: "https://nginx.org", desc: "fast web server and proxy" },
        { name: "Caddy", url: "https://caddyserver.com", desc: "automatic HTTPS server" },
        { name: "Traefik", url: "https://traefik.io", desc: "dynamic reverse proxy" },
        { name: "HAProxy", url: "https://www.haproxy.org", desc: "reliable load balancer" },
        { name: "Apache HTTP Server", url: "https://httpd.apache.org", desc: "the classic web server" },
        { name: "Reverse Proxy", url: "https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy", desc: "one front door for services" },
        { name: "Load Balancing", url: "https://www.cloudflare.com/learning/performance/what-is-load-balancing", desc: "spread traffic evenly" }
      ]
    },
    {
      name: "security and networking",
      items: [
        { name: "SSH", url: "https://www.openssh.com", desc: "secure remote access" },
        { name: "UFW", url: "https://help.ubuntu.com/community/UFW", desc: "simple firewall" },
        { name: "Fail2ban", url: "https://www.fail2ban.org", desc: "ban brute-force attempts" },
        { name: "iptables", url: "https://netfilter.org", desc: "low-level firewall" },
        { name: "Server Hardening", url: "https://www.cisecurity.org/cis-benchmarks", desc: "lock the server down" },
        { name: "Let's Encrypt", url: "https://letsencrypt.org", desc: "free certificates" },
        { name: "Certbot", url: "https://certbot.eff.org", desc: "automate certificates" },
        { name: "SSL/TLS", url: "https://developer.mozilla.org/docs/Web/Security/Transport_Layer_Security", desc: "encrypted connections" },
        { name: "WireGuard", url: "https://www.wireguard.com", desc: "fast modern VPN" },
        { name: "Tailscale", url: "https://tailscale.com", desc: "easy private networks" },
        { name: "DNS", url: "https://www.cloudflare.com/learning/dns/what-is-dns", desc: "names to addresses" },
        { name: "CDN", url: "https://www.cloudflare.com/learning/cdn/what-is-a-cdn", desc: "serve content near users" },
        { name: "Cloudflare", url: "https://www.cloudflare.com", desc: "DNS, CDN and security" },
        { name: "Cloudflare Tunnel", url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks", desc: "expose services safely" },
        { name: "Cloudflare WAF", url: "https://www.cloudflare.com/application-services/products/waf", desc: "block bad requests" },
        { name: "Secrets Management", url: "https://www.vaultproject.io", desc: "keep keys out of code" },
        { name: "HashiCorp Vault", url: "https://www.vaultproject.io", desc: "store and rotate secrets" },
        { name: "Environment Variables", url: "https://12factor.net/config", desc: "config outside code" }
      ]
    },
    {
      name: "ci and delivery",
      items: [
        { name: "GitHub Actions", url: "https://github.com/features/actions", desc: "workflows in your repo" },
        { name: "GitLab CI", url: "https://docs.gitlab.com/ci", desc: "pipelines on GitLab" },
        { name: "Jenkins", url: "https://www.jenkins.io", desc: "classic automation server" },
        { name: "CircleCI", url: "https://circleci.com", desc: "hosted pipelines" },
        { name: "Argo CD", url: "https://argo-cd.readthedocs.io", desc: "GitOps for Kubernetes" },
        { name: "CI/CD", url: "https://docs.github.com/actions/get-started/understand-github-actions", desc: "test and ship automatically" },
        { name: "Zero Downtime Deploys", url: "https://martinfowler.com/bliki/BlueGreenDeployment.html", desc: "update without a gap" }
      ]
    },
    {
      name: "infrastructure as code",
      items: [
        { name: "Terraform", url: "https://www.terraform.io", desc: "declarative infrastructure" },
        { name: "Ansible", url: "https://www.ansible.com", desc: "configuration over SSH" },
        { name: "Pulumi", url: "https://www.pulumi.com", desc: "infrastructure in real code" },
        { name: "Vagrant", url: "https://www.vagrantup.com", desc: "reproducible dev machines" }
      ]
    },
    {
      name: "virtualization",
      items: [
        { name: "VirtualBox", url: "https://www.virtualbox.org", desc: "free virtual machines" },
        { name: "VMware", url: "https://www.vmware.com", desc: "virtualization suite" },
        { name: "Proxmox", url: "https://www.proxmox.com", desc: "open virtualization platform" },
        { name: "KVM", url: "https://linux-kvm.org", desc: "Linux hardware virtualization" },
        { name: "QEMU", url: "https://www.qemu.org", desc: "machine emulator" },
        { name: "Hyper-V", url: "https://learn.microsoft.com/virtualization/hyper-v-on-windows", desc: "Windows hypervisor" }
      ]
    },
    {
      name: "hosting",
      items: [
        { name: "Cloudflare Pages", url: "https://pages.cloudflare.com", desc: "static hosting on the edge" },
        { name: "Vercel", url: "https://vercel.com", desc: "deploy frontend instantly" },
        { name: "Netlify", url: "https://www.netlify.com", desc: "git-based web hosting" },
        { name: "Firebase", url: "https://firebase.google.com", desc: "Google's app platform" },
        { name: "Heroku", url: "https://www.heroku.com", desc: "push-to-deploy hosting" },
        { name: "Railway", url: "https://railway.com", desc: "simple cloud deploys" },
        { name: "Render", url: "https://render.com", desc: "easy managed hosting" },
        { name: "Fly.io", url: "https://fly.io", desc: "run apps near users" },
        { name: "Coolify", url: "https://coolify.io", desc: "self-hosted deploy platform" },
        { name: "AWS", url: "https://aws.amazon.com", desc: "the biggest cloud" },
        { name: "Azure", url: "https://azure.microsoft.com", desc: "Microsoft cloud" },
        { name: "Google Cloud", url: "https://cloud.google.com", desc: "Google's cloud" },
        { name: "DigitalOcean", url: "https://www.digitalocean.com", desc: "friendly cloud servers" },
        { name: "Hetzner", url: "https://www.hetzner.com", desc: "great-value servers" },
        { name: "Linode", url: "https://www.linode.com", desc: "straightforward cloud" },
        { name: "Oracle Cloud", url: "https://www.oracle.com/cloud", desc: "generous free tier" }
      ]
    },
    {
      name: "monitoring",
      items: [
        { name: "Grafana", url: "https://grafana.com", desc: "dashboards for everything" },
        { name: "Prometheus", url: "https://prometheus.io", desc: "metrics and alerts" },
        { name: "Loki", url: "https://grafana.com/oss/loki", desc: "logs for Grafana" },
        { name: "Uptime Kuma", url: "https://github.com/louislam/uptime-kuma", desc: "self-hosted uptime checks" },
        { name: "Log Management", url: "https://grafana.com/oss/loki", desc: "find the needle in logs" }
      ]
    }
  ],
  tools: [
    {
      name: "version control",
      items: [
        { name: "Git", url: "https://git-scm.com", desc: "track every change" },
        { name: "GitHub", url: "https://github.com", desc: "code hosting and collaboration" },
        { name: "GitLab", url: "https://gitlab.com", desc: "DevOps platform" },
        { name: "Bitbucket", url: "https://bitbucket.org", desc: "Atlassian code hosting" },
        { name: "GitHub CLI", url: "https://cli.github.com", desc: "GitHub from the terminal" },
        { name: "GitHub Projects", url: "https://docs.github.com/issues/planning-and-tracking-with-projects", desc: "planning boards" },
        { name: "Git Flow", url: "https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow", desc: "a branching model" },
        { name: "Conventional Commits", url: "https://www.conventionalcommits.org", desc: "readable commit messages" },
        { name: "Semantic Versioning", url: "https://semver.org", desc: "meaningful version numbers" },
        { name: "Husky", url: "https://typicode.github.io/husky", desc: "git hooks made easy" },
        { name: "Commitlint", url: "https://commitlint.js.org", desc: "lint commit messages" },
        { name: "Code Review", url: "https://google.github.io/eng-practices/review", desc: "catch problems together" }
      ]
    },
    {
      name: "editors and ides",
      items: [
        { name: "VSCode", url: "https://code.visualstudio.com", desc: "my daily editor" },
        { name: "Visual Studio", url: "https://visualstudio.microsoft.com", desc: "the full Windows IDE" },
        { name: "Qt Creator", url: "https://www.qt.io/product/development-tools", desc: "IDE for Qt apps" },
        { name: "JetBrains", url: "https://www.jetbrains.com", desc: "smart IDE family" },
        { name: "WebStorm", url: "https://www.jetbrains.com/webstorm", desc: "IDE for web" },
        { name: "PyCharm", url: "https://www.jetbrains.com/pycharm", desc: "IDE for Python" },
        { name: "IntelliJ IDEA", url: "https://www.jetbrains.com/idea", desc: "IDE for Java" },
        { name: "CLion", url: "https://www.jetbrains.com/clion", desc: "IDE for C and C++" },
        { name: "Rider", url: "https://www.jetbrains.com/rider", desc: "IDE for .NET" },
        { name: "Android Studio", url: "https://developer.android.com/studio", desc: "Android development" },
        { name: "Neovim", url: "https://neovim.io", desc: "modern Vim" },
        { name: "Vim", url: "https://www.vim.org", desc: "modal editing" },
        { name: "Emacs", url: "https://www.gnu.org/software/emacs", desc: "the extensible editor" },
        { name: "Sublime Text", url: "https://www.sublimetext.com", desc: "fast and light" },
        { name: "Zed", url: "https://zed.dev", desc: "high-performance editor" },
        { name: "Cursor", url: "https://cursor.com", desc: "AI-assisted editor" },
        { name: "Notepad++", url: "https://notepad-plus-plus.org", desc: "quick Windows editor" },
        { name: "Keyboard Shortcuts", url: "https://code.visualstudio.com/docs/getstarted/keybindings", desc: "speed through muscle memory" }
      ]
    },
    {
      name: "terminal",
      items: [
        { name: "Windows Terminal", url: "https://learn.microsoft.com/windows/terminal", desc: "tabs and panes" },
        { name: "Alacritty", url: "https://alacritty.org", desc: "GPU-accelerated terminal" },
        { name: "Kitty", url: "https://sw.kovidgoyal.net/kitty", desc: "fast, feature-rich terminal" },
        { name: "WezTerm", url: "https://wezterm.org", desc: "configurable terminal" },
        { name: "Oh My Zsh", url: "https://ohmyz.sh", desc: "zsh configuration" },
        { name: "Starship", url: "https://starship.rs", desc: "a cross-shell prompt" },
        { name: "fzf", url: "https://github.com/junegunn/fzf", desc: "fuzzy find anything" },
        { name: "ripgrep", url: "https://github.com/BurntSushi/ripgrep", desc: "blazing-fast search" },
        { name: "curl", url: "https://curl.se", desc: "talk HTTP from the shell" },
        { name: "jq", url: "https://jqlang.org", desc: "slice and filter JSON" },
        { name: "Dotfiles", url: "https://dotfiles.github.io", desc: "portable configuration" }
      ]
    },
    {
      name: "package managers",
      items: [
        { name: "npm", url: "https://www.npmjs.com", desc: "the JavaScript registry" },
        { name: "pnpm", url: "https://pnpm.io", desc: "fast, disk-friendly installs" },
        { name: "yarn", url: "https://yarnpkg.com", desc: "another JavaScript manager" },
        { name: "Homebrew", url: "https://brew.sh", desc: "packages for macOS and Linux" },
        { name: "winget", url: "https://learn.microsoft.com/windows/package-manager/winget", desc: "Windows package manager" },
        { name: "Chocolatey", url: "https://chocolatey.org", desc: "community Windows packages" },
        { name: "apt", url: "https://wiki.debian.org/Apt", desc: "Debian package manager" },
        { name: "pacman", url: "https://wiki.archlinux.org/title/Pacman", desc: "Arch package manager" },
        { name: "Turborepo", url: "https://turbo.build/repo", desc: "monorepo builds" },
        { name: "Nx", url: "https://nx.dev", desc: "smart monorepo tooling" }
      ]
    },
    {
      name: "api and network",
      items: [
        { name: "Postman", url: "https://www.postman.com", desc: "design and test APIs" },
        { name: "Insomnia", url: "https://insomnia.rest", desc: "simple API client" },
        { name: "Thunder Client", url: "https://www.thunderclient.com", desc: "REST client in the editor" },
        { name: "Bruno", url: "https://www.usebruno.com", desc: "open-source API client" },
        { name: "Hoppscotch", url: "https://hoppscotch.io", desc: "lightweight API tester" },
        { name: "Charles Proxy", url: "https://www.charlesproxy.com", desc: "inspect HTTP traffic" },
        { name: "Fiddler", url: "https://www.telerik.com/fiddler", desc: "debug web traffic" },
        { name: "Wireshark", url: "https://www.wireshark.org", desc: "inspect network packets" },
        { name: "Nmap", url: "https://nmap.org", desc: "map open ports" }
      ]
    },
    {
      name: "quality",
      items: [
        { name: "ESLint", url: "https://eslint.org", desc: "find problems in code" },
        { name: "Prettier", url: "https://prettier.io", desc: "consistent formatting" },
        { name: "Linting", url: "https://eslint.org/docs/latest", desc: "catch mistakes early" },
        { name: "Vitest", url: "https://vitest.dev", desc: "fast unit tests" },
        { name: "Jest", url: "https://jestjs.io", desc: "batteries-included testing" },
        { name: "Unit Testing", url: "https://vitest.dev/guide", desc: "prove small parts work" },
        { name: "Type Checking", url: "https://www.typescriptlang.org/docs", desc: "errors before runtime" }
      ]
    },
    {
      name: "debugging",
      items: [
        { name: "Chrome DevTools", url: "https://developer.chrome.com/docs/devtools", desc: "debug the web" },
        { name: "Firefox DevTools", url: "https://firefox-source-docs.mozilla.org/devtools-user", desc: "inspect and tweak pages" },
        { name: "React DevTools", url: "https://react.dev/learn/react-developer-tools", desc: "inspect components" },
        { name: "Debugging", url: "https://developer.chrome.com/docs/devtools/javascript", desc: "find the real cause" },
        { name: "Profiling", url: "https://developer.chrome.com/docs/devtools/performance", desc: "measure before optimizing" },
        { name: "Valgrind", url: "https://valgrind.org", desc: "memory error detection" },
        { name: "GDB", url: "https://www.sourceware.org/gdb", desc: "debug native programs" },
        { name: "x64dbg", url: "https://x64dbg.com", desc: "debug Windows binaries" },
        { name: "Process Monitor", url: "https://learn.microsoft.com/sysinternals/downloads/procmon", desc: "watch system activity" },
        { name: "Hot Reload", url: "https://vite.dev/guide/features.html#hot-module-replacement", desc: "see changes instantly" }
      ]
    },
    {
      name: "environments",
      items: [
        { name: "WSL", url: "https://learn.microsoft.com/windows/wsl", desc: "Linux inside Windows" },
        { name: "Docker Desktop", url: "https://www.docker.com/products/docker-desktop", desc: "containers on your desktop" }
      ]
    },
    {
      name: "design",
      items: [
        { name: "Figma", url: "https://www.figma.com", desc: "collaborative interface design" },
        { name: "Adobe Photoshop", url: "https://www.adobe.com/products/photoshop.html", desc: "image editing" },
        { name: "Adobe Illustrator", url: "https://www.adobe.com/products/illustrator.html", desc: "vector graphics" },
        { name: "Blender", url: "https://www.blender.org", desc: "3D creation suite" },
        { name: "Canva", url: "https://www.canva.com", desc: "quick graphics" },
        { name: "Excalidraw", url: "https://excalidraw.com", desc: "hand-drawn diagrams" },
        { name: "Mermaid", url: "https://mermaid.js.org", desc: "diagrams from text" },
        { name: "draw.io", url: "https://www.drawio.com", desc: "flowcharts and diagrams" }
      ]
    },
    {
      name: "planning and reference",
      items: [
        { name: "Linear", url: "https://linear.app", desc: "fast issue tracking" },
        { name: "Jira", url: "https://www.atlassian.com/software/jira", desc: "project tracking" },
        { name: "Trello", url: "https://trello.com", desc: "kanban boards" },
        { name: "Notion", url: "https://www.notion.com", desc: "notes and docs" },
        { name: "Obsidian", url: "https://obsidian.md", desc: "linked markdown notes" },
        { name: "Slack", url: "https://slack.com", desc: "team chat" },
        { name: "Discord", url: "https://discord.com", desc: "community chat" },
        { name: "Regex101", url: "https://regex101.com", desc: "test regular expressions" },
        { name: "Can I Use", url: "https://caniuse.com", desc: "browser support tables" },
        { name: "MDN", url: "https://developer.mozilla.org", desc: "the web docs" },
        { name: "Stack Overflow", url: "https://stackoverflow.com", desc: "answers to everything" }
      ]
    }
  ],
}

export function skillGroups(key: string): SkillFolderData[] {
  return [...(SKILL_TREE[key] ?? []), ...(EXTRA_TREE[key] ?? [])]
}

export function skillNames(key: string): string[] {
  return skillGroups(key).flatMap((f) => f.items.map((i) => i.name))
}

export const SKILL_URLS: Record<string, string> = Object.fromEntries(
  [...Object.values(SKILL_TREE), ...Object.values(EXTRA_TREE)].flatMap((fs) => fs.flatMap((f) => f.items.map((i) => [i.name, i.url] as const)))
)
