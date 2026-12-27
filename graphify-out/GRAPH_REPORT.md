# Graph Report - Portfolio  (2026-12-26)

## Corpus Check
- 35 files · ~18,013 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .lock 1, .css 1)

## Summary
- 206 nodes · 392 edges · 13 communities (10 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba7d18ac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend/package.json
- react
- LaptopScene.tsx
- CinematicIntro.tsx
- vercel.json
- dependencies
- LabPage.tsx
- ScreenContent.tsx
- Navbar.tsx
- compilerOptions
- package.json

## God Nodes (most connected - your core abstractions)
1. `react` - 23 edges
2. `compilerOptions` - 16 edges
3. `lucide-react` - 11 edges
4. `framer-motion` - 10 edges
5. `IntroRoutePage()` - 10 edges
6. `HomePage()` - 9 edges
7. `next` - 8 edges
8. `CinematicIntro()` - 8 edges
9. `Hero()` - 8 edges
10. `LabExperience()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `IntroRoutePage()` --calls--> `CinematicIntro()`  [EXTRACTED]
  Frontend/src/app/intro/page.tsx → Frontend/src/components/CinematicIntro.tsx
- `IntroRoutePage()` --calls--> `Hero()`  [EXTRACTED]
  Frontend/src/app/intro/page.tsx → Frontend/src/components/Hero.tsx
- `LabRoutePage()` --calls--> `LabExperience()`  [EXTRACTED]
  Frontend/src/app/lab/page.tsx → Frontend/src/components/LabExperience.tsx
- `HomePage()` --calls--> `Hero()`  [EXTRACTED]
  Frontend/src/app/page.tsx → Frontend/src/components/Hero.tsx
- `LabExperience()` --calls--> `LaptopScene()`  [EXTRACTED]
  Frontend/src/components/LabExperience.tsx → Frontend/src/components/3d/LaptopScene.tsx

## Import Cycles
- None detected.

## Communities (13 total, 3 thin omitted)

### Community 0 - "Frontend/package.json"
Cohesion: 0.08
Nodes (34): devDependencies, eslint@^10.2.1, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.5.0, tailwindcss@^4.2.4, @tailwindcss/postcss@^4.2.4, @types/node@^24.12.2 (+26 more)

### Community 1 - "react"
Cohesion: 0.22
Nodes (16): IntroRoutePage(), metadata, HomePage(), About(), Contact(), Experience(), timelineData, Footer() (+8 more)

### Community 2 - "LaptopScene.tsx"
Cohesion: 0.14
Nodes (19): @react-three/drei@^10.7.9, @react-three/fiber@^9.8.2, three@^0.187.0, GLTFLaptopProps, GLTFModelLaptop(), Laptop(), LaptopProps, ProceduralLaptop() (+11 more)

### Community 3 - "CinematicIntro.tsx"
Cohesion: 0.09
Nodes (25): gsap@^3.15.1, cinzel, inter, metadata, RootLayout(), anton, CinematicIntro(), CinematicIntroProps (+17 more)

### Community 6 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, clsx@^2.1.1, framer-motion@^12.38.0, @gsap/react@^2.1.2, lenis@^1.3.32, lucide-react@^1.11.0, next@^16.1.6, react@^19.2.5 (+9 more)

### Community 7 - "LabPage.tsx"
Cohesion: 0.16
Nodes (14): nextConfig, LabRoutePage(), metadata, CanvasLoader(), LabExperience(), ProjectsList(), checkCapabilities(), DEFAULT_CAPABILITIES (+6 more)

### Community 8 - "ScreenContent.tsx"
Cohesion: 0.25
Nodes (11): SCREEN_TIMELINE, ScreenContentProps, GithubIcon(), IconProps, LinkedinIcon(), navLinks, ProjectsListProps, Project (+3 more)

### Community 9 - "Navbar.tsx"
Cohesion: 0.24
Nodes (10): HeadlineTyping(), Hero(), skillPills, TERMINAL_LINES, TerminalTyping(), MagneticHeading(), MagneticHeadingProps, MagneticText() (+2 more)

### Community 10 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "package.json"
Cohesion: 0.67
Nodes (3): dependencies, lenis@^1.3.32, lenis

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ScreenContent.tsx` to `Frontend/package.json`, `react`, `LaptopScene.tsx`, `CinematicIntro.tsx`, `dependencies`, `LabPage.tsx`, `Navbar.tsx`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
- **Should `Frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08095238095238096 - nodes in this community are weakly interconnected._
- **Why does `next` connect `LabPage.tsx` to `Frontend/package.json`, `react`, `CinematicIntro.tsx`, `dependencies`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `LaptopScene.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Should `CinematicIntro.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09195402298850575 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._