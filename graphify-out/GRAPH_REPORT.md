# Graph Report - Portfolio  (2026-12-27)

## Corpus Check
- 39 files · ~20,326 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .lock 2, .css 1)

## Summary
- 225 nodes · 385 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14afdf8e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend/package.json
- framer-motion
- LaptopScene.tsx
- CinematicIntro.tsx
- layout.tsx
- vercel.json
- dependencies
- LabPage.tsx
- ScreenContent.tsx
- PortfolioShell.tsx
- compilerOptions
- package.json
- PhewaReliefScene.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 27 edges
2. `compilerOptions` - 16 edges
3. `lucide-react` - 12 edges
4. `framer-motion` - 10 edges
5. `next` - 9 edges
6. `CinematicIntro()` - 8 edges
7. `LabExperience()` - 8 edges
8. `@react-three/fiber` - 7 edges
9. `three` - 7 edges
10. `@react-three/drei` - 6 edges

## Surprising Connections (you probably didn't know these)
- `LabRoutePage()` --calls--> `LabExperience()`  [EXTRACTED]
  Frontend/src/app/lab/page.tsx → Frontend/src/components/LabExperience.tsx
- `HomePage()` --calls--> `PortfolioShell()`  [EXTRACTED]
  Frontend/src/app/page.tsx → Frontend/src/components/PortfolioShell.tsx
- `LabExperience()` --calls--> `LaptopScene()`  [EXTRACTED]
  Frontend/src/components/LabExperience.tsx → Frontend/src/components/3d/LaptopScene.tsx
- `Hero()` --calls--> `PhewaReliefCanvas()`  [EXTRACTED]
  Frontend/src/components/Hero.tsx → Frontend/src/components/3d/PhewaReliefCanvas.tsx
- `PortfolioShell()` --calls--> `CinematicIntro()`  [EXTRACTED]
  Frontend/src/components/PortfolioShell.tsx → Frontend/src/components/CinematicIntro.tsx

## Import Cycles
- None detected.

## Communities (15 total, 3 thin omitted)

### Community 0 - "Frontend/package.json"
Cohesion: 0.08
Nodes (34): devDependencies, eslint@^10.2.1, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.5.0, tailwindcss@^4.2.4, @tailwindcss/postcss@^4.2.4, @types/node@^24.12.2 (+26 more)

### Community 1 - "framer-motion"
Cohesion: 0.14
Nodes (8): framer-motion@^12.38.0, highlights, academicPrinciples, educationItems, experienceItems, TimelineItem, skillCategories, framer-motion

### Community 2 - "LaptopScene.tsx"
Cohesion: 0.15
Nodes (17): @react-three/drei@^10.7.9, @react-three/fiber@^9.8.2, GLTFLaptopProps, GLTFModelLaptop(), Laptop(), LaptopProps, ProceduralLaptop(), CAMERA_CONFIG (+9 more)

### Community 3 - "CinematicIntro.tsx"
Cohesion: 0.13
Nodes (19): gsap@^3.15.1, anton, CinematicIntro(), CinematicIntroProps, CLIP_SEGMENTS, ClipSegment, computeOverlayState(), getSegmentAtProgress() (+11 more)

### Community 4 - "layout.tsx"
Cohesion: 0.17
Nodes (8): nextConfig, next@^16.1.6, anton, instrumentSans, metadata, RootLayout(), SmoothScroll(), next

### Community 6 - "dependencies"
Cohesion: 0.10
Nodes (22): dependencies, clsx@^2.1.1, @gsap/react@^2.1.2, lenis@^1.3.32, lucide-react@^1.11.0, react@^19.2.5, react-dom@^19.2.5, react-scroll@^1.9.3 (+14 more)

### Community 7 - "LabPage.tsx"
Cohesion: 0.14
Nodes (17): LabRoutePage(), metadata, CanvasLoader(), PhewaReliefCanvas(), PhewaReliefScene, StaticPhewaSvg(), HeroProps, LabExperience() (+9 more)

### Community 8 - "ScreenContent.tsx"
Cohesion: 0.17
Nodes (12): SCREEN_TIMELINE, ScreenContentProps, GithubIcon(), IconProps, LinkedinIcon(), ProjectData, ProjectFeature, projects (+4 more)

### Community 9 - "PortfolioShell.tsx"
Cohesion: 0.29
Nodes (8): HomePage(), INTRO_SCROLL_DISTANCE, Hero(), PortfolioShell(), FEATURED_PROJECT_PANEL, ProjectPanel(), ProjectPanelItem, ProjectPanelProps

### Community 10 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "package.json"
Cohesion: 0.67
Nodes (3): dependencies, lenis@^1.3.32, lenis

### Community 14 - "PhewaReliefScene.tsx"
Cohesion: 0.27
Nodes (9): three@^0.187.0, buildContourGeometry(), ContourTier, PhewaReliefScene(), PhewaReliefSceneProps, ReliefGroup(), ReliefGroupProps, sampleElevation() (+1 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `LabPage.tsx` to `Frontend/package.json`, `framer-motion`, `LaptopScene.tsx`, `CinematicIntro.tsx`, `dependencies`, `ScreenContent.tsx`, `PortfolioShell.tsx`, `PhewaReliefScene.tsx`?**
  _High betweenness centrality (0.341) - this node is a cross-community bridge._
- **Should `Frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08095238095238096 - nodes in this community are weakly interconnected._
- **Why does `next` connect `layout.tsx` to `Frontend/package.json`, `CinematicIntro.tsx`, `LabPage.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `framer-motion` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `ScreenContent.tsx` to `Frontend/package.json`, `framer-motion`, `dependencies`, `LabPage.tsx`, `PortfolioShell.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `CinematicIntro.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12987012987012986 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10333333333333333 - nodes in this community are weakly interconnected._