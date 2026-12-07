# Frontend Mentor - Product list with cart solution

![Svelte](https://img.shields.io/badge/Svelte-%23FF3E00.svg?style=for-the-badge&logo=svelte&logoColor=white)
![SvelteKit](https://img.shields.io/badge/SvelteKit-%23FF3E00.svg?style=for-the-badge&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-%234B3263.svg?style=for-the-badge&logo=eslint&logoColor=white)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Product list with cart challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/product-list-with-cart-0I2Gl54n6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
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

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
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
- [Svelte 5](https://svelte.dev/) - runes (`$state`, `$derived`, `$effect`, `$bindable`)
- [SvelteKit 3](https://kit.svelte.dev/) - app framework
- [TypeScript](https://www.typescriptlang.org/) - type safety
- [Vite 8](https://vite.dev/) - build tool
- [Tailwind CSS 4](https://tailwindcss.com/) - styling
- [@poppanator/sveltekit-svg](https://github.com/poppa/sveltekit-svg) - SVGs as components or URLs
- [@formkit/auto-animate](https://auto-animate.formkit.com/) - cart list animation
- [ESLint](https://eslint.org/) - linting (`typescript-eslint`, `eslint-plugin-svelte`)

### What I learned

#### 1. Native `<dialog>` + Svelte transitions don't mix cleanly

`showModal()` puts the dialog in the top layer; `::backdrop` dies the instant `close()` runs. The working sequence was: animate out first, close on `onoutroend`:

```svelte
<dialog
  out:fly={{ y: 20, duration: 250 }}
  onoutroend={() => dialog?.close()}
>
```

Calling `close()` too early (e.g. inside `$effect` when `open` flips) skips the outro entirely.

#### 2. Svelte freezes DOM updates during outro — by design

Once `{#if open}` goes false, class bindings on the outgoing element **stop updating**. My backdrop fade failed for exactly this reason: `class={open ? "backdrop:bg-black/50" : "backdrop:bg-transparent"}` never flipped mid-outro, so the backdrop vanished with `close()` instead of fading.

The fix was sequencing _before_ the outro starts:

```js
async function handleClick() {
  backdropOn = false; // class flips while still fully mounted
  await tick(); // flush the DOM change
  open = false; // now the outro begins, frozen at transparent
}
```

Same class of bug bit focus management: state changes in `onoutrostart` never reach the DOM.

#### 3. `$effect` runs on mount — guard "restore focus" logic

An effect like “when cart empties, focus the heading” ran on **first paint** (count was already 0) and stole focus to the cart heading on every reload. Snapshot the previous value and only act on a real transition:

```js
let prevCount = calculateCart();

$effect(() => {
  const count = calculateCart();
  if (
    prevCount > 0 &&
    count === 0 &&
    document.activeElement === document.body
  ) {
    cartHeading?.focus();
  }
  prevCount = count;
});
```

#### 4. Focus-restore needs to know _where focus was_

After “Start New Order”, every product that ever had items tried to focus its Add-to-Cart button — last one in the DOM won. Tracking `hadFocusInside` via `focusin`/`focusout` (only clearing when `relatedTarget` truly left the stepper) means we restore focus only for the control the user was actually on.

#### 5. `role="spinbutton"` hides child buttons from TalkBack

TalkBack treats a spinbutton as **one composite widget** — the +/− buttons inside were unreachable by swipe. Removing the role (and the wrapper’s `tabindex`) and putting `keydown` on the `<button>`s themselves made each control independently focusable, while `<output aria-live="polite">` still announces quantity changes.

#### 6. Don’t invent `aria-valuemax`

The cart has no quantity limit, so `aria-valuemax` would have been a lie to screen readers. ARIA allows omitting it; a fake bound is worse than none.

#### 7. `import.meta.glob` paths are relative to the file

From `src/lib/data/products.svelte.ts`, a `/`-rooted pattern only matches the project root. Relative (`../assets/images/...`) is what actually picks up the images.

#### 8. Exporting `$derived` from `.svelte.ts` is not allowed

Derived values can’t cross the module boundary as `$derived` exports. Export a plain function instead (`cartItems()`, `grandTotal()`) and call it in templates — reactivity still tracks the `$state` reads inside.

### Continued development

- **Persist the cart** (`localStorage`) so a refresh doesn’t wipe an order in progress
- **Arrow-key navigation between cart remove buttons** — planned, then dropped when the list moved into `CartItem.svelte`; worth revisiting with delegation on a focusable container
- **Automated a11y tests** — `vitest-axe` in CI so heading/ARIA regressions get caught without a manual TalkBack pass
- **Focus-visible styling that matches the design system** — currently left to UA defaults on purpose
- **Adapter swap** — `adapter-auto` for local; pin `adapter-vercel` / `adapter-netlify` / `adapter-static` for the deploy target

### Useful resources

- [Svelte: Transition docs](https://svelte.dev/docs/svelte/transition) - Local vs global, transition events (`onoutroend`).
- [Svelte issue #16349: state changes in `onoutrostart` are not working](https://github.com/sveltejs/svelte/issues/16349) - Confirms the outro freeze is intentional.
- [MDN: HTML `<dialog>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog) - `showModal`, `cancel`, top layer, `::backdrop`.
- [WAI-ARIA APG: Spinbutton pattern](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/) - What the role promises, and why nested buttons don’t fit it.
- [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) - Why `0.01ms` beats `0` for transitions.
- [Tailwind CSS 4: `@theme`](https://tailwindcss.com/docs/theme) - Custom colors/presets without a config file.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility/introduction) - Structured starting point beyond this project.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (MiMo-V2.6-Flash Free) as a paired mentor.

**How I used it:**

- **Concept coaching** — why the backdrop wouldn’t animate (outro freeze), why `keydown` on a bare `<div>` fails lint, when Flexbox vs Grid applies.
- **Debugging loops** — “onoutroend works but backdrop doesn’t” → traced to frozen class bindings → `tick()` sequencing; TalkBack skipping +/− → composite `spinbutton` role.
- **Audits** — full pass for bugs, accessibility, and file structure before deploy (focus steal after checkout, heading hierarchy, `autoAnimate` controller leak after cart empty).
- **Verification** — every change checkpointed with `npm run check`, `npm run lint`, `npm run build`.

**What worked:**

- **One instruction → one checkpoint.** Each fix landed with a clean `check`/`lint` before the next.
- **Hypothesis, then reproduce.** “Is the class actually changing during outro?” (it wasn’t) beat guessing at CSS.
- **Learner does the typing.** Hints first (“what happens if…?”), code written by me — the sequences I wrote are the ones I can explain now.

**What didn’t:**

- Asking for a full solution up front — the modal saga took several rounds, but each round taught a durable Svelte rule.
- Skipping reproduction — the focus-on-reload bug only made sense once I saw the effect run on mount with `count === 0`.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. `svelte-check`, `eslint`, a production build, and a real screen reader are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
