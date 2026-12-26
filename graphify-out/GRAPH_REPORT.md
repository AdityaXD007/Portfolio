# Graph Report - Portfolio  (2026-12-25)

## Corpus Check
- 33 files · ~15,688 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .lock 1, .css 1)

## Summary
- 190 nodes · 341 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd91d921`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend/package.json
- react
- LaptopScene.tsx
- CinematicIntro.tsx
- scripts
- Navbar.tsx
- dependencies
- LabPage.tsx
- ScreenContent.tsx
- layout.tsx
- compilerOptions
- package.json

## God Nodes (most connected - your core abstractions)
1. `react` - 22 edges
2. `compilerOptions` - 16 edges
3. `lucide-react` - 11 edges
4. `framer-motion` - 10 edges
5. `HomePage()` - 9 edges
6. `LabExperience()` - 8 edges
7. `next` - 7 edges
8. `@react-three/drei` - 6 edges
9. `@react-three/fiber` - 6 edges
10. `three` - 6 edges

## Surprising Connections (you probably didn't know these)
- `IntroRoutePage()` --calls--> `CinematicIntro()`  [EXTRACTED]
  Frontend/src/app/intro/page.tsx → Frontend/src/components/CinematicIntro.tsx
- `LabRoutePage()` --calls--> `LabExperience()`  [EXTRACTED]
  Frontend/src/app/lab/page.tsx → Frontend/src/components/LabExperience.tsx
- `HomePage()` --calls--> `Hero()`  [EXTRACTED]
  Frontend/src/app/page.tsx → Frontend/src/components/Hero.tsx
- `HomePage()` --calls--> `Navbar()`  [EXTRACTED]
  Frontend/src/app/page.tsx → Frontend/src/components/Navbar.tsx
- `LaptopScene()` --calls--> `Laptop()`  [EXTRACTED]
  Frontend/src/components/3d/LaptopScene.tsx → Frontend/src/components/3d/Laptop.tsx

## Import Cycles
- None detected.

## Communities (14 total, 3 thin omitted)

### Community 0 - "Frontend/package.json"
Cohesion: 0.10
Nodes (29): devDependencies, eslint@^10.2.1, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.5.0, tailwindcss@^4.2.4, @tailwindcss/postcss@^4.2.4, @types/node@^24.12.2 (+21 more)

### Community 1 - "react"
Cohesion: 0.19
Nodes (15): HomePage(), About(), Contact(), Experience(), timelineData, Footer(), ProjectData, ProjectFeature (+7 more)

### Community 2 - "LaptopScene.tsx"
Cohesion: 0.14
Nodes (17): @react-three/drei@^10.7.9, @react-three/fiber@^9.8.2, three@^0.187.0, GLTFLaptopProps, GLTFModelLaptop(), Laptop(), LaptopProps, ProceduralLaptop() (+9 more)

### Community 3 - "CinematicIntro.tsx"
Cohesion: 0.20
Nodes (12): IntroRoutePage(), metadata, CinematicIntro(), CinematicIntroProps, CLIP_SEGMENTS, ClipSegment, getSegmentAtProgress(), INTRO_CLIPS (+4 more)

### Community 4 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 5 - "Navbar.tsx"
Cohesion: 0.20
Nodes (14): react-scroll@^1.9.3, HeadlineTyping(), Hero(), skillPills, TERMINAL_LINES, TerminalTyping(), MagneticHeading(), MagneticHeadingProps (+6 more)

### Community 6 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, clsx@^2.1.1, framer-motion@^12.38.0, gsap@^3.15.1, @gsap/react@^2.1.2, lucide-react@^1.11.0, react@^19.2.5, react-dom@^19.2.5 (+6 more)

### Community 7 - "LabPage.tsx"
Cohesion: 0.14
Nodes (16): nextConfig, next@^16.1.6, LabRoutePage(), metadata, CanvasLoader(), LaptopScene(), LabExperience(), ProjectsList() (+8 more)

### Community 8 - "ScreenContent.tsx"
Cohesion: 0.24
Nodes (9): SCREEN_TIMELINE, ScreenContent(), ScreenContentProps, GithubIcon(), IconProps, LinkedinIcon(), ProjectsListProps, Project (+1 more)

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

- **Why does `react` connect `react` to `Frontend/package.json`, `LaptopScene.tsx`, `CinematicIntro.tsx`, `Navbar.tsx`, `dependencies`, `LabPage.tsx`, `ScreenContent.tsx`?**
  _High betweenness centrality (0.276) - this node is a cross-community bridge._
- **Should `Frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0989247311827957 - nodes in this community are weakly interconnected._
- **Why does `next` connect `LabPage.tsx` to `Frontend/package.json`, `layout.tsx`, `CinematicIntro.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `LaptopScene.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14210526315789473 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `Frontend/package.json`, `Navbar.tsx`, `dependencies`, `LabPage.tsx`, `ScreenContent.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `LabPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._