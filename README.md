# AMS Website Prototype

This is a coded website prototype for an Australian mortgage and finance company. The source of truth is the provided workbook:

`网站框架内容.xlsx`

The prototype uses:

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- Storybook

## 1. Install dependencies

```bash
pnpm install
```

This project was created with `pnpm`. If your terminal does not have `pnpm`, use the bundled Codex runtime or install pnpm first.

## 2. Run the website prototype

```bash
pnpm dev
```

Open the local URL printed by Next.js, usually:

`http://localhost:3000`

## 3. Run Storybook

```bash
pnpm storybook
```

Storybook runs on:

`http://localhost:6006`

## 4. Edit page content

All page content is centralized under:

`src/content`

Key files:

- `src/content/navigation.ts` edits navigation and footer links.
- `src/content/home.ts` edits the Home page.
- `src/content/products.ts` edits Product pages.
- `src/content/client-scenarios.ts` edits Our Clients pages.
- `src/content/information-pages.ts` edits Branches, Articles, Calculators, FAQ, About and Contact us.
- `src/content/shared.ts` edits shared CTAs, disclaimers, process steps, service cards and FAQ placeholders.

Page components do not hard-code page copy. They import content and pass it into reusable section components.

## 5. Change colors and typography

Design tokens live in two places:

- `src/app/globals.css` for CSS variables.
- `tailwind.config.ts` for Tailwind token mapping.

The main tokens are:

- `--primary`
- `--secondary`
- `--accent`
- `--background`
- `--foreground`
- `--muted`
- `--border`
- `--radius`

Update those tokens first before changing individual component classes.

## 6. Add or modify a reusable section

Reusable website sections live in:

`src/components/sections`

To add a section:

1. Add or extend the section type in `src/content/types.ts`.
2. Create the component under `src/components/sections`.
3. Add rendering logic in `src/components/sections/page-renderer.tsx`.
4. Add the section content to the relevant file under `src/content`.
5. Add a Storybook story in `src/stories/sections.stories.tsx`.

## 7. Add a new page based on the existing pattern

Only add pages that are supported by source content.

1. Add the page content to the relevant `src/content` file.
2. Add the route under `src/app`.
3. Add metadata from the content object.
4. Render the page with `PageRenderer`.
5. Add the page to `src/content/navigation.ts` only if it should appear in navigation.

## 8. WordPress conversion path

The project is structured so it can later become a WordPress custom theme or block theme.

Suggested mapping:

- `src/content` becomes WordPress custom fields, block attributes or theme JSON-driven content.
- `src/components/sections` becomes reusable PHP template parts, ACF blocks or custom Gutenberg blocks.
- `src/components/ui` becomes the design system for buttons, cards, forms, tabs and accordions.
- `src/content/navigation.ts` maps to WordPress menus.
- Product pages can become a `service` custom post type.
- Our Clients pages can become a `client_scenario` custom post type.
- Branches can become a `branch` custom post type.
- Articles can map to standard WordPress posts.
- FAQ items can become reusable FAQ blocks or a custom post type.

Keep content models separate from theme rendering so the site does not become locked to one theme.

## Source truth notes

- Do not add fake rates.
- Do not add fake testimonials.
- Do not add bank names unless supplied.
- Do not invent final FAQ answers, calculator logic, branch lists or compliance copy.
- Development Loan appears in the Home service list, but no detail page content was provided, so no route is created for it.

