# Project Guidelines & Architecture

## Project Goal

The main goal of this project is to create a new Astro website for Prossmark, based on the design in this Claude artifact: https://claude.ai/artifact/CZsLrmvpPjs6Wd5kt8U3Eq#page-dcb81aee8d83

Whenever a request is unclear or you don't understand what something refers to (a page, section, component, behavior or piece of content), check the design and use it as the reference. If the design doesn't cover it (e.g. a linked page that isn't designed yet), ask the user.

## Core Tech Stack

* **Framework:** Astro (`.astro` files)
* **Language:** TypeScript (Use standard TS types/interfaces in frontmatter)
* **Styling:** Tailwind CSS
* **CMS:** No external CMS. Articles are managed with Astro's built-in content collections (Markdown/MDX files with a typed schema in `src/content.config.ts`). All other content lives in the code.
* **Locale:** Hungarian (`hu`) only. All content and user-visible text is Hungarian, and pages use `<html lang="hu">`. There are no translations and no locale routing.
* **English for Development:** Everything development-related must be in English, even though the site's language is Hungarian. This includes class names, component names, file and folder names, variable and function names, props, routes and internal paths in code, and any other identifiers. Public Hungarian URL slugs are the exception: they are lowercase ASCII without accents, words joined by hyphens (e.g. `/arak`, `/rolunk`), so the page files in `src/pages/` that define them are named the same way. Only user-visible content is Hungarian.
* **Dashes in Hungarian:** There are three dash lengths: the hyphen `-` (short), the en dash `–` (medium) and the em dash `—` (long). In Hungarian text we never use the em dash `—`; only the hyphen `-` and the en dash `–`. Wherever the em dash appears in user-visible content (including page titles), replace it with the en dash `–`.

## Page Titles (Meta Title)

* **Pattern:** Every page's browser tab title (`<title>`) is `Page name | Prossmark`: the page name, then a space, a vertical bar `|`, a space, and `Prossmark`.
* **Implementation:** `src/layouts/Base.astro` appends ` | Prossmark` automatically, so a page passes only the page name as `title` (e.g. `<Base title="Referenciák">`) and never adds the suffix, the brand name or any other separator itself.
* **Every New Page:** Follow this pattern for every new page. The home page uses a descriptive title, not just the brand name.
* **Dashes:** The page name follows the dash rule above (no em dash `—`).

## Design System & Styling Rules

* **Tailwind Configuration:** Define custom colors and fonts in `src/styles/global.css` via `@theme` (Tailwind v4). Do not add a `tailwind.config.mjs`.
* **Themes:** The design has a light and a dark version of every page and shared component. The site follows the visitor's system setting (`prefers-color-scheme`), with no theme toggle. Switch the values of the semantic colors in `src/styles/global.css` for dark mode, so components don't need `dark:` variants. The contrasting bands in the design use the `theme-inverse` class, which always applies the opposite theme of the page.
* **Strict Color Usage:** Use only the theme colors defined in `src/styles/global.css`. Do **not** invent arbitrary hex codes or use default Tailwind colors (they are disabled via `--color-*: initial`).
  * **Semantic colors only:** Elements, components, sections and pages must never use base color variables (e.g. `bg-gray-900`, `text-white`, `border-gray-300`, `var(--color-orange-700)`). Always use a semantic color (e.g. `bg-surface-dark`, `text-text-inverse`, `border-border-strong`, `var(--color-primary-active)`), including inside arbitrary values and `color-mix()` (shadows use `var(--color-shadow)`). Base colors exist only as the palette that semantic colors are mapped to in `src/styles/global.css`, and as the swatches in the Base colors group of the style guide.
  * If no semantic color fits the purpose, add a new semantic color mapped to the right base color (name it by purpose, not by appearance) instead of using the base color directly.
  * If the design uses a color that is not a variable yet, do not hardcode it — ask the user whether to add it as a new variable or use an existing color instead.
  * Whenever you add, change or remove a color variable (base or semantic) in `src/styles/global.css`, update the Colors section of `src/pages/dev/style-guide.astro` in the same change.
* **Typography:** Use only **Geist** (`font-sans` / `font-heading`) for all text. The font files go in `public/global/fonts/`, loaded via `@font-face` and defined as theme fonts via `@theme` in `src/styles/global.css` (imported in `src/layouts/Base.astro`). Do not use other font families. The sample website illustrations from the design are images, so their fonts are not loaded on the site.
* **Units:** Do not use `px` for font sizes — use `rem` instead. When the user specifies a value in `px`, always convert it to `rem` first (16px = 1rem) before applying it in code. **Exception:** border radius values may use `px`.
* **Container:** Follow the design: a max width of 1280px including 40px side padding (1200px of content). Below 640px the side padding is 20px.
* **Asset Storage:** For now, store all images and other assets in the `public/` folder. Every page gets its own folder (e.g. `public/home/`, `public/pricing/`) holding only the assets used on that page. Assets used on more than one page (e.g. favicon, logo) go in `public/global/`. Folder names are in English.

## Images & Alt Text

* **Always Add Alt Text:** Every time a new image is added, write a short, descriptive alt text in Hungarian.
* **Writing Alt Text:** Keep it short (a brief phrase, not a sentence-long essay), describe what the image shows or its purpose, and don't start with "image of" or "picture of" (or their Hungarian equivalents). Don't use a file name as alt text.
* **Decorative Images:** Purely decorative images (background shapes, ornaments, repeated icons next to text that already says the same thing) keep an empty `alt=""`. Say so when you add one.
* **Linked Images And Icons:** If an image is the only content of a link or button, its alt text describes the destination or action.

## Responsive & Mobile-First Design

* **Desktop-First Approach:** Write styles for desktop screens by default, then layer on layout and style changes using Tailwind's `max-*` breakpoint prefixes (`max-sm:`, `max-md:`, `max-lg:`, `max-xl:`).
* **Fluid Layouts:** Every component and page layout **must be responsive out of the box**. Do not build desktop-only layouts that overflow on smaller viewports.

## Component Architecture

* **File Structure:** Place all reusable `.astro` components in `src/components/`, page layouts in `src/layouts/`, and pages in `src/pages/`.
* **Components Only For Reuse:** Make something a component only if it is used more than once across pages (typically small elements like buttons, the logo or the footer, and sections the design repeats on several pages). Anything used on a single page is written directly in that page's file.
* **Islands Architecture:** Keep server-first rendering by default. Only use interactive client directives (`client:load`, `client:idle`, `client:visible`) when strictly necessary for JavaScript interactivity.
* **Style guide:** `src/pages/dev/style-guide.astro` is the internal reference for colors and reusable UI components. Whenever you create or update a UI component (or add a variant), also add it to this page. Keep it out of the main nav, group by component with every variant visible, and write the page itself in English. Do not add descriptions under a component's heading; show only the component and its variants. The only exception is a short help note about behavior the preview cannot show.

## Dev Pages

* **Hub:** `/dev` (`src/pages/dev/index.astro`) links to the two internal pages below and to the XML sitemap (`/sitemap-index.xml`, which exists only in the built site) and `/robots.txt`. The dev pages are in English, `noindex`, and kept out of the main nav and the XML sitemap.
  * `/dev/style-guide`: colors and reusable components.
  * `/dev/pages`: every page, including the non-indexed ones.
* **Keep Them Updated:** Whenever you add, rename or remove a page, a color or a component, make sure these pages reflect it in the same change. `/dev/pages` is generated by `src/data/site-pages.ts` from `src/pages/` and the articles collection, so check it after the change. Update that file when a page needs something it doesn't read: a new layout, a `title` or `noindex` that isn't written literally on the layout tag, or a new dynamic route (`[param].astro`).

## JavaScript Organization & Formatting

* **Component Scripts Stay Inline:** JavaScript that belongs to a single component goes in a `<script>` tag inside that component's `.astro` file (Astro bundles and dedupes it automatically). Keep these scripts short and focused on one job.
* **Extract When It Grows:** Move logic into small, modular files in `src/scripts/` and import them (e.g. `import "../scripts/menu-toggle";`) when the script is shared by more than one component, or when it grows past roughly 30–40 lines or starts doing more than one job. Do **not** write monolithic `<script>` tags or massive single JS/TS files.
* **Header Comment Required:** Every JS/TS file, and every inline component `<script>`, **must** start with a brief 1–2 line comment explaining its core purpose. Don't add comments to other file types or to the rest of an `.astro` file.

## Animations

* **CSS First:** Do animations with CSS (transitions, keyframes, Tailwind utilities) whenever it is enough.
* **GSAP When CSS Is Not Enough:** Use GSAP only for animations CSS can't handle well (e.g. scroll-driven or timeline-based sequences, complex choreography). Do not use any other animation library.
* **Vanilla JS For Simple State Changes:** Simple interactions like toggling, showing and hiding are done with plain vanilla JavaScript (usually toggling a class or `data-` attribute that CSS animates), with no need for GSAP.
* **Respect Reduced Motion:** Honor `prefers-reduced-motion` (e.g. Tailwind's `motion-reduce:` variant) for non-essential animations.

## Documentation

<!--
* **README tech stack:** Whenever you introduce a new tool, library, framework, host, or third-party service into the project (including new `package.json` dependencies and integrations wired in code), add it to the **Tech stack** list in `README.md` as `name — short use` (one brief phrase; no versions). Do not list transitive dependency packages.
-->
* Consult these official Astro guides before generating complex logic:
  - Routing: https://docs.astro.build/en/guides/routing/
  - Astro Components: https://docs.astro.build/en/basics/astro-components/
  - Content Collections: https://docs.astro.build/en/guides/content-collections/
  - Styling & Tailwind: https://docs.astro.build/en/guides/styling/

## Git

* **Branches:** Never create a new branch unless the user specifically asks for one. By default, commit directly on the current branch (usually `main`) and push it there.
