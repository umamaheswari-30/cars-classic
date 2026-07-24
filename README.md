# Cars Classic Autotrader

Front-end implementation of the "Retro cars 1960-1970" Figma frame — React 18 + Vite + Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts: `npm run build` (production bundle in `dist/`), `npm run preview` (serves the build on 5173).

## Pages

Hash routing, no dependency: `#/` home, `#/cars` the full catalogue, `#/car` car detail, `#/who-we-are` about,
`#/services` services index, `#/services/{shipping|warranty|financing}` service detail,
`#/contacts`, plus the account pages `#/sign-in`, `#/sign-up` and `#/reset-password`.

### Account pages

Not in the Figma file — designed against the existing system rather than invented from scratch: the same
display face and `heading-xl` scale, `Field` underlines borrowed from the contact dialog, the one `Pill`
button, and a full-bleed photograph beside the form echoing the car grid (dropped below `lg`, where it is
decoration). Reachable from the header, the mobile sheet and the footer.

They are **front-end only**. `usePendingSubmit` runs validation, shows the button's spinner, then the
success panel; there is no request and nothing is stored. Replace the timeout in that hook with the real
call and the screens need no other change. Each success panel says so plainly rather than implying an
account exists. `#/#services` jumps to a section on the home page.

Every "Submit your application", "Rent", "Ask a Question" and service CTA opens the
Connect with us dialog — focus trapped, Escape to close, focus returned on close.

## Structure

```
src/
├── App.jsx                  routing, skip link, dialog provider
├── hooks/                   useReducedMotion, useCountUp, usePendingSubmit
├── pages/                   Home, CarsPage, CarPage, StoryPage, ServicesPage, ServicePage, ContactsPage
├── index.css                Tailwind layers, .shell gutter, .reveal, reduced-motion rules
├── data/site.js             all copy, cars, services, FAQ, footer links — no strings in components
└── components/
    ├── Header.jsx           sticky bar, blur on scroll, mobile sheet
    ├── Hero.jsx             word-by-word headline reveal
    ├── CarGallery.jsx       full-bleed 2-up grid + "more cars" panel
    ├── CarCard.jsx
    ├── AboutNumbers.jsx     three tangent stat circles with the Cadillac across them
    ├── Services.jsx
    ├── Faq.jsx              single-open accordion, grid-rows height animation
    ├── Location.jsx
    ├── Footer.jsx
    ├── ContactDialog.jsx    the modal, its provider and useContactDialog()
    ├── Gallery.jsx          detail-page photo grid
    ├── SpecSheet.jsx        spec pairs + story columns
    ├── StoryIntro.jsx       "Who are we?" block
    ├── AuthLayout.jsx       form + full-bleed photograph for the account pages
    ├── AuthSuccess.jsx      confirmation panel with the self-drawing tick
    ├── Field.jsx            the one text input: label, hairline, focus sweep
    ├── PasswordStrength.jsx four segments that fill as the password improves
    ├── Pill.jsx             the one button in the system (tones, sizes, pending)
    ├── Reveal.jsx           IntersectionObserver fade-up wrapper
    └── Icons.jsx
```

## Design tokens

Sampled from the Figma export and set in `tailwind.config.js`:

| Token       | Value     | Used for                          |
| ----------- | --------- | --------------------------------- |
| `paper`     | `#F2F1F0` | page background                   |
| `ink`       | `#3A3C35` | headings, body, solid buttons     |
| `stone`     | `#7A7D73` | secondary copy, captions          |
| `hairline`  | `#D8D7D2` | dividers, FAQ rules, outlines     |
| `panel`     | `#31332F` | reserved dark surface             |
| `panelDeep` | `#1D1F1C` | image placeholder behind photos   |

Type: Figtree (display) + Inter (UI), both self-hosted through `@fontsource` — no external font request.
Headline sizes use `clamp()` so the 1920px frame scales down to 320px without breakpoint jumps.

## Responsiveness

Built to the desktop *and* mobile frames, which differ structurally rather than just in scale — so
several components render two layouts from one block of markup instead of duplicating content.

- **≥1024px** — the desktop frames: full-bleed 2-up car grid with captions over the photographs,
  side-by-side section headers, gallery as a lead-plus-cluster grid.
- **640–1023px** — nav collapses to a sheet, services go 2-up, the three stat circles stay in a row.
- **<640px** — follows the mobile frames:
  - **Car cards** move the caption *below* the photo onto paper, with a full-width dark Rent button.
    Same markup: the caption is `static` on mobile and `sm:absolute` over the image above it.
  - **Every primary call to action** becomes full width and filled (`Pill` gains `block` plus the
    `adaptive` and `cardRent` tones, which are solid on mobile and outlined/light from `sm` up).
  - **The car gallery** becomes a swipeable scroll-snap carousel with pagination dots and a thumbnail
    row; the same `<figure>` elements become the desktop grid, and the controls are mobile-only.
  - **Contacts** reorders to title → map → "Where to find us" + details, which on desktop moves back
    up beside the title via `order` and explicit grid placement — the details exist once in the DOM.
  - **The dialog** stacks its fields, fills its button and drops the consent checkbox below it.
  - Stat circles go full width and stack; the hero headline breaks after "cars"; gutters are 16px.

## Motion

One easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`, exposed as `ease-soft`) and one duration scale
(300ms for hover states, 500–900ms for entrances) across the whole site, so nothing feels borrowed
from somewhere else.

**On load** — the headline reveals word by word; each word is clipped by its own `overflow-hidden`
wrapper so it rises out of the line rather than fading in place.

**On route change** — `<main>` is keyed by route and replays a 550ms fade-up (`animate-page`), so
navigation reads as a transition instead of a snap.

**On scroll** — `Reveal` fades blocks up via IntersectionObserver, once, then disconnects. Card grids
stagger 90ms between the two cards in a row, and each row triggers on its own scroll position, so the
delay never accumulates down a 32-card page. The stat figures count from zero (`useCountUp`) the first
time a circle is 40% visible.

**On hover** — car images scale to 1.06 over 1.2s while the caption block lifts 4px; the count and
spec labels shift from `stone` to `ink`; nav and footer links sweep an underline from left to right
(and back out to the right on leave, via `origin` swapping); buttons fill and nudge their arrow 2px
diagonally; stat circles lift 4px and darken their border.

**On forms** — focusing an input sweeps a second rule left-to-right over the hairline, the same gesture
as the nav links; the password meter animates its segments by `scale-x` and names the level in text as
well as colour; the submit button swaps its arrow for a spinner and disables itself; on success the
confirmation tick draws itself via `stroke-dashoffset`.

**On interaction** — FAQ rows animate real height using `grid-template-rows: 0fr → 1fr`, with the plus
scaling its vertical bar to zero as the horizontal one rotates 180°; the burger crosses over; the
dialog fades its backdrop while the panel pops from 0.985 scale.

The header also compacts from 76px to 64px once scrolled. Everything above is disabled by `prefers-reduced-motion: reduce` — CSS transitions and animations are
cut to 0.01ms in `index.css`, and the JS paths check the same query, so the counters render their
final figure immediately rather than staying at zero.

## Notes

`catalogue` in `src/data/site.js` is the single source of inventory: the home page shows
`cars` (its first five), the catalogue page shows all 32, and both count pills derive from
`catalogue.length`, so the numbers can never disagree.

The frame repeats "1967 Toyota 2000GT" on every card as placeholder text — the cards are wired to the
actual vehicles in each photograph instead, and all of it lives in `src/data/site.js`. The map is the
static export from the design; swapping in a live map only means replacing the `<img>` in `Location.jsx`.
