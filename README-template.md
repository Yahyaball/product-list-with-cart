# Frontend Mentor - Browser extensions manager UI solution

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-%234B3263.svg?style=for-the-badge&logo=eslint&logoColor=white)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Browser extensions manager UI challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/browser-extension-manager-ui-yNZnOfsMAp). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Toggle extensions between active and inactive states
- Filter active and inactive extensions
- Remove extensions from the list
- Select their color theme
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshots

| Device  | Viewport | Screenshot                                       |
| ------- | -------- | ------------------------------------------------ |
| Mobile  | 375px    | ![Mobile screenshot](./screenshots/mobile.png)   |
| Tablet  | 768px    | ![Tablet screenshot](./screenshots/tablet.png)   |
| Desktop | 1440px   | ![Desktop screenshot](./screenshots/desktop.png) |

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties via Tailwind CSS 4 `@theme`
- Flexbox and CSS Grid
- Mobile-first workflow
- [React 19](https://react.dev/) - JS library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite 8](https://vite.dev/) - Build tool
- [vite-plugin-svgr](https://github.com/popeindustries/vite-plugin-svgr) - SVGs as React components
- [@formkit/auto-animate](https://auto-animate.formkit.com/) - List and toggle animation
- [ESLint](https://eslint.org/) - Linting (`react-hooks`, `react-refresh`, `typescript-eslint`)

### What I learned

#### 1. Derive state, don't duplicate it

The filter list is not state — it's a _calculation_ over two pieces of state that already exist. `useMemo` caches it and names its dependencies:

```tsx
const visible = useMemo(() => {
  if (filter === "all") return extensions;
  return extensions.filter((e) =>
    filter === "active" ? e.isActive : !e.isActive,
  );
}, [extensions, filter]);
```

Both dependencies matter: without `extensions`, toggling a card would leave a stale list behind.

#### 2. Update immutably so React notices

Toggling one item replaces the array _and_ the object:

```tsx
setExtensions((prev) =>
  prev.map((e) => (e.name === name ? { ...e, isActive: !e.isActive } : e)),
);
```

Mutating in place is silent — React compares references, and `.map` + spread always produces new ones.

#### 3. Context should fail loudly

My first version had a stub default (`setTheme: () => {}`), which made a missing `<ThemeProvider>` fail silently. Typing it as `null` and throwing in the hook turns a confusing no-op into an immediate, obvious error:

```ts
export const ThemeContext = createContext<ThemeContextValue | null>(null);

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (ctx === null)
    throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
};
```

#### 4. Read external state at initialization, not in an effect

`react-hooks/set-state-in-effect` flagged `setTheme(...)` inside `useEffect`. The fix was moving the _read_ into a lazy initializer and leaving the effect to do its actual job — syncing state **outward**:

```tsx
const [theme, setTheme] = useState<Theme>(() => {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
});

useEffect(() => {
  localStorage.setItem("theme", theme);
  // apply class to <html> …
}, [theme]);
```

The rule is about **direction**: `state → effect → external system` is fine; `external system → effect → setState` is what gets flagged.

#### 5. `verbatimModuleSyntax` means types need `import type`

With that flag on, an import is copied verbatim into the output. Types don't exist at runtime, so this fails at runtime even though it compiles:

```ts
import { SvgComponent } from "../types"; // ❌ ships a real import of a erased name
import type { SvgComponent } from "../types"; // ✅ erased at compile time
```

#### 6. Class-based dark mode in Tailwind 4

Tailwind's `dark:` variant watches the OS, not your class. One line redefines it:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

#### 7. Browser style batching defeated my "no transition" guard

Arming, swapping, and disarming inside one task meant the browser never observed the armed state. Forcing a flush with a layout read fixed it:

```ts
root.classList.add("no-transition");
void root.offsetWidth; // flush — guard is live
root.classList.add(theme);
void root.offsetWidth; // flush — change seen while guarded
requestAnimationFrame(() => root.classList.remove("no-transition"));
```

#### 8. Accessible names from visible text

Twelve identical "Remove" buttons and twelve unnamed switches were a real WCAG 4.1.2 failure. `useId` links the switch to the heading it sits under, so the name is the _actual_ visible text and can never drift:

```tsx
const headingId = useId();
// <h2 id={headingId}>{name}</h2>
// <Toggle labelledBy={headingId} />
// <button aria-label={`Remove ${name}`}>Remove</button>
```

### Continued development

- **Full ARIA radio group for the filters** — `role="radiogroup"` with roving `tabindex` and arrow-key navigation. I used `role="group"` instead, because adding `role="radio"` _without_ arrow keys would have been a half-built pattern.
- **A visually hidden empty state** — the design has no "no matches" message, so I skipped it. `sr-only` would add the announcement without moving a pixel.
- **Automated testing** — `vitest` for the filter/toggle/remove logic and `vitest-axe` (or `jest-axe`) so accessibility regressions get caught in CI rather than by eye.
- **Focus management** — after removing a card, move focus somewhere sensible instead of dropping it on `<body>`.
- **Persist the full list**, not just the theme, so removals survive a reload.

### Useful resources

- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) - The clearest explanation of why `setState` inside an effect is usually the wrong shape, and what to do instead.
- [React: Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context) - Where the "throw if no provider" pattern comes from.
- [React: `useId`](https://react.dev/reference/react/useId) - Stable, collision-free ids for labelling.
- [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) - The media query and why near-zero durations beat `0`.
- [WAI-ARIA APG: Switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) - What `role="switch"` and `aria-checked` actually promise a screen-reader user.
- [WAI-ARIA APG: Radio group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) - Why I stopped at `role="group"` rather than fake a radio group.
- [Tailwind CSS: Dark mode](https://tailwindcss.com/docs/dark-mode) - The `@custom-variant` setup for Tailwind 4.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility/introduction) - Structured starting point if you want to go deeper than this project.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (MiMo-V2.6-Flash Free) as a paired mentor.

**How I used it:**

- **Explaining concepts** — asking _why_ rather than _how_. Context, derived state, `useMemo` dependencies, `verbatimModuleSyntax`, browser style batching.
- **Review and auditing** — it caught a real logic bug I would have shipped: `Remove` was filtering by array _index_ from the filtered list, so under the "Active" tab it deleted the wrong extension. It also produced the accessibility audit that found twelve unnamed switches.
- **Diagnosing tool output** — turning raw `tsc` and `eslint` messages into "here is what this rule is actually telling you".
- **Planning** — structure proposals (flat `components/`, `hooks/`, `types/`) and a prioritised fix order.

**What worked:**

- **One step, then verify.** The loop that produced working code was: take a single instruction → run `npx tsc -b && npx eslint .` → report the output back. Every checkpoint made the next instruction specific to _my_ code.
- **Reading the rule source.** When the Fast Refresh lint error wouldn't go away, reading `eslint-plugin-react-refresh`'s actual logic showed that `createContext` exports can't share a file with components — that's not something a guess would have got right.
- **Verification over trust.** Nothing was accepted on assertion. The `light:light-gradient` class silently producing zero CSS was only found by grepping the production build output.

**What didn't:**

- Asking "just write it" early on. The versions where I got steps and wrote the code myself are the ones I can still explain weeks later.
- Letting a fix land without a checkpoint — the `no-transition` guard looked correct and animated anyway, because the browser batches style writes. Symptom-based debugging beat reasoning about it.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. `tsc`, `eslint`, a production build, and the browser's accessibility pane are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
