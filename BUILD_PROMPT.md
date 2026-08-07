# Auto Indian — Site Build Prompt (v2)

## Project Identity

**Auto Indian** is a Indian automotive news & editorial magazine website. Think CarDekho's navigation meets Cazoo Space's clean editorial layout — NOT a generic blog template. The site covers cars and bikes with Indian pricing (INR), targeting enthusiasts who want quick-scan layouts on mobile and rich editorial on desktop.

**Tech stack (locked):** Vite + React 18, wouter routing, Tailwind CSS v4, shadcn/ui (New York), Framer Motion, TanStack React Query. Fonts: Bebas Neue (display), DM Sans (body), Space Mono (mono/labels). Hosted on Replit artifacts monorepo.

**Design language:** High-contrast editorial — brand-red `#C8102E` as accent, near-black `#0D0D0D` for text, clean white cards with hairline borders `#EBEBEB`. NO card shadows on default state (only on hover). NO gradient hero blocks. NO "AI-generated template" look — no generic card lifts, no templated hero patterns, no stock-photo-style full-width headers with text overlays.

---

## 1. HEADER (NavBar.tsx)

### What to remove
- **Delete the "Driven by Passion" tagline / hero text block entirely.** The header should be just: logo (left) + search icon (right). Nothing else in the top row. No tagline, no subtitle, no decorative text.

### What to keep/modify
- Logo on the left, search icon on the right. That's the entire top row.
- Below the logo row: **category filter bar sits directly underneath, always visible, no gap.**
- The header is **NOT transparent on any page.** Always white background with subtle bottom border. Remove the `isHeroPage` transparent-to-white scroll logic entirely. The header is always opaque white.

### Sticky behavior
- The **entire header** (logo row + category bar) is `position: sticky; top: 0; z-index: 50;`
- On scroll: add a subtle `shadow-sm` when scrolled past 0px. No other animation.
- Category bar never hides — it's always the second row of the sticky header.

---

## 2. CATEGORY FILTER BAR (inside NavBar.tsx)

### Two separate category sets — DO NOT conflate them

**Set A — Homepage section anchors** (used as in-page scroll links on the homepage only):
- Latest News
- Car News
- Bike News
- Editor's Pick
- Explore By Brands

These are NOT in the sticky nav bar. They appear as a **secondary horizontal pill/chip strip** on the homepage only, below the hero, and they scroll-link to the corresponding section on the page. On mobile, this strip scrolls horizontally. On desktop, it's centered and wraps if needed.

**Set B — Top filter bar** (the sticky nav category row, visible on ALL pages):
- Trending → `/trending`
- Cars → `/category/cars`
- Bikes → `/category/bikes`
- Upcoming → `/category/upcoming`
- All Brands → opens dropdown

**Rules:**
- NO generic "All" pill. Remove it if it exists.
- Active state: text turns brand-red, no underline, no background highlight.
- Horizontal scroll on mobile with hidden scrollbar. On desktop, items are centered with even spacing.
- Font: `font-display` (Bebas Neue), size `text-lg`, tracking `tracking-wide`.
- Each item is a `<Link>` except "All Brands" which is a `<button>` that toggles the brands dropdown.

### "All Brands" Dropdown / Mega-Menu
- Opens below the category bar as a full-width panel.
- Desktop: 5-column grid of brand logos (grayscale, color on hover).
- Each brand row: logo + name on the left, **(+)** button on the right.
- Clicking **(+)** expands that brand inline to show its models as a sub-list.
- Clicking the brand name/logo navigates to `/brands/:slug`.
- Clicking a model navigates to `/brands/:brandSlug/:modelSlug`.
- "Explore All →" link at top-right of the dropdown panel → `/brands`.
- Animate open/close with Framer Motion `height: auto`.
- Mobile: the dropdown becomes a 2-column grid inside the slide-out menu, no expand (+) — just links to brand pages.

---

## 3. HOMEPAGE (HomePage.tsx)

### Hero Section — WHAT TO CHANGE
- **Remove the full-bleed dark hero with background image entirely.** No more `h-[70vh]` hero with gradient overlay and large title.
- Replace with a **compact featured article card** at the top of the page, directly below the homepage section pills.
- The featured card layout:
  - Full-width image (aspect ratio 16:9), no overlay gradient.
  - Below the image: category tag (red pill), article title (`font-display text-3xl md:text-4xl`), and **read time only** ("X min read" in `font-mono text-xs`).
  - **NO views counter.** Remove `viewCount` display from the featured card.
  - **NO secondary description/excerpt snippet.** The card has: image → category → title → read time. That's it.
  - The card links to the article page on click.

### Section Order (top to bottom)
1. Featured article card (compact, as described above)
2. Homepage section pills strip (Latest News, Car News, Bike News, Editor's Pick, Explore By Brands) — only on homepage
3. Latest News section
4. Car News section
5. Bike News section
6. Editor's Pick section (horizontal carousel)
7. Explore By Brands section

---

## 4. SECTION HEADERS (SectionHeader.tsx)

### Layout: Icon + Name (left) | "Explore All →" (right)
- Left side: **Lucide icon** (category-appropriate) + section name in `font-display text-2xl md:text-3xl`.
  - Latest News → `Newspaper` icon
  - Car News → `Car` icon
  - Bike News → `Bike` icon
  - Editor's Pick → `Star` icon
  - Explore By Brands → `Grid3X3` icon
- Right side: "Explore All →" link in `btn-outline-red` style, `text-xs`.
- Bottom border: 1px solid `brand-border`, with `mb-6 pb-4`.
- **Remove the "View All" text.** Use "Explore All" consistently.

---

## 5. NEWS SECTIONS (NewsSections.tsx)

### Layout per section
Each section (Latest News, Car News, Bike News) uses the same layout:
- **Left column (8/12 on lg):** Hero article — large image (16:9), category tag, title (`font-display text-2xl md:text-3xl`), read time. No excerpt, no description.
- **Right column (4/12 on lg):** 4 compact list rows stacked vertically. Each row: thumbnail (80x60px) + category label + title + read time.
- **Below the hero + list grid:** 4 more stories in a **compact horizontal list format** — each is a small card with image (aspect 4/3, smaller) + title + read time. These sit in a `grid grid-cols-2 md:grid-cols-4 gap-4` below the main grid.

### Card styling — KILL THE "AI-GENERATED" LOOK
- **Default state:** NO box-shadow. Just `border: 1px solid #EBEBEB; border-radius: 12px;`. Background white.
- **Hover state:** Border turns brand-red. Subtle shadow `0 4px 12px rgba(0,0,0,0.06)` (NOT the current `0 8px 30px` — that's too heavy). No translateY lift.
- Image hover: subtle scale `1.03` (NOT `1.05` — too aggressive).
- Transitions: `transition-all duration-200` (NOT `0.3s` or `0.5s` — too slow).

---

## 6. EDITOR'S PICK (EditorPickSection.tsx)

### Horizontal side-scroll carousel
- Background: `bg-brand-bg` (#F8F8F8).
- Cards: same small card style as ArticleCard — image (4:3), category tag, title, read time.
- **Card width:** `min-w-[200px] max-w-[200px]` on mobile, `min-w-[240px] max-w-[240px]` on desktop.
- Snap scrolling: `snap-x snap-mandatory`, `scroll-padding-left: 1rem`.
- Gap: `gap-4`.
- Hidden scrollbar.
- **No views counter.** Cards show read time, not view count.
- **No arrow buttons.** Pure swipe/scroll — no navigation arrows cluttering the UI.

---

## 7. EXPLORE BY BRANDS (ExploreByBrandsSection.tsx)

### Layout
- **9 popular brand logos** in a grid (3x3 on mobile, flexible on desktop).
- Each brand card: logo (centered, grayscale → color on hover) + brand name below.
- **"Explore All →"** link at the top-right of the section (same as other section headers).
- Below the 9 popular brands, a single "Explore All Brands" button/link that goes to `/brands`.

### Brand → Model → Article flow
- Brand logo click → `/brands/:slug` page showing grid of models (photo + name per model).
- Model click → `/brands/:brandSlug/:modelSlug` page showing SEO-friendly list of articles for that model.
- Model grid: 2 columns on mobile, 3 on tablet, 4 on desktop. Each model card: car/bike image + model name + price range in INR.

---

## 8. ARTICLE PAGE (ArticlePage.tsx)

### Hero image — FIX THE OVERLAP
- The hero image must sit **clearly below the header.** Add a `pt-[120px]` (or match header height) to the hero section so the image starts below the sticky nav, not behind it.
- Hero: full-width image, **NO gradient overlay.** Remove the `bg-gradient-to-t` entirely.
- Below the image: centered content area with category tag, title, date, and read time.
- **Title typography:** `font-display text-5xl md:text-7xl lg:text-8xl`, centered, `text-white` on the dark image.
- Category tag: red pill with `font-mono text-xs font-bold uppercase tracking-[0.15em]`, positioned above the title.

### Remove from article page
- **Author name** — delete entirely from below the title and from the article footer.
- **Comments count** — delete entirely.
- **Facebook/LinkedIn share buttons** — keep only: Twitter (X), WhatsApp, Copy Link, and native Share.
- The share section should be a simple row of 3-4 icon buttons, centered, with labels below each icon ("Twitter", "WhatsApp", "Copy Link").

### Infinite scroll into next story
- After the article body ends, instead of the current "Next Stories" grid with "Load More":
  - Show a **divider** with "Continue Reading" text.
  - Then **auto-load the next related article** in full — its own hero image, title, and body.
  - This creates an infinite scroll feed of articles. Each article has its own share bar at the bottom, then the next article begins.
  - Use Intersection Observer to trigger loading the next article when the user scrolls within 200px of the bottom.
  - Cap at 3 auto-loaded articles, then show a "View More Stories" button.

---

## 9. ARTICLE CARDS — UNIFIED STYLES

### ArticleCard (small card — used in grids, carousels)
```
┌──────────────────┐
│                  │  ← 4:3 aspect ratio image
│                  │
├──────────────────┤
│ [RED TAG] Cat    │  ← category tag (font-mono 10px)
│ Title here...    │  ← font-display text-xl, line-clamp-2
│ 5 MIN READ       │  ← font-mono text-[10px] gray
└──────────────────┘
```
- Padding: `p-4`
- **NO excerpt/description text.**
- **NO views counter.**
- **NO author name.**

### ArticleHeroCard (large card — used as section hero)
```
┌──────────────────────────────┐
│                              │  ← 16:9 aspect ratio image
│                              │
├──────────────────────────────┤
│ [RED TAG] Category           │
│ Large Title Here             │  ← font-display text-2xl md:text-4xl
│ 5 MIN READ                   │  ← font-mono text-xs gray
└──────────────────────────────┘
```
- **NO excerpt/description.**
- **NO views counter.**

### ArticleListRow (compact row — used in sidebar lists)
```
┌──────┬───────────────────────┐
│ 80x6 │ [RED] Category        │
│  img │ Title here...         │  ← font-body text-sm, line-clamp-2
│      │ 5 MIN READ            │
└──────┴───────────────────────┘
```
- Thumbnail: `w-20 h-[60px]` rounded-lg
- **NO author.**
- **NO date.**
- **NO views.**

---

## 10. RESPONSIVE BREAKPOINTS

### Mobile (< 768px)
- Header: hamburger menu (left) + logo (center) + search (right).
- Category bar: horizontal scroll, hidden scrollbar, items `text-base`.
- Hero (homepage): featured card takes full width, image aspect 16:9.
- News sections: single column stack — hero card on top, list rows below, then 2-column grid of smaller cards.
- Editor's Pick: swipeable horizontal carousel.
- Explore by Brands: 3-column grid of logos.
- Article page: full-width hero image, title `text-5xl`, single column body.
- All tap targets minimum 44x44px.

### Tablet (768px – 1023px)
- Header: logo (left) + search (right), no hamburger.
- Category bar: all items visible, centered.
- News sections: hero (8 cols) + list (4 cols) side by side.
- Editor's Pick: cards at 240px width.
- Explore by Brands: 3-column grid.
- Article page: title `text-7xl`, body max-width `max-w-3xl mx-auto`.

### Desktop (≥ 1024px)
- Header: same as tablet but with more padding.
- Category bar: items with `gap-8`, centered.
- News sections: hero (8 cols) + list (4 cols) + 4-col card grid below.
- Editor's Pick: cards at 240px width, 5-6 visible.
- Explore by Brands: 3-column grid, max-width `max-w-4xl mx-auto`.
- Article page: title `text-8xl`, body `max-w-3xl mx-auto`, generous whitespace.

---

## 11. GLOBAL STYLES — KILL THE TEMPLATE LOOK

### What to remove/fix
1. **Card shadows:** Remove default shadow entirely. Only add on hover: `box-shadow: 0 4px 12px rgba(0,0,0,0.06)`.
2. **Card hover lift:** Remove `transform: translateY(-2px)` on hover. Keep only border color change + subtle shadow.
3. **Hero gradient overlays:** Remove ALL `bg-gradient-to-t from-black/...` overlays on hero images. Show the image clean.
4. **Generic spacing:** Section padding should be `py-10 md:py-14` (reduce from current `py-12 md:py-16` slightly). Container max-width stays at 1280px.
5. **Border radius:** Keep `rounded-xl` (12px) for cards. No `rounded-2xl` or `rounded-3xl` anywhere.
6. **Font sizes:** Section headers `text-2xl md:text-3xl`. Article titles in cards `text-xl`. Hero titles `text-3xl md:text-4xl` (featured card) or `text-5xl md:text-7xl lg:text-8xl` (article page hero).

### Animation rules
- All transitions: `duration-200` (fast, snappy). No `duration-300` or `duration-500`.
- Image hover scale: `1.03` max.
- Framer Motion: only for dropdown open/close and mobile menu slide. No page transitions, no scroll-triggered animations, no parallax.

### Color rules
- Background: white (`#FFFFFF`) for main content, `#F8F8F8` for alternating section backgrounds (Editor's Pick only).
- Text: `#0D0D0D` for headings, `#555555` for meta text (read time, dates).
- Accent: `#C8102E` for tags, active nav items, hover borders, buttons.
- Borders: `#EBEBEB` everywhere. No darker borders.

---

## 12. DATA / CONTENT RULES

### Articles
- Each article needs: `_id`, `slug`, `title`, `excerpt` (for SEO/meta only — NOT displayed on cards), `category`, `coverImage`, `publishedAt`, `readTime` (number, in minutes), `body` (ContentBlock[]), `featured` (boolean), `viewCount` (number — exists but NOT displayed anywhere on the frontend).
- **Remove `author` field from display.** If it exists in data, ignore it in all components.
- **Remove `viewCount` from display.** Keep in data for internal sorting, never render it.

### Brands
- 10 brands minimum: Maruti Suzuki, Hyundai, Tata, Mahindra, Honda, Toyota, Royal Enfield, KTM, BMW, Bajaj.
- Each brand: `name`, `slug`, `logo` (URL), `type` ("car" | "bike"), `models[]`.
- Each model: `name`, `slug`, `image`, `priceRange` (string, e.g., "₹8.5 - 15.2 Lakh").
- Popular brands (shown on homepage): top 9 by view count or manually curated.

---

## 13. WHAT NOT TO DO (Anti-patterns)

- Do NOT add a "Driven by Passion" or any tagline text in the header.
- Do NOT use full-bleed hero images with gradient overlays on the homepage.
- Do NOT show author names, view counts, or comment counts on any card or article view.
- Do NOT use "View All" — always "Explore All →".
- Do NOT add an "All" pill in the category filter bar.
- Do NOT use `rounded-2xl` or larger border-radius on cards.
- Do NOT add box-shadow on cards in default state.
- Do NOT use `duration-300` or slower transitions.
- Do NOT add scroll-triggered animations or parallax effects.
- Do NOT use Facebook or LinkedIn share buttons — Twitter, WhatsApp, Copy Link only.
- Do NOT add arrow navigation buttons to the Editor's Pick carousel.
- Do NOT create a separate "Author" page or author bio sections.
- Do NOT add a newsletter signup form in the footer (unless explicitly requested later).
- Do NOT use generic placeholder images — use the automotive images already in the data files.
