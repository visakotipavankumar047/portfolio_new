# VICE — Creative Developer Portfolio

A personal portfolio by **Visakoti Pavan Kumar**, built around sunset skies, wet boulevards, breezing palms, illuminated architecture, and projects with their own visual worlds.

![Illustrated skyline used throughout the Vice portfolio](public/images/vice-city/experience-skyline.png)

**React · Vite · Tailwind CSS · GSAP · Three.js · Lenis · Motion · Cloudflare Workers**

## Explore the city

| Route | Experience |
| --- | --- |
| `/` | Layered hero, About, Expertise, Experience, selected Projects, animated footer |
| `/about` | Character page, personal background, creative approach, social links |
| `/skills` | Original Leonida-inspired skill atlas, district markers, waypoints, moving water, local technology logos |
| `/experience` | Horizontal career journey with a 2D car, rotating wheels, breezing palms, and individual raindrops |
| `/projects` | Filterable project archive with hover and keyboard-focus background previews |
| `/projects/mosaic-spaces` | Mosaic Spaces case study and interior-design imagery |
| `/projects/ronin` | RŌNIN case study, crimson atmosphere, wind, falling maple leaves |
| `/projects/clipsquad` | ClipSquad case study, gaming particles, voice bars, platform modules |

Shared navigation, a preloader, local artwork, typography, and an animated footer connect the pages.

## Inspiration and art direction

The Experience page tells **a career as a drive through the city**. A pinned horizontal stage keeps a 2D car on the road above the career cards. Scrolling down slides the cards from left to right, drives the car forward, and rotates its wheels; scrolling up reverses the sequence. Four gently breezing palms frame the view, with individual raindrops falling through the background. Each role retains expandable responsibilities, project details, and expertise.

- **Vice City / GTA VI atmosphere:** cream display lettering, blush and cyan accents, tropical silhouettes, low evening light, and a coastal metropolis. This is a personal interpretation, with no Rockstar Games affiliation.
- **Cinematic creative portfolios:** spatial storytelling, deliberate pacing, and controlled depth, inspired by work associated with [Active Theory](https://activetheory.net/), [Lusion](https://lusion.co/), and [14islands](https://14islands.com/).
- **2D coastal illustration:** a flat sunset sky, transparent car artwork, palm silhouettes, and a horizontal road frame the vertical career cards. The Experience page creates no WebGL context.
- **Night-driving photography:** wet surfaces, warm windows, cool road edges, fog, and a pink car provide a consistent lighting story.
- **Editorial career storytelling:** dated chapters, anchored navigation, clear contributions, and practice areas keep the scene useful and the content readable.

Career copy comes from the constants. Employer technology choices, performance results, and impact metrics are not invented for presentation. The career sections list the supplied engineering and design practice areas.

## Technology stack

These version ranges are declared in `package.json`; the lockfile records exact installed versions. Use `npm ci` for reproducible installs.

| Technology | Declared version | Purpose |
| --- | --- | --- |
| React / React DOM | `^19.3.1` | Components, page state, controls, lifecycle cleanup |
| Vite | `^8.4.0` | Development server, asset processing, production builds, lazy route chunks |
| React Router DOM | `^7.18.7` | Page routing and direct case-study URLs |
| Tailwind CSS / Vite plugin | `^4.3.5` | Responsive layouts, typography, color tokens, spacing, control states |
| GSAP | `^3.15.1` | Timelines, continuous animation, shared ticker, scene transitions |
| GSAP ScrollTrigger | Included with GSAP | Reveals and active career chapter detection |
| `@gsap/react` | `^2.1.2` | Available React integration; the road scene manages its lifecycle directly |
| Three.js | `^0.187.0` | Installed for 3D experiments; the current Experience page uses 2D artwork instead |
| Lenis | `^1.3.30` | Smooth scrolling synchronized with GSAP and ScrollTrigger |
| Motion | `^14.14.0` | UI transitions, hover feedback, reactive reduced-motion preference |
| Lucide React | `^1.87.0` | Consistent interface and expertise icons |
| Wrangler | `^4.171.0` | Cloudflare Workers static asset deployment |
| ESLint | `^10.15.0` | JavaScript and React Hooks checks |
| Node.js test runner | Built into Node | Data, weather, loader, map, and asset checks |

React Three Fiber, Drei, React Three Postprocessing, `postprocessing`, and Zustand are also installed in this repository. The current Experience page uses React, Tailwind, CSS animation, GSAP, and Lenis. It loads no car model, Draco decoder, WebGL renderer, or post-processing pipeline.

## Run locally

Use a current Node.js release supported by the installed Vite version. Node 22.12+ or Node 24 LTS is a suitable starting point. No environment variables are required for the static portfolio or Experience page.

```sh
npm ci
npm run dev
```

Open the address printed by Vite and visit `/experience`. The default address is `http://localhost:5173/experience`.

```sh
npm run build
npm run preview
```

`build` creates `dist/`. `preview` serves the production output, including local model and decoder assets.

## Experience page architecture

```text
src/
├── pages/Experience.jsx
├── components/Experience/
│   ├── RoadScene.jsx
│   ├── CareerJourney.jsx
│   ├── CareerCar.jsx
│   ├── CareerNavigation.jsx
│   ├── CareerChapter.jsx
│   ├── experienceModel.js
│   ├── experienceModel.test.js
│   └── Experience.css
└── constants/
    ├── experience.js
    └── experiencedetails.js

public/
├── models/experience/
│   ├── ferrari.glb
│   └── CREDITS.md
└── draco/
    ├── draco_decoder.wasm
    ├── draco_wasm_wrapper.js
    └── LICENSE
```

### Content and chronology

`experience.js` contains short homepage records. `experiencedetails.js` imports them and merges each record with its detailed project description, responsibilities, key areas, dates, theme, and quote.

`experienceModel.js` provides the chronological journey, chapter progress, horizontal track positions, active slide selection, wheel rotation, car travel, and staggered raindrop definitions. The homepage remains most-recent-first. The detailed page runs from Openweaver in March 2025 through the ARCHITEK engineer role ending in October 2026.

To edit a role, update its `exp-00x` records in the constants. To add a role, add both its summary and detailed record with the same ID, then update the archive summary and tests. Career descriptions are not duplicated inside components.

### The horizontal career stage

`CareerJourney.jsx` uses GSAP ScrollTrigger to pin a viewport-height stage. Its top lane holds a new, code-authored side-profile sports car (`CareerCar.jsx`). The career cards sit below it, with checkpoint navigation along the bottom.

The track is laid out in reverse visual order. Its initial negative translation places the earliest role in the viewport; scrolling increases the translation toward zero, so the cards move **left to right** while the roles remain chronological. Each role occupies one full slide. The pure `journeyFrame()` function maps progress to track translation, active role, car travel, wheel angle, and lane-marker offset.

The car is a self-contained SVG with two independent wheel groups. Both wheels rotate up to four turns over the journey, in sync with the car's movement. The car stays on the upper road; it does not pass in front of the career text. Buildings and the 3D camera are absent.

`RoadScene.jsx` provides the fixed decorative background: a navy sunset, sun disk, four palms, and 56 individually positioned raindrops. Drops are short rounded elements with staggered delays and different fall durations. Rain no longer uses a repeating stripe texture. Palms sway gently by two degrees.

Each role card presents dates, company, title, location, overview, and expandable project details, responsibilities, expertise, and a quote. Expanded content scrolls within the card, so every detail remains reachable without increasing the pinned stage height. Inactive slides are inert and hidden from assistive technology. Checkpoint navigation automatically keeps the active link visible on small screens.

### Controls and behavior

| Control or event | Result |
| --- | --- |
| Scroll forward / backward | Moves cards horizontally and drives the car with matching wheel rotation |
| Pause atmosphere / Resume atmosphere | Stops or resumes the palms and individual rain drops |
| Rain on / off | Toggles the decorative drops |
| Scroll to explore | Enters the first career slide |
| Career checkpoint | Scrolls to the corresponding point of the pinned journey and focuses its heading |
| Explore this role | Opens the complete details inside the scrollable card |
| Hidden tab or page outside the viewport | Pauses repeating palm and rain animations |
| Reduced motion enabled | Removes pinning and animation; native horizontal scrolling and checkpoint links remain available |

The stage is responsive on desktop and mobile. On smaller screens each card uses a single text column. Reduced-motion visitors see a normal horizontal snap gallery, with a static car and no animated rainfall.

Rain is art-directed rather than live weather. The page requests no location, audio, microphone, or screen-capture access.

### Performance and cleanup

- The Experience route remains lazy-loaded; it no longer imports Three.js or a GLB loader.
- The scene reuses local palm PNG artwork and a small code-authored SVG car, with CSS transforms for wheel rotation and travel.
- GSAP supplies smooth scroll updates and card motion; Lenis shares its ticker.
- No WebGL context, decoder workers, GPU geometry, or per-frame rain simulation is created for this page.
- Intersection and visibility observers pause continuous CSS animation offscreen.
- Observers, event listeners, ScrollTriggers, Lenis, and GSAP tweens are cleaned up on route unmount.
- Lenis respects the shared navigation and preloader body scroll lock.

The original GLB and decoder files are retained with their attribution for reference but are not requested by the current page. Asset credits below apply to those retained files, not the current 2D car illustration.

## Styling and accessibility

Shared colors and font roles are defined in `src/index.css`; the existing hero styles supply the display font configuration. The Experience page reuses the cream, blush, cyan, navy, and dark tokens.

Tailwind handles the pinned stage grid, horizontal slides, scrollable role details, checkpoint navigation, reading widths, spacing, and focus states. Role cards sit below the road on desktop and mobile. `Experience.css` contains scene-specific surfaces and fallback animation.

The page uses semantic articles, headings, lists, landmarks, and links. Controls expose readable names and pressed states. The active checkpoint uses `aria-current="step"`. Decorative artwork and canvas are hidden from assistive technology. Checkpoint navigation moves keyboard focus to the corresponding heading. An accessible button-controlled accordion exposes complete role information to keyboard and touch users. Motion animates its height and opacity over 380 milliseconds, with immediate changes for reduced-motion visitors; collapsed content is inert and hidden from assistive technology. Inactive slides are inert. Checkpoint links keep offscreen slides reachable. Reduced motion switches to a native horizontal gallery while keeping all career content available.

## Other content sources

| File or directory | Content |
| --- | --- |
| `src/constants/projects.js` | Homepage project summaries and live URLs |
| `src/constants/projectsdetails.js` | Detailed case studies merged with those summaries |
| `src/components/Projects/projectCatalog.js` | Archive artwork and categories |
| `src/components/Projects/GamingAtmosphere.jsx` | ClipSquad particles and animated voice bars |
| `src/components/Skills/skillsModel.js` | Map districts, routes, camera bounds, and logo mapping |
| `public/images/projects/` | Project screenshots and original Ronin leaf artwork |
| `public/images/skills/` | Local technology logos and labeled discipline symbols |

Project atmospheres retain the shared palette and typography. Hover or focus previews a background; selecting a project opens its case study. The skill atlas is an original Leonida-inspired illustration, not an official game map.

## Validation

```sh
npm run build
npm run lint
node --test src/components/Home/weather.test.js src/components/Preloader/preloadImages.test.js src/components/Skills/skillsModel.test.js src/components/Projects/projectCatalog.test.js src/components/Experience/experienceModel.test.js
```

Experience checks cover detailed record completeness, chronological chapter progress, horizontal slide centering at multiple viewport sizes, chronological role selection, bounded car movement, reversible wheel rotation, individual drop parameters, and valid local palm artwork. Existing checks cover weather, image loading, map bounds, logos, and project filtering.

For visual validation, inspect desktop and mobile layouts, use every checkpoint, toggle rain and pause, navigate away and back, and enable reduced motion. Data checks do not establish visual quality, accessibility conformance, or sustained frame rate on physical devices.

## Model and asset credits

**Ferrari 458 Italia** by **vicent091036**, from [Sketchfab](https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The model is distributed through the [official Three.js car example](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_materials_car.html). See the [upstream media license record](https://github.com/mrdoob/three.js/issues/23089) and [local credits](public/models/experience/CREDITS.md).

The GLB is unchanged on disk. Runtime changes include pink body paint, scaling, wheel motion, and scene placement. The original model attribution remains in `public/models/experience/CREDITS.md`; this model is no longer rendered by the Experience page. The model license is separate from the Three.js library license. Manufacturer names and marks belong to their respective owners; the portfolio has no manufacturer affiliation.

**Draco** is copyright Google and contributors, distributed under Apache License 2.0. Local decoder files retain their [license](public/draco/LICENSE).

The current flat road, sunset sky, and rain are CSS. The current 2D car is code-authored SVG in `CareerCar.jsx`; palms reuse existing portfolio artwork. The Design & Experience skills include Sketch with its official Mac app icon; see [skill icon credits](public/images/skills/CREDITS.md). Project screenshots depict their respective projects; retain their original attribution and usage rights when reusing this repository.

## Cloudflare Workers deployment

This is a static **React + Vite** application. Wrangler uploads `dist/`; Cloudflare's single-page-application fallback serves `index.html` for direct visits to `/experience` and `/projects/clipsquad`.

Use these settings in the existing `portfolio` Worker under **Settings → Build**:

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Non-production branch deploy command, if enabled | `npx wrangler versions upload` |

Replace old `opennextjs-cloudflare` build or deploy commands, including chained commands. Cloudflare stores CI commands outside this repository; editing `wrangler.jsonc` does not replace them. This application requires no Next.js, OpenNext configuration, server Worker entry point, or database bindings.

```sh
npx wrangler login
npm run deploy
```

To validate without publishing:

```sh
npm run build
npx wrangler deploy --dry-run
```

Keep credentials in Cloudflare secret settings rather than committed configuration. Model and decoder assets ship inside `dist/`; runtime requires no external model CDN or Sketchfab login.
