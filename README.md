# Phantom

A static, UI-focused informational website built with Next.js. This README is written for **designers and frontend developers**. You don't need deep Next.js knowledge to work here.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Getting Started](#3-getting-started)
4. [Project Structure](#4-project-structure)
5. [How to Create a New Page](#5-how-to-create-a-new-page)
6. [How to Create a New Section](#6-how-to-create-a-new-section)
7. [Reusable UI Components](#7-reusable-ui-components)
8. [Header, Footer and Global Layout](#8-header-footer-and-global-layout)
9. [Images and Icons](#9-images-and-icons)
10. [Tailwind CSS Guidelines](#10-tailwind-css-guidelines)
11. [Responsive Design](#11-responsive-design)
12. [Component Naming](#12-component-naming)
13. [Code Organization Rules](#13-code-organization-rules)
14. [Next.js Guidelines](#14-nextjs-guidelines)
15. [Accessibility](#15-accessibility)
16. [SEO](#16-seo)
17. [Git Workflow](#17-git-workflow)
18. [Commit Naming](#18-commit-naming)
19. [Before Opening a Pull Request](#19-before-opening-a-pull-request)
20. [Important Rules / Do Not Do](#20-important-rules--do-not-do)
21. [Working With AI Coding Agents](#21-working-with-ai-coding-agents)
22. [Deployment](#22-deployment)

---

## 1. Project Overview

Phantom is an **informational website**. Its job is to present content well: pages, sections, typography, imagery, and responsive layouts.

- There is **no backend**, database, login, or complex application logic at this stage.
- Most work here means building and refining **pages, sections, layouts, and UI elements**.
- The site is exported as **plain static files** (HTML, CSS, JS, images) and hosted on AWS S3 behind CloudFront.

The goal is a codebase that stays **simple, predictable, and designer-friendly**. When unsure, choose the simpler option.

---

## 2. Tech Stack

| Technology | Version | Why we use it |
| --- | --- | --- |
| **Next.js** (App Router) | 16 | File-based routing (a folder = a page), layouts, metadata/SEO, and static export. |
| **React** | 19 | Builds the UI out of small, reusable components. |
| **JavaScript** | — | Keeps the barrier to entry low. The project deliberately does **not** use TypeScript. |
| **Tailwind CSS** | 4 | Utility classes for styling right in the markup, which keeps spacing, colors, and breakpoints consistent. |
| **ESLint** | 9 | Catches common mistakes and enforces Next.js best practices (`eslint-config-next`, Core Web Vitals rules). |
| **React Compiler** | 1.0 | Enabled in `next.config.mjs`. It optimizes components automatically, so you don't need `useMemo`/`useCallback` for performance. |
| **Static export** | — | `output: "export"` in `next.config.mjs` makes `npm run build` produce a folder of static files that can be hosted anywhere. |

Current configuration ([next.config.mjs](next.config.mjs)):

```js
const nextConfig = {
  reactCompiler: true,
  output: "export",
  images: {
    unoptimized: true,
  },
};
```

> `images.unoptimized: true` is required for static export. It means **Next.js will not resize or compress images for you**. You have to optimize images before adding them (see [Images and Icons](#9-images-and-icons)).

---

## 3. Getting Started

**Requirements:** Node.js (a current LTS version) and npm.

```bash
npm install     # Install dependencies (first time, or after package.json changes)
npm run dev     # Start the local dev server at http://localhost:3000
npm run lint    # Check code for problems
npm run build   # Create the production static site in the out/ folder
npm run start   # See the note below. Not used in this project.
```

| Command | When to use it |
| --- | --- |
| `npm install` | Once after cloning, and whenever dependencies change. |
| `npm run dev` | **Everyday development.** Changes appear in the browser as you save. |
| `npm run lint` | Before committing or opening a PR. |
| `npm run build` | **Production check.** Run it before opening a PR to make sure the static site builds without errors. |
| `npm run start` | ⚠️ **Does not work with this project.** `next start` runs a Node.js server, and Next.js refuses to run it with `output: "export"`. Use the preview command below instead. |

### Previewing the production build

After `npm run build`, serve the `out/` folder with any static file server:

```bash
npx serve@latest out
```

This is the closest local match to how the site behaves on S3/CloudFront.

> **Note:** Fonts (Geist) load through `next/font/google`, which downloads them at build time. `npm run build` needs an internet connection.

---

## 4. Project Structure

```
phantom/
├── src/
│   ├── app/                  # Pages, routes, and the root layout
│   │   ├── layout.js         # Root layout: wraps every page (<html>, <body>, fonts)
│   │   ├── page.js           # Home page  →  /
│   │   ├── globals.css       # Tailwind import + global theme tokens
│   │   └── favicon.ico       # Browser tab icon
│   │
│   ├── components/
│   │   ├── ui/               # Small, generic building blocks (Button, Heading…)
│   │   ├── layout/           # Site-wide pieces (Header, Navbar, Footer)
│   │   └── sections/         # Large page sections (HeroSection, FeaturesSection…)
│   │
│   ├── data/                 # Static content: nav links, feature lists, team members…
│   ├── lib/                  # Small helper functions (no UI)
│   └── types/                # Optional JSDoc type definitions (no TypeScript)
│
├── public/                   # Static files served as-is
│   ├── images/               # Photos, illustrations, backgrounds, logos
│   └── icons/                # SVG icons
│
├── next.config.mjs           # Next.js config (static export, React Compiler)
├── eslint.config.mjs         # ESLint config
├── postcss.config.mjs        # Loads Tailwind CSS
├── jsconfig.json             # Sets up the "@/..." import shortcut
├── AGENTS.md / CLAUDE.md     # Instructions for AI coding agents
└── package.json              # Scripts and dependencies
```

> **Note:** Git does not track empty folders. If one of the folders above is missing after you clone, create it when you add its first file.

### What each directory is for

| Directory | Purpose | Examples |
| --- | --- | --- |
| `src/app` | **Routes.** Every folder containing a `page.js` becomes a URL. Also holds the root `layout.js` and `globals.css`. | `app/page.js` → `/`, `app/about/page.js` → `/about` |
| `src/components/ui` | Small, generic, **reusable** UI primitives with no page-specific content. | `Button.js`, `Container.js`, `Section.js`, `Heading.js` |
| `src/components/layout` | Components that appear on **every page** or shape the overall page frame. | `Header.js`, `Navbar.js`, `Footer.js` |
| `src/components/sections` | Large, self-contained **blocks of a page**. Pages are built by stacking these. | `HeroSection.js`, `FeaturesSection.js`, `ContactSection.js` |
| `src/data` | **Content kept separate from markup**: lists and text that sections loop over. Update copy here without touching layout code. | `navigation.js`, `features.js`, `testimonials.js` |
| `src/lib` | Plain JavaScript **helpers** with no JSX. | `cn.js` (join class names), `formatDate.js` |
| `src/types` | Optional **JSDoc `@typedef`** comments that describe data shapes for editor autocomplete. This is still JavaScript. **Do not add `.ts` files.** | `content.js` |
| `public/images` | Raster images and logos, served from `/images/...`. | `/images/hero/team.webp`, `/images/logos/logo.svg` |
| `public/icons` | SVG icons, served from `/icons/...`. | `/icons/arrow-right.svg` |

### The `@/` import shortcut

[jsconfig.json](jsconfig.json) maps `@/` to `src/`, so you never need long relative paths:

```js
// ✅ Do this
import Button from "@/components/ui/Button";

// ❌ Not this
import Button from "../../../components/ui/Button";
```

---

## 5. How to Create a New Page

In the App Router, **a folder with a `page.js` file becomes a URL.**

| File | URL |
| --- | --- |
| `src/app/page.js` | `/` |
| `src/app/about/page.js` | `/about` |
| `src/app/services/web-design/page.js` | `/services/web-design` |

Folder names become URLs, so use **lowercase kebab-case** (`web-design`, not `WebDesign`).

### Example: `src/app/about/page.js`

A page should read like a **table of contents**: a short list of sections, not hundreds of lines of markup.

```jsx
import AboutHeroSection from "@/components/sections/AboutHeroSection";
import TeamSection from "@/components/sections/TeamSection";
import ContactCtaSection from "@/components/sections/ContactCtaSection";

export const metadata = {
  title: "About Us",
  description: "Learn about our team, our story, and what we stand for.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <TeamSection />
      <ContactCtaSection />
    </>
  );
}
```

Why this approach:

- The page stays easy to scan, reorder, and review.
- Sections can be reused on other pages (a contact CTA, for example).
- Each section can be designed and tested on its own.

To link to the new page, use the Next.js `Link` component (see [Accessibility](#15-accessibility)):

```jsx
import Link from "next/link";

<Link href="/about">About us</Link>
```

---

## 6. How to Create a New Section

Create a component in `src/components/sections/` when a part of a page is:

- A **visually distinct block** in the design (hero, features grid, testimonials, pricing, CTA banner…), or
- **Longer than a few dozen lines** of markup, or
- Likely to appear on **more than one page**.

### Example: `src/components/sections/FeaturesSection.js`

Content comes from `src/data`, and layout comes from `ui` components:

```js
// src/data/features.js
export const features = [
  {
    title: "Fast by default",
    description: "Static pages served from a global CDN.",
    icon: "/icons/bolt.svg",
  },
  {
    title: "Accessible",
    description: "Built with semantic HTML and keyboard support.",
    icon: "/icons/accessibility.svg",
  },
];
```

```jsx
// src/components/sections/FeaturesSection.js
import Image from "next/image";
import { features } from "@/data/features";

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Why choose us
        </h2>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title}>
              <Image src={feature.icon} alt="" width={32} height={32} />
              <h3 className="mt-4 text-lg font-medium">{feature.title}</h3>
              <p className="mt-2 text-zinc-600">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

> The icon uses `alt=""` because it is decorative. The heading next to it already carries the meaning.

Once `Container`, `Section`, and `Heading` exist in `src/components/ui/`, use them in place of repeating the same wrapper classes in every section.

---

## 7. Reusable UI Components

`src/components/ui/` holds **small, generic building blocks** that know nothing about specific page content, for example:

| Component | Responsibility |
| --- | --- |
| `Button` | Consistent button/link-button styles and variants |
| `Container` | Max width + horizontal padding |
| `Section` | Consistent vertical spacing between page sections |
| `Heading` | Consistent heading sizes and styles |

### Example: `src/components/ui/Container.js`

```jsx
export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
```

### Should this be reusable or page-specific?

| Make it a reusable `ui` component when… | Keep it page-specific when… |
| --- | --- |
| The same pattern appears **2–3 or more times** | It appears **once** |
| It is **generic** (a button, card, badge) | It contains **specific content** for one page |
| Consistency matters (every button should look the same) | Making it generic would need lots of props and conditions |

Rule of thumb: **don't abstract too early.** Build it once in place. When you need it a second or third time, extract it.

---

## 8. Header, Footer and Global Layout

Site-wide elements belong in `src/components/layout/`:

- `Header.js`: top bar with the logo and navigation
- `Navbar.js`: the navigation links (and mobile menu, if there is one)
- `Footer.js`: footer links, copyright, social icons

These are added **once** in the root layout, [src/app/layout.js](src/app/layout.js), which wraps every page. **Do not import the Header or Footer into individual pages.**

```jsx
// src/app/layout.js (simplified)
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

`{children}` is where the current page renders.

> The real `layout.js` also loads the Geist fonts through `next/font/google` and exposes them as CSS variables. Keep that setup when you edit the file.

Navigation links are good candidates for `src/data/navigation.js`, so the Header and Footer can share one list.

---

## 9. Images and Icons

**All static assets go in `public/`.** Don't put images anywhere else in the repository.

| Asset type | Location | Example path in code |
| --- | --- | --- |
| Photos, illustrations, backgrounds | `public/images/` (group in subfolders by page or section) | `/images/about/team.webp` |
| Logos | `public/images/logos/` | `/images/logos/logo.svg` |
| SVG icons | `public/icons/` | `/icons/arrow-right.svg` |
| Favicon | `src/app/favicon.ico` (already in place) | — |

### Referencing files from `public/`

Everything in `public/` is served from the **site root**. Leave out `public` from the path:

```
public/images/hero/team.webp   →   "/images/hero/team.webp"
```

### Using `next/image`

```jsx
import Image from "next/image";

// Standard image: always set width and height to prevent layout shift
<Image
  src="/images/hero/team.webp"
  alt="Our team collaborating in the studio"
  width={1200}
  height={800}
  className="h-auto w-full rounded-2xl"
/>

// Above-the-fold hero image: add `priority` so it loads first
<Image
  src="/images/hero/banner.webp"
  alt="Product dashboard on a laptop"
  width={1600}
  height={900}
  priority
/>

// Image that fills its parent: parent needs `relative` and a size
<div className="relative aspect-video">
  <Image
    src="/images/about/office.webp"
    alt="Our office"
    fill
    className="object-cover"
  />
</div>

// Decorative icon: empty alt
<Image src="/icons/arrow-right.svg" alt="" width={16} height={16} />
```

### ⚠️ Optimize images before adding them

Because of `images.unoptimized: true` (needed for static export), **images ship exactly as you add them**. A 5 MB photo stays 5 MB.

- Export at roughly the **largest size it's displayed at** (about 2× for high-density screens), not at full camera resolution.
- Prefer **WebP** (or AVIF) for photos, and **SVG** for logos and icons.
- Compress before committing (with Squoosh, ImageOptim, or TinyPNG, for example).
- Aim to keep most images **under ~300 KB**. Large hero images may be bigger, but keep them as small as you reasonably can.
- Use lowercase kebab-case file names: `team-photo.webp`, not `Team Photo FINAL(2).png`.

---

## 10. Tailwind CSS Guidelines

Tailwind v4 is configured **in CSS**, not in a `tailwind.config.js` file. The theme lives in [src/app/globals.css](src/app/globals.css):

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

Tokens defined in `@theme` become utility classes automatically. For example, `--color-foreground` gives you `text-foreground`, `bg-foreground`, and `border-foreground`.

### Rules

1. **Prefer Tailwind utility classes** over custom CSS.
2. **Avoid unnecessary custom CSS.** Add to `globals.css` only for truly global styles or theme tokens.
3. **Use the existing scale before arbitrary values.**
   ```jsx
   // ✅ Uses the spacing/size scale
   <div className="mt-6 px-4 text-lg">

   // ❌ Arbitrary values when a scale value would do
   <div className="mt-[23px] px-[15px] text-[17px]">
   ```
   Arbitrary values (`[...]`) are fine for genuine one-offs the scale can't express.
4. **Turn repeated design values into tokens.** If a brand color, font, or size shows up in several places, add it to `@theme` in `globals.css` once:
   ```css
   @theme inline {
     /* ...existing tokens... */
     --color-brand: #4f46e5;
   }
   ```
   Then use `bg-brand` and `text-brand` everywhere, not `bg-[#4f46e5]`.
5. **Keep responsive behavior consistent.** Write mobile styles first, then add `sm:`, `md:`, and `lg:` overrides (see below).
6. **Repeated class combinations are a signal to make a component**, not a custom CSS class.

---

## 11. Responsive Design

**Every page and component must work on mobile, tablet, and desktop.**

Tailwind is **mobile-first**: classes without a prefix apply to all sizes, and prefixed classes apply **from that width up**.

| Prefix | Applies from | Typical device |
| --- | --- | --- |
| *(none)* | 0px | Mobile |
| `sm:` | 640px | Large phones / small tablets |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Laptops / desktops |
| `xl:` | 1280px | Large desktops |
| `2xl:` | 1536px | Extra-large screens |

```jsx
// 1 column on mobile, 2 on tablet, 3 on desktop
<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
```

### Testing

- Use your browser's **device toolbar** (Chrome/Edge: `Ctrl+Shift+M` / `Cmd+Shift+M` in DevTools).
- Check at least **375px** (mobile), **768px** (tablet), and **1280px+** (desktop).
- Also drag the window slowly between sizes. Layouts often break *between* breakpoints.
- Check for horizontal scrolling, text overflow, and tap targets that are too small.
- Test on a real phone when you can.

---

## 12. Component Naming

| What | Convention | Example |
| --- | --- | --- |
| React components | PascalCase | `HeroSection`, `PrimaryButton` |
| Component files | PascalCase, matching the component | `HeroSection.js` |
| Variables and functions | camelCase | `navLinks`, `formatPrice()` |
| Data and helper files | camelCase | `navigation.js`, `formatDate.js` |
| Route folders (URLs) | lowercase kebab-case | `app/about-us/page.js` |
| Next.js special files | Exact lowercase names | `page.js`, `layout.js`, `not-found.js` |
| Images and icons | lowercase kebab-case | `hero-banner.webp`, `arrow-right.svg` |

**Names should describe what something is or does.** Avoid vague names:

| ❌ Avoid | ✅ Prefer |
| --- | --- |
| `Component1`, `Section2` | `TestimonialsSection`, `PricingSection` |
| `Box`, `Thing`, `Wrapper2` | `FeatureCard`, `Container` |
| `data`, `list` | `teamMembers`, `navLinks` |

Section components end in `Section` (for example `HeroSection`) so they're easy to tell apart from small UI components.

---

## 13. Code Organization Rules

- **Keep `page.js` files small.** A page should mostly be a list of sections.
- **Move large sections into components** in `src/components/sections/`.
- **Don't duplicate UI.** If you copy-paste the same markup a third time, make a component.
- **Reuse before you create.** Check `src/components/` for something that already does the job.
- **One component, one responsibility.** A `Card` shows a card. It doesn't also fetch data and manage a modal.
- **Don't create unnecessary folders.** Use the existing structure. Add subfolders only when a folder gets genuinely crowded.
- **Don't add dependencies without a clear reason.** Every package adds size, maintenance, and risk. Discuss it in the PR first.

---

## 14. Next.js Guidelines

> This project uses **Next.js 16**, which has breaking changes compared with older versions and older tutorials. When in doubt, check the version-matched docs bundled at `node_modules/next/dist/docs/`.

- **Follow App Router conventions**: routes live in `src/app/` as `folder/page.js`, and shared wrappers use `layout.js`.
- **Server Components are the default.** Every component is a Server Component unless it says otherwise. They render to static HTML at build time and send no JavaScript to the browser for themselves.
- **Only add `"use client"` when you need browser interactivity**, such as `useState`, `useEffect`, event handlers like `onClick`, or browser APIs like `window`:

  ```jsx
  // src/components/layout/MobileMenu.js
  "use client";

  import { useState } from "react";

  export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        Menu
      </button>
    );
  }
  ```

  Keep client components **small**. Make just the interactive piece a client component, not the whole page or section.
- **No API routes, Server Actions, or backend logic** unless explicitly required.
- **Stay compatible with static export.** These features need a server and **won't work** here:
  - Server Actions, cookies, and request-dependent Route Handlers
  - `redirects`, `rewrites`, and `headers` in `next.config.mjs`
  - Proxy (formerly middleware)
  - Incremental Static Regeneration (ISR)
  - Dynamic routes (`[slug]`) without `generateStaticParams()`
  - Built-in image optimization (already disabled)
- If `npm run build` fails with a static-export error, you've probably used one of these. Ask before changing the architecture.

---

## 15. Accessibility

- **Use semantic HTML**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<ul>`/`<li>`, and headings in order (`h1` → `h2` → `h3`). Use **one `<h1>` per page**.
- **Give meaningful images descriptive `alt` text** that says what the image communicates, not "image of…".
- **Give decorative images an empty alt**: `alt=""`. Don't leave `alt` out.
- **Buttons are `<button>`** (they perform an action). Add `type="button"` unless the button submits a form.
- **Links are `<a>` / `<Link>`** (they go somewhere). Use `next/link` for internal pages and a regular `<a>` for external sites.
- **Never use clickable `<div>`s** when a semantic element exists.
  ```jsx
  // ❌
  <div onClick={openMenu}>Menu</div>

  // ✅
  <button type="button" onClick={openMenu}>Menu</button>
  ```
- **Keep keyboard access working.** Tab through the page: every interactive element must be reachable and show a **visible focus style**. Don't remove outlines without replacing them (for example with `focus-visible:ring-2`).
- **Maintain color contrast**: at least **4.5:1** for normal text and **3:1** for large text (WCAG AA). Check with a contrast checker or the DevTools color picker.
- **Icon-only buttons need a label**: `<button aria-label="Close menu">`.

---

## 16. SEO

Page metadata is defined with the App Router **`metadata` export**:

- **Site-wide defaults** go in [src/app/layout.js](src/app/layout.js).
- **Page-specific values** go in each page's `page.js` and override the defaults.

```jsx
// src/app/layout.js: site-wide defaults
export const metadata = {
  title: {
    default: "Phantom",
    template: "%s | Phantom", // page titles become "About Us | Phantom"
  },
  description: "A short, clear description of the website.",
};
```

```jsx
// src/app/about/page.js: page-specific
export const metadata = {
  title: "About Us",
  description: "Meet the team behind Phantom and learn about our story.",
};
```

> The root layout still has the placeholder metadata from the starter template (`"Create Next App"`). Replace it before launch.

Guidelines:

- Every important page needs a **unique, meaningful title** and a **description** (about 150–160 characters).
- `metadata` works only in **Server Components** (`page.js`/`layout.js` without `"use client"`).
- Use a proper heading structure and descriptive link text ("Read our case studies", not "click here"). It helps both SEO and accessibility.

---

## 17. Git Workflow

**Don't work directly on `main`.** Every change goes through a branch and a Pull Request.

```bash
# 1. Start from the latest main
git checkout main
git pull

# 2. Create a feature branch
git checkout -b feature/homepage

# 3. Make your changes, then verify
npm run lint
npm run build

# 4. Commit
git add .
git commit -m "feat: build homepage"

# 5. Push the branch
git push -u origin feature/homepage

# 6. Open a Pull Request on GitHub, targeting main
```

Branch name examples: `feature/about-page`, `fix/mobile-nav-overflow`, `style/footer-spacing`.

> Before `git add .`, run `git status` to make sure you're only committing files you meant to change.

---

## 18. Commit Naming

Use simple [Conventional Commits](https://www.conventionalcommits.org/): `type: short description`.

| Type | Use for | Example |
| --- | --- | --- |
| `feat:` | New page, section, or component | `feat: add testimonials section to homepage` |
| `fix:` | Something that was broken | `fix: prevent navbar overflow on mobile` |
| `style:` | Visual tweaks: spacing, colors, typography | `style: increase hero heading size on desktop` |
| `refactor:` | Restructuring without visual change | `refactor: extract Button into ui components` |
| `chore:` | Tooling, config, dependencies, assets housekeeping | `chore: compress hero images` |
| `docs:` | README and documentation | `docs: add image guidelines to README` |

Keep the description short, lowercase, and in the imperative ("add", not "added").

---

## 19. Before Opening a Pull Request

- [ ] UI matches the design (spacing, typography, colors, states)
- [ ] Checked on **mobile**, **tablet**, and **desktop** widths
- [ ] No errors or warnings in the browser console
- [ ] Images are compressed and correctly sized, in WebP/SVG where appropriate
- [ ] Accessibility basics checked: alt text, semantic elements, keyboard navigation, focus styles, contrast
- [ ] Important pages have a meaningful `title` and `description`
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] No unnecessary files, leftover code, or new dependencies added

---

## 20. Important Rules / Do Not Do

| 🚫 Do not | Why |
| --- | --- |
| Use TypeScript (`.ts` / `.tsx` files) | The project is JavaScript-only by design. |
| Install unnecessary libraries | Every dependency adds size and maintenance. Justify new ones in the PR. |
| Add Redux, Zustand, or other state libraries without a real requirement | An informational site rarely needs global state. React's `useState` is enough. |
| Change `next.config.mjs` without understanding the impact | It controls static export. The wrong change can break the build or the deployment. |
| Commit secrets or `.env` files | `.env*` is git-ignored. Keep it that way. |
| Delete or rename shared components without checking usage | Search the project first (VS Code: `Ctrl+Shift+F` / `Cmd+Shift+F`). |
| Create duplicate components | Reuse or extend what already exists. |
| Put images randomly around the repo | All assets go in `public/images/` or `public/icons/`. |

---

## 21. Working With AI Coding Agents

This repository includes [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md). These are instructions that AI coding agents (such as Claude Code) read automatically. Among other things, they warn agents that this Next.js version differs from older versions and point them to the bundled docs in `node_modules/next/dist/docs/`.

> `AGENTS.md` is written and re-added by `next dev`. If it shows up as changed after running the dev server, that's expected.

When using an AI agent:

- Make sure it **follows AGENTS.md / CLAUDE.md and this README**.
- **Review every generated change before committing.** You are responsible for the code, not the AI.
- AI output must **fit the existing architecture**: the same folders, components, naming, and Tailwind approach. Reject changes that introduce new patterns, TypeScript, new libraries, or server-only features.
- Watch especially for agents that wrap everything in `"use client"`, add dependencies, or use features that break static export.
- Run `npm run lint` and `npm run build` on AI-generated changes like any others.

---

## 22. Deployment

The site is deployed as a **static website**:

```
Next.js source  →  npm run build  →  out/  →  AWS S3  →  CloudFront  →  visitors
```

1. `npm run build` pre-renders every page into static HTML, CSS, JS, and assets.
2. The output is written to the **`out/`** folder. **This folder is the deployment artifact.**
3. The contents of `out/` are uploaded to an **S3 bucket**.
4. **CloudFront** serves the files from S3 through a global CDN.

Notes:

- `out/` is git-ignored. Never commit it. It is regenerated on every build.
- Preview the exact production output locally with `npx serve@latest out`.
- There is no server at runtime, so anything that needs one is unsupported (see [Next.js Guidelines](#14-nextjs-guidelines)).
