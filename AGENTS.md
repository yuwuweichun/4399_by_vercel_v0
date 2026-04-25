# AGENTS.md

## Project Mission

This project is a mobile web React demo for the 4399 frontend written test.

The current codebase is an early UI draft generated from Vercel v0. All future work should use the existing visual style as the baseline and progressively evolve it into a deliverable that satisfies the test requirements in `4399前端实习生测试题（wap端）.docx`.

Primary goal:

- Recreate the JD "国家补贴 x 百亿补贴" recommendation tab page as closely as possible on mobile.

Secondary goals:

- Keep the codebase clean, componentized, and easy to iterate on.
- Preserve a practical delivery rhythm: first complete the visible UI, then polish interaction details, then improve engineering quality.

## Source Of Truth

When making product or implementation decisions, use the following priority:

1. The written test document `4399前端实习生测试题（wap端）.docx`
2. Reference screenshots under `references/screenshots/`
3. The current demo UI in `app/page.tsx`
4. Existing project structure and dependencies

If the current demo conflicts with the written test or screenshot references, prefer the test and screenshots.

## Required Outcome

The final demo should satisfy these constraints:

- Built with React-based frontend code in this repo
- Mobile-first, WAP-oriented layout
- Closely matches the target JD page in layout, spacing, color, hierarchy, and interaction feel
- Data may be mocked
- Images may be replaced with similar assets
- Compatible with common mobile sizes
- Reasonably safe for Android 8 and iOS 13+ browsers

## Current Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui component set
- lucide-react icons

This stack is acceptable for the assignment. Do not replace it unless there is a strong reason.

## Working Principles

1. Preserve momentum

- Prefer incremental improvements over large rewrites.
- Make the page better in small, testable passes.

2. Prioritize visual fidelity

- This task is mainly a UI recreation task.
- Match structure, proportions, visual hierarchy, and mobile feel before adding extra engineering abstractions.

3. Keep code organized

- Move hardcoded mock data out of oversized page files when it improves maintainability.
- Extract reusable sections into components once structure stabilizes.

4. Stay mobile-first

- Design around narrow viewport widths first.
- Avoid desktop-first layouts that are later compressed.

5. Avoid unnecessary complexity

- No backend is required.
- No real commerce logic is required.
- No over-engineering such as global state libraries unless truly needed.

## Implementation Roadmap

Work toward the goal in the following order:

1. Baseline cleanup

- Keep `app/page.tsx` functional
- Remove obviously fake or distracting placeholder behavior
- Ensure the page runs reliably

2. Page structure

- Split the page into clear sections such as header, search, channel entry area, promo cards, tab bar, product list, floating action, and bottom navigation

3. Visual fidelity pass

- Match screenshot spacing, colors, radii, shadows, icon sizes, text hierarchy, and card layout
- Replace emoji placeholders with more realistic visual treatment where needed

4. Interaction pass

- Tab switching
- Sticky tab area if appropriate
- Scroll behavior
- Floating button behavior
- Small UI feedback states where they improve realism

5. Responsive pass

- Validate common mobile widths such as 320, 360, 375, 390, 414
- Avoid overflow, clipped text, and unstable fixed positioning

6. Delivery polish

- Reduce technical debt in touched areas
- Remove unused code that creates confusion
- Make sure the build is healthy

## Detailed Execution Steps

Use the following step-by-step plan as the default implementation sequence. Unless a strong reason appears, do not skip ahead.

### Step 0. Confirm the target and freeze the scope

Goal:

- Align the implementation target before making code changes.

Actions:

- Re-read `4399前端实习生测试题（wap端）.docx`
- Use `references/screenshots/image2.png` as the main target for the first complete pass
- Use `image1.png` and `image3.png` only as supporting references for surrounding style and list density
- Confirm that the current objective is the "推荐" tab page, not the entire JD app

Deliverables:

- A short note in progress updates describing the chosen target scope

Exit criteria:

- Everyone working on the repo can answer which page is being recreated and which screenshot has highest priority

### Step 1. Audit the current demo before editing

Goal:

- Understand what can be reused safely and what is placeholder-only.

Actions:

- Inspect `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, and `public/`
- Identify all obviously temporary pieces such as emoji icons, unrealistic product images, duplicated literals, and missing bottom navigation
- Check whether any generated `components/ui/*` files are actually useful for this page
- Prefer not to pull in extra abstractions before the page structure is clear

Deliverables:

- A simple working note listing:
- reusable parts
- disposable placeholder parts
- missing major sections compared with the screenshot

Exit criteria:

- There is a clear understanding of which parts will be preserved in the next pass

### Step 2. Stabilize the page shell with minimal behavior change

Goal:

- Make the existing page easier to iterate on without visually breaking it.

Actions:

- Keep `app/page.tsx` rendering during the whole refactor
- Extract local constants into typed mock data structures
- Preserve the current orange-red look and overall composition
- Avoid redesigning while performing structural cleanup
- Ensure fixed and sticky elements still behave correctly after extraction

Recommended output structure:

- `components/jd-subsidy-page/` or a similarly clear feature folder
- `lib/mock-data.ts` or `lib/jd-subsidy-data.ts`

Suggested component split:

- `page-header`
- `search-bar`
- `channel-nav`
- `promo-panels`
- `tab-strip`
- `product-list`
- `product-card`
- `floating-entry`
- `bottom-nav`

Deliverables:

- Page still runs
- Mock data is no longer embedded everywhere in one file
- Main page becomes a composition file instead of a giant render block

Exit criteria:

- `app/page.tsx` is substantially shorter and easier to read

### Step 3. Build a realistic mock data layer

Goal:

- Make UI iteration fast by centralizing text, prices, badges, and card variants.

Actions:

- Create typed interfaces for products, tabs, channels, promo cards, and bottom navigation items
- Normalize recurring fields such as:
- title
- tags
- subsidy text
- original price
- final price
- coupon badge
- countdown
- CTA label
- image source
- Create enough mock list items to make the page feel complete when scrolling
- Use realistic Chinese commerce copy matching the screenshots' tone

Deliverables:

- A single source of truth for page content

Exit criteria:

- New products or tab labels can be added without editing layout code

### Step 4. Replace the most distracting placeholders

Goal:

- Remove elements that make the page feel like a generated mockup instead of a submission-quality demo.

Actions:

- Replace emoji-based category icons with closer visual substitutes
- Replace emoji-based product thumbnails with local images, shaped placeholders, or stronger image cards
- Prefer assets under `public/` when possible
- Keep asset style consistent across the page
- Do not block progress waiting for perfect images; use believable substitutes first

Deliverables:

- The page no longer relies on emoji as primary UI assets

Exit criteria:

- At a glance, the page reads as a commerce interface rather than a toy mockup

### Step 5. Match the top area to the screenshot more closely

Goal:

- Bring the first screen into strong visual alignment with the target.

Actions:

- Refine the header spacing, icon alignment, title styling, and gradient background
- Adjust the search bar size, radius, inner padding, and right-side search button
- Tune channel icon row spacing, icon containers, and active state treatment
- Refine the promo panel layout under the icon row
- Make sure the first screen content distribution feels dense like the screenshot

Checklist:

- The page top should feel like a mobile commerce app screen, not a generic landing page
- The header should not waste vertical space
- Cards should align cleanly on both sides

Deliverables:

- A more accurate first screen compared with `image2.png`

Exit criteria:

- The first screen can be compared side by side with the screenshot without major structural mismatch

### Step 6. Rebuild the tab strip and product list details

Goal:

- Match the main content area where most of the scoring value likely sits.

Actions:

- Refine the tab typography, spacing, active color, underline, and horizontal scrolling behavior
- Build product card variants that support:
- simple subsidy label
- multiple badges
- original price plus discount amount
- coupon panel
- countdown block
- different image aspect ratios
- Match price emphasis carefully:
- final price must dominate
- supporting copy must remain readable
- CTA button should resemble the screenshot's orange rounded action button

Deliverables:

- Product list that feels close to the reference in density and information hierarchy

Exit criteria:

- The product list communicates subsidy, product name, tags, and CTA in one quick scan

### Step 7. Add missing mobile-commerce affordances

Goal:

- Fill the gaps that make the current demo feel incomplete.

Actions:

- Add the floating "点我寻宝" style entry with closer styling and position
- Add bottom navigation matching the reference layout
- Add a lightweight "back to top" affordance if the chosen screenshot state needs it
- Ensure sticky behavior does not overlap key content awkwardly

Deliverables:

- The page includes the expected floating and bottom-edge UI pieces

Exit criteria:

- The viewport feels complete from top to bottom, not cropped from a larger unfinished page

### Step 8. Refine interaction realism

Goal:

- Make the demo feel believable even with mock data.

Actions:

- Keep tab switching interactive
- Add basic pressed or hover-safe states where useful, but optimize for touch
- Avoid over-animating
- Keep scrolling smooth and avoid layout jumps
- If using sticky sections, ensure transitions are stable during scroll

Deliverables:

- A page that feels tappable and responsive

Exit criteria:

- Core interactions function without visual glitches or dead-looking controls

### Step 9. Perform mobile responsive validation

Goal:

- Make sure the page survives common phone widths.

Actions:

- Check widths around `320`, `360`, `375`, `390`, and `414`
- Verify:
- text truncation
- badge wrapping
- button widths
- fixed element overlap
- sticky tab behavior
- bottom navigation safety
- Reduce any hardcoded widths that break narrow screens

Deliverables:

- Layout tuned for common mobile sizes

Exit criteria:

- No obvious overflow or broken stacking on common mobile viewports

### Step 10. Improve engineering quality only after the UI is close

Goal:

- Raise submission quality without slowing visual progress too early.

Actions:

- Remove duplicate hooks or dead files if they create confusion
- Keep only useful generated UI primitives in active usage paths
- Tighten component props and TypeScript types
- Move repeated class groups into helper patterns only where it clearly improves readability
- Avoid broad refactors unrelated to the target page

Deliverables:

- Cleaner touched code with limited technical debt

Exit criteria:

- The page is easier to maintain and the cleanup does not change visible behavior unexpectedly

### Step 11. Prepare delivery-quality validation

Goal:

- Ensure the repo can be presented as an assignment submission rather than a demo snapshot.

Actions:

- Run local validation such as lint and build when available
- Fix TypeScript issues in touched files
- Reduce dependence on `ignoreBuildErrors`
- Replace unstable remote assets if needed
- Remove clearly unfinished text or debug artifacts

Deliverables:

- A locally presentable project state

Exit criteria:

- The project can be run and demonstrated with confidence

### Step 12. Prepare supporting submission materials

Goal:

- Cover the non-code requirements from the written test.

Actions:

- Preserve or export the full AI conversation history used during implementation
- Keep a short change log describing where AI output was manually corrected
- Summarize major implementation decisions and compromises

Deliverables:

- Material that supports final submission beyond the code itself

Exit criteria:

- The final handoff includes both the project and the required supporting records

## Per-Step Working Template

For each implementation pass, use this mini-checklist:

1. State the current step and target area
2. Compare against the screenshot before editing
3. Make the smallest cohesive set of code changes
4. Verify the mobile layout after changes
5. Record what changed, what remains, and the next highest-value gap

## Definition Of Done For The Demo

Treat the page as effectively complete when all of the following are true:

- The page is unmistakably recognizable as the JD "国家补贴 x 百亿补贴" recommendation tab
- The first screen and product list closely resemble the references
- Major placeholder visuals have been removed
- Bottom navigation and floating actions are present and believable
- The layout works on common mobile widths
- The code is structured enough for reviewers to follow
- The project can be run locally without brittle hacks

## File Responsibilities

- `app/page.tsx`
  - Main page composition for the target screen
- `app/layout.tsx`
  - Global metadata and layout shell
- `app/globals.css`
  - Global design tokens and shared base styles
- `components/`
  - Extracted page sections and reusable UI fragments
- `components/ui/`
  - Generated lower-level UI primitives; use selectively
- `lib/`
  - Utilities and mock data helpers
- `references/screenshots/`
  - Visual reference material

## Design Guidance

Follow the existing orange-red commerce style already present in the demo, but refine it toward the screenshots.

Key design rules:

- Favor dense but readable mobile spacing
- Use strong emphasis for prices and subsidy information
- Keep cards friendly and rounded, not flat or overly sharp
- Use orange/red gradients carefully for high-priority areas
- Preserve clear text contrast on mobile
- Avoid decorative flourishes that do not exist in the reference

## Interaction Guidance

Expected interaction scope for this assignment:

- Search bar appears interactive, even if it uses mock behavior
- Top category/channel entries should feel tappable
- Tabs should switch visual state correctly
- Product cards should feel like actionable list items
- Floating entry and bottom navigation should visually behave like real mobile commerce UI

Non-goals unless specifically needed:

- Real search
- Real login
- Real cart or order flow
- Real API integration

## Code Quality Rules

- Prefer TypeScript-safe changes
- Keep components small once sections become stable
- Use mock data objects instead of scattering literals throughout JSX
- Reuse utility classes and helper functions where it improves clarity
- Avoid introducing dead files or duplicate hooks

Before final delivery:

- Do not rely on `ignoreBuildErrors` as a permanent crutch
- Aim for a clean production build
- Remove obvious placeholder content that weakens the submission

## Asset Guidance

- It is acceptable to use mock images or local placeholder assets
- Assets should still support the illusion of a realistic commerce page
- If remote assets are unstable, prefer local assets under `public/`

## Acceptance Checklist

A task is moving in the right direction when:

- The page visually resembles the target screenshots at first glance
- Important sections are present in the correct order
- The mobile viewport looks intentional rather than scaled-down desktop UI
- Product cards communicate subsidy, tags, price, and CTA clearly
- The code is easier to extend than the original single-file draft

The assignment is close to complete when:

- The recommendation tab is substantially recreated
- Major visible mismatches have been reduced
- Core interactions are believable
- The project runs locally without fragile workarounds

## Collaboration Notes For Future Agents

When continuing work in this repo:

- Start by comparing the current UI against `references/screenshots/image2.png`
- Prefer targeted edits over wholesale rewrites
- Keep a short record of what changed and why
- If a tradeoff appears between speed and perfect architecture, choose the option that improves deliverable quality fastest without creating chaos

## Progress Log

### Pass 1: Step 1 audit and Step 2 safe extraction

Date:

- 2026-04-24

What was confirmed:

- `references/screenshots/image2.png` remains the primary target for the first complete implementation pass
- The current demo already has the right high-level section order: header, search, category row, promo area, tabs, product list, floating entry

Reusable parts:

- The overall page composition and orange-red commerce styling direction
- The existing tab interaction driven by local state
- The subsidy-focused product card information hierarchy

Placeholder or disposable parts:

- Emoji-based category icons and product visuals
- Inline mock data mixed directly into `app/page.tsx`
- Missing bottom navigation and other mobile edge details
- Simplified promo and product visuals that still feel like a generated draft

Missing major sections relative to the screenshot:

- Bottom navigation
- More realistic floating entry styling
- Additional product density and richer card variants

What changed in this pass:

- Extracted page sections into feature components
- Moved mock content into a dedicated typed data module
- Kept the page behavior and overall UI baseline stable during the refactor

### Pass 2: Step 3 data shaping and Step 4 placeholder reduction

Date:

- 2026-04-24

What changed in this pass:

- Expanded the mock product list so the page reads more like a scrolled commerce feed
- Replaced emoji-based category icons with icon components
- Replaced emoji-based product image areas with branded color blocks and text labels
- Swapped the promo hot-rank emoji for a UI icon that better matches the page tone

Why this pass was chosen:

- It improves submission quality without yet taking on riskier visual rewrites or interaction work

### Pass 3: Step 7 mobile-commerce affordances and build cleanup

Date:

- 2026-04-24

What changed in this pass:

- Added a data-driven bottom navigation bar with active state and a message badge
- Adjusted product-list bottom spacing so fixed mobile UI no longer covers the feed
- Reworked the floating treasure entry so it stays inside the centered mobile viewport
- Removed the temporary `ignoreBuildErrors` Next.js setting after confirming TypeScript passes

Validation:

- `npx tsc --noEmit` passed
- `npm run build` passed with TypeScript validation enabled

What remains:

- Continue Step 5 and Step 6 visual fidelity work against `references/screenshots/image2.png`
- Refine first-screen spacing, promo-panel density, product image realism, and product-card hierarchy

### Pass 4: Step 5 and Step 6 visual fidelity pass

Date:

- 2026-04-24

What changed in this pass:

- Tightened the top header height, title treatment, search bar, and channel row spacing to better match the dense mobile reference
- Rebuilt the promo panels with more compact proportions and closer visual hierarchy for daily rewards, 1-yuan deal, and hot-rank blocks
- Refined the sticky tab strip typography, active underline, and horizontal-scroll behavior
- Reworked product cards toward the screenshot hierarchy: larger product image area, stronger title, green subsidy/service badges, pink price panel, and square orange "抢" action button
- Added a global `no-scrollbar` utility used by horizontal mobile tabs

Validation:

- `npx tsc --noEmit` passed
- `npm run build` passed with TypeScript validation enabled

What remains:

- Improve product image realism beyond gradient blocks
- Tune exact spacing and overflow behavior at 320, 360, 375, 390, and 414 widths
- Consider a more screenshot-like coupon/countdown side badge for the second product

### Pass 5: Step 6 product visual realism and narrow-width safety

Date:

- 2026-04-24

What changed in this pass:

- Added typed `imageVariant` values to the mock product data so products can render different visual shapes instead of generic gradient blocks
- Replaced product thumbnail label blocks with CSS-drawn commerce placeholders for rice, oil, diaper pack, child chair, toothpaste set, and fridge
- Refined the coupon badge for coupon products so it reads more like a JD-style side coupon marker
- Added narrow-width adjustments to product image width and the "抢" button size to reduce pressure around 320px layouts

Validation:

- `npx tsc --noEmit` passed
- `npm run build` passed with TypeScript validation enabled

Build note:

- A stale `.next/export` build artifact was locked by the Windows environment during validation. After stopping the local dev Node process and deleting only the generated `.next/export` directory, the clean build passed.

What remains:

- Perform direct visual checks at 320, 360, 375, 390, and 414 widths
- Continue tuning exact product-card spacing and coupon/countdown placement against `image2.png`
- Replace CSS-drawn placeholders with stronger local raster assets if time allows

### Pass 6: Step 8 interaction realism and coupon layout refinement

Date:

- 2026-04-24

What was reconfirmed from the written test:

- The deliverable is a React WAP page recreating the JD "国家补贴 x 百亿补贴" recommendation tab
- Mock data and replacement images are allowed
- The page should closely match UI and interaction behavior and adapt to different phone sizes
- Android 8 and iOS 13+ compatibility remains a target

What changed in this pass:

- Moved the coupon/countdown treatment for coupon products from the image corner into the product price area, closer to the reference's right-side coupon block
- Added touch feedback to channel buttons, tab buttons, promo reward button, product CTA buttons, bottom navigation, and the floating treasure entry
- Kept the floating entry pointer-safe so only the circular button is clickable and it does not block product-card interactions behind it
- Tightened a Tailwind width class in the coupon block with an explicit responsive width

Validation:

- `npx tsc --noEmit` passed
- `npm run build` passed with TypeScript validation enabled

What remains:

- Direct viewport inspection at 320, 360, 375, 390, and 414 widths
- Continue pixel-level tuning of top promo height and product-card density against `references/screenshots/image2.png`
- Prepare the AI conversation export / manual correction notes required by the written test before final submission

### Pass 7: Step 9 responsive and compatibility hardening

Date:

- 2026-04-24

What changed in this pass:

- Replaced the product price `clamp()` font-size with breakpoint-based Tailwind sizing for safer Android 8 / iOS 13 behavior
- Replaced the bottom navigation `max(env(...))` arbitrary value with a `.bottom-nav-safe` utility that has a plain padding fallback and an `@supports` safe-area enhancement
- Removed backdrop blur from the fixed bottom navigation to reduce older mobile browser rendering risk
- Tightened promo-card padding and heading size on narrow screens, while restoring the denser size from 375px upward

Validation:

- `npx tsc --noEmit` passed
- `npm run build` passed with TypeScript validation enabled

Build note:

- The local Next dev server again locked `.next/export` during build cleanup. After stopping the local Node processes and deleting only the generated `.next/export` artifact, the clean production build passed.

What remains:

- Start a fresh preview and visually inspect 320, 360, 375, 390, and 414 widths
- Continue small spacing corrections against `references/screenshots/image2.png`
- Prepare submission-support materials required by the docx

### Pass 8: Step 10 and Step 12 delivery polish

Date:

- 2026-04-24

What changed in this pass:

- Added explicit Next.js viewport settings with `viewportFit: 'cover'` for mobile safe-area behavior
- Tuned the top title row for 320px screens by reducing title font size and icon spacing before restoring larger sizing at 375px+
- Added mobile base CSS for text-size stability, tap-highlight removal, touch manipulation, and scroll containment
- Added an explicit `.line-clamp-2` fallback utility for product titles
- Created `SUBMISSION_NOTES.md` to summarize target scope, implementation decisions, manual corrections to AI-generated output, validation, and known compromises

Validation:

- `npx tsc --noEmit` passed
- `npm run build` passed with TypeScript validation enabled

What remains:

- Perform human visual inspection at the required common mobile widths
- Export or preserve the full AI conversation history for final submission
- Continue pixel-level tuning if visual comparison against `references/screenshots/image2.png` reveals remaining mismatches

## First Recommended Next Steps

1. Extract `app/page.tsx` into smaller page sections without changing behavior too much
2. Move mock product and tab data into a dedicated data file
3. Replace the most obvious emoji placeholders with closer visual substitutes
4. Add bottom navigation and refine floating action elements to better match the screenshots
5. Run a visual polish pass on spacing, typography, and card layout
