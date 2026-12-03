# SYNTAX & SIP — COMPLETE PROJECT STUDY GUIDE

> **For BTech Project Evaluation**
> Based on direct inspection of every source file in the project.
> All file names, function names, variable names, and code snippets are taken from the actual codebase.

---

## TABLE OF CONTENTS

| Part | Topic |
|------|-------|
| 1 | Complete Project Inventory |
| 2 | Project Introduction and Concept |
| 3 | Technology Stack |
| 4 | Architecture and Diagrams |
| 5 | Every Page Explained |
| 6 | Complete Code Walkthrough |
| 7 | React Concepts Used |
| 8 | SessionContext and Global State |
| 9 | Complete Functionality Explanation |
| 10 | Algorithms and Calculations |
| 11 | Routing and User Journey |
| 12 | Design System |
| 13 | Error Handling and Edge Cases |
| 14 | Manual Testing Checklist |
| 15 | Limitations and Future Scope |
| 16 | 120+ Viva Questions and Answers |
| 17 | How to Explain the Project |
| 18 | Important Code Snippets to Memorise |
| 19 | Final Quick Revision Sheet |

---

## PART 1 — COMPLETE PROJECT INVENTORY

### 1.1 Top-Level Files

| File | Purpose |
|------|---------|
| `index.html` | The single HTML page. Has one `<div id="root">`. Loads Fredoka from Google Fonts. Loads `src/main.jsx` as a module. |
| `package.json` | Lists all npm dependencies and scripts (`dev`, `build`, `lint`, `preview`). |
| `vite.config.js` | Tells Vite to use the React plugin. |
| `eslint.config.js` | ESLint rules for code quality. |
| `.gitignore` | Excludes `node_modules`, `dist`, etc. from git. |
| `tatus --short` | Accidentally created file; not part of the application. |

### 1.2 `src/` Folder — Full File List

```
src/
├── main.jsx                      ← App entry point
├── App.jsx                       ← Route definitions
├── App.css                       ← Empty placeholder
├── index.css                     ← Empty placeholder
├── styles/
│   ├── variables.css             ← ALL design tokens
│   └── global.css                ← CSS reset and base body styles
├── hooks/
│   └── useLocalStorage.js        ← Custom hook: syncs React state with localStorage
├── context/
│   ├── SessionContext.jsx        ← Global state provider + all actions
│   └── calculations.js           ← Pure math functions (no state, no side effects)
├── data/
│   ├── seats.js                  ← 18 seat objects
│   ├── drinks.js                 ← 5 base drink objects
│   ├── ingredients.js            ← milk, sweetness, syrups, extras arrays
│   └── squad.js                  ← 1 example session for Join demo
├── pages/
│   ├── Home/
│   │   ├── Home.jsx              ← Homepage
│   │   └── Home.css
│   ├── Space/
│   │   ├── Space.jsx             ← Seat map + booking form
│   │   └── Space.css
│   ├── Fuel/
│   │   ├── Fuel.jsx              ← FuelBuilder wrapper + personal cart
│   │   └── Fuel.css
│   ├── Squad/
│   │   ├── Squad.jsx             ← Group sessions + members + bill split
│   │   └── Squad.css
│   └── Checkout/
│       ├── Checkout.jsx          ← Combined bill + receipt screen
│       └── Checkout.css
├── components/
│   ├── Navbar/                   ← Top navigation with mobile hamburger
│   ├── Footer/                   ← Bottom footer with links
│   ├── Button/                   ← Reusable button (3 variants, renders as link or button)
│   ├── FilterBar/                ← 6 filter toggle buttons for seat map
│   ├── SeatMap/                  ← Full SVG café floor plan
│   ├── Seat/                     ← One clickable SVG seat node
│   ├── SeatDetails/              ← Slide-in telemetry + booking action panel
│   ├── TelemetryMetric/          ← One metric row (icon + label + value)
│   ├── EmptyState/               ← Reusable empty/no-results message block
│   ├── FuelBuilder/              ← Full drink customiser with 5 sections
│   ├── DrinkVisual/              ← Live SVG glass illustration
│   ├── MetricsPanel/             ← Price / caffeine / calories / protein display
│   ├── IngredientOption/         ← One selectable chip or card button
│   ├── SquadMember/              ← One member row (name, drink, price, actions)
│   ├── SquadDrinkPicker/         ← Modal drink picker for squad members
│   └── BillSplitter/             ← By Order / Equal / Custom split UI
└── assets/
    ├── hero.png                  ← Café interior photo (hero background + Space section)
    ├── corner.png                ← Overhead workspace photo
    ├── sip.jpg                   ← Latte art overhead photo
    ├── squad.png                 ← Group study photo
    ├── corner-drip.png           ← corner.png with drip bottom mask (homepage journey card)
    ├── sip-drip.png              ← sip.jpg with drip bottom mask (homepage journey card)
    ├── squad-drip.png            ← squad.png with drip bottom mask (homepage journey card)
    └── fonts/
        ├── CoffeeMorning-Reg.woff   ← Self-hosted body font (weight 400)
        ├── CoffeeMorning-Bld.woff   ← Self-hosted body font (weight 700)
        └── WAGHU-PersonalUse.otf    ← Preserved but NOT loaded by the application

```

**Note:** `src/pages/Story/` folder exists but is empty. There is no `/story` route in `App.jsx`. The homepage's "OUR STORY" section is part of `Home.jsx`, not a separate page.

**Note:** `src/components/SquadPanel/` folder exists but is empty. Squad UI is in `Squad.jsx` + `SquadMember.jsx`.

---

## PART 2 — PROJECT INTRODUCTION AND CONCEPT

### 2.1 Project Title

**Syntax & Sip** — A Smart Café Workspace Platform

### 2.2 Project Idea (Simple Language)

Imagine you are a college student who wants to study in a café for 4 hours. Before you go, you want to know:
- Which table has fast Wi-Fi?
- Does it have a power socket?
- Is it a quiet corner or near the noisy entrance?

You also want to pre-order your coffee exactly the way you like it — oat milk, medium sweet, caramel syrup. And you're going with three friends who each want different drinks and need to split the bill fairly.

Syntax & Sip is the app that handles all of this.

### 2.3 Problem Statement

Most café websites show only a menu, address, and opening hours. They do not:
- Show individual seat quality (Wi-Fi speed, noise, power).
- Let users pre-order and customise drinks.
- Support group study coordination or bill splitting.

A student choosing between two cafés has no way of knowing which one has the right working environment.

### 2.4 Objectives

1. Allow users to browse an interactive café floor map and book a suitable seat.
2. Allow users to customise drinks using real café ingredients with live price, caffeine, and calorie feedback.
3. Support group study sessions with per-member drink assignment.
4. Allow bill splitting by three different methods.
5. Provide a unified checkout and confirmation receipt.

### 2.5 Intended Users

- College students studying in groups.
- Freelancers, coders, and designers using cafés as workspaces.
- Remote workers who need reliable Wi-Fi and power.

### 2.6 Main Features

| Feature | Description |
|---------|-------------|
| Interactive Seat Map | 18 seats, 6 filters, telemetry per seat |
| Seat Booking | Form with name, phone, date, time, duration |
| Fuel Builder | Full drink customisation with live SVG illustration |
| Personal Cart | Multiple drinks with quantity controls |
| Squad Sessions | Create or join a group, add members, assign customised drinks |
| Bill Splitting | By Order, Equal, or Custom split |
| Checkout | Combined bill: seat + personal drinks + squad order |
| Receipt | Booking reference, full summary, PAY AT CAFÉ COUNTER |

### 2.7 What Makes It Different from a Normal Café Website

A normal café website is a static brochure. Syntax & Sip is an **interactive workspace selection tool**. The difference:

- Seat data has telemetry attributes (Wi-Fi, noise, power, lighting, traffic).
- The drink builder has live nutritional feedback.
- The squad system handles group ordering and bill splitting.
- All selections persist in the browser — the page can be refreshed without losing data.

### 2.8 Scope and Limitations

**What IS implemented:**
- Full interactive seat map with filtering and booking.
- Drink customiser with live SVG visual and pricing.
- Personal cart with quantity management.
- Squad sessions with independent per-member drink selection.
- Three bill-split methods with correct arithmetic.
- Checkout with combined billing and a receipt screen.
- Full browser-side persistence using localStorage.

**What is NOT implemented (frontend simulation):**
- No backend server.
- No database.
- No authentication or user accounts.
- No real-time seat availability shared across users.
- No actual payment processing — receipt shows "PAY AT CAFÉ COUNTER".
- Joining a session only works for the hardcoded "Study Group Alpha" example.

---

## PART 3 — TECHNOLOGY STACK

### 3.1 Installed Dependencies (from `package.json`)

```json
"dependencies": {
  "react": "^19.2.8",
  "react-dom": "^19.2.8",
  "react-router-dom": "^7.18.4"
},
"devDependencies": {
  "@vitejs/plugin-react": "^6.1.1",
  "vite": "^8.3.0",
  "eslint": "^10.10.0",
  "eslint-plugin-react-hooks": "^7.1.1",
  "eslint-plugin-react-refresh": "^0.5.6"
}
```

### 3.2 Technology Explanations

**React 19**
- Simple definition: A JavaScript library that lets you build interactive user interfaces using reusable components.
- Technical: React uses a virtual DOM to efficiently update the real DOM only where changes occurred. Components are functions that return JSX.
- Used in: Every `.jsx` file in the project.

**React DOM**
- Simple: The bridge between React and the browser.
- Technical: `createRoot(document.getElementById('root')).render(...)` mounts the React component tree onto the HTML `<div id="root">`.
- Used in: `src/main.jsx`.

**React Router DOM v7**
- Simple: Lets users navigate between pages (Space, Fuel, Squad, Checkout) without the browser reloading the whole page.
- Technical: Provides `<BrowserRouter>`, `<Routes>`, `<Route>`, `<Link>`, `<NavLink>`, `useLocation`. Updates the URL and renders the matching component on the client side.
- Used in: `main.jsx`, `App.jsx`, `Navbar.jsx`, `Footer.jsx`, and buttons/links across all pages.

**Vite 8**
- Simple: The development server and build tool. Run `npm run dev` and it starts the app instantly. Run `npm run build` and it creates optimised files ready for hosting.
- Technical: Uses ES module native imports during development for near-instant Hot Module Replacement (HMR). Bundles with Rollup for production.
- Used in: `vite.config.js`.

**JavaScript (ES2022+)**
- Used throughout: arrow functions, spread operator, destructuring, `Array.map/filter/reduce`, optional chaining (`?.`), nullish coalescing (`??`), template literals.

**CSS**
- Used throughout: CSS Grid, Flexbox, CSS custom properties (variables), `clamp()` for fluid typography, `@media` queries for responsive design, `@font-face` for self-hosted fonts, SVG filters.

**localStorage API**
- Simple: A browser storage system that keeps data even after page refresh.
- Technical: Key-value store, values must be strings — the project uses `JSON.stringify` to store objects and `JSON.parse` to read them back.
- Used in: `useLocalStorage.js`, accessed through `SessionContext.jsx`.

**SVG**
- Used in: `SeatMap.jsx` (café floor plan), `Seat.jsx` (seat markers), `DrinkVisual.jsx` (drink illustration).

### 3.3 How the App Runs

**Development:**
```
npm run dev
→ Vite starts at http://localhost:5173
→ Browser loads index.html
→ index.html loads src/main.jsx
→ React mounts inside <div id="root">
→ App renders Navbar + current page + Footer
```

**Production build:**
```
npm run build
→ Vite compiles everything into /dist/
→ /dist/index.html + optimised JS + CSS files
→ Serve /dist/ from any static hosting
```

---

## PART 4 — ARCHITECTURE AND DIAGRAMS

### 4.1 Component Hierarchy

```
main.jsx
└── App.jsx
    ├── Navbar
    │   ├── NavLink × 3 (SPACE, FUEL, SQUAD)
    │   └── Button (BOOK A DESK)
    ├── Routes
    │   ├── / → Home
    │   │   ├── <section class="hero">  (Button × 2)
    │   │   ├── <section class="journey">  (Link × 3)
    │   │   ├── <section class="space-feat">  (Button)
    │   │   ├── <section class="fuel-feat">  (Button)
    │   │   ├── <section class="squad-scrap">  (Link)
    │   │   ├── <section class="story-split">
    │   │   └── <section class="final-cta">  (Button, Link)
    │   ├── /space → Space
    │   │   ├── FilterBar
    │   │   ├── SeatMap → Seat × 18
    │   │   ├── SeatDetails → TelemetryMetric × 6
    │   │   └── EmptyState (conditional)
    │   ├── /fuel → Fuel
    │   │   └── FuelBuilder
    │   │       ├── IngredientOption × 5 (base cards)
    │   │       ├── IngredientOption × 5 (milk chips)
    │   │       ├── IngredientOption × 4 (sweetness chips)
    │   │       ├── IngredientOption × 4 (syrup chips)
    │   │       ├── IngredientOption × 4 (extra chips)
    │   │       ├── DrinkVisual
    │   │       └── MetricsPanel
    │   ├── /squad → Squad
    │   │   ├── SquadMember × N
    │   │   │   └── SquadDrinkPicker (modal, conditional)
    │   │   └── BillSplitter
    │   └── /checkout → Checkout
    │       └── EmptyState (conditional)
    └── Footer
```

### 4.2 Architecture Diagram

```mermaid
graph TD
    A[index.html] --> B[main.jsx]
    B --> C[BrowserRouter]
    C --> D[SessionProvider]
    D --> E[App.jsx]
    E --> F[Navbar]
    E --> G[Routes]
    E --> H[Footer]
    G --> I[Home /]
    G --> J[Space /space]
    G --> K[Fuel /fuel]
    G --> L[Squad /squad]
    G --> M[Checkout /checkout]
    N[SessionContext] <--> J
    N <--> K
    N <--> L
    N <--> M
    O[localStorage] <--> N
    P[seats.js] --> J
    Q[drinks.js] --> K
    Q --> L
    R[ingredients.js] --> K
    R --> L
    S[calculations.js] --> K
    S --> L
    S --> M
```

### 4.3 User Journey Diagram

```mermaid
flowchart LR
    Home --> Space
    Home --> Fuel
    Home --> Squad
    Space --> |book seat| Context
    Fuel  --> |add to cart| Context
    Squad --> |create/join session| Context
    Context --> Checkout
    Checkout --> |confirmSession| Receipt
    Receipt --> |clearReceipt| Home
```

**How to explain both diagrams:**

The architecture diagram shows that `SessionProvider` sits at the root, wrapping `App`. This means every page — Space, Fuel, Squad, Checkout — can read from and write to the same global state. The localStorage bubble shows that this state is also saved to the browser, so it survives a page refresh.

The user journey diagram shows the typical flow: a user visits any of the three feature pages, their choices are saved to context, and then Checkout combines everything into one bill and receipt.

---

## PART 5 — EVERY PAGE EXPLAINED

### 5.1 Homepage — `src/pages/Home/Home.jsx`

**Route:** `/`
**CSS file:** `src/pages/Home/Home.css`
**Purpose:** Campaign landing page. Introduces the brand and directs users to the three core features.
**State:** None. This page is purely presentational — it has no `useState` calls.

**Sections in order:**

| Section | CSS class | Content |
|---------|-----------|---------|
| 1. Hero | `.hero` | Full-café photo, headline "FIND YOUR CORNER.", tagline, two CTA buttons |
| 2. Journey | `.journey` | "THREE WAYS TO BELONG" — three cards with drip-edged images |
| 3. Space feature | `.space-feat` | Espresso-dark background, copy + stat metrics + hero.png photo |
| 4. Fuel feature | `.fuel-feat` | Cinematic photo left, copy + drink list right on deep-coffee background |
| 5. Squad scrapbook | `.squad-scrap` | Paper background, heading + order table + Polaroid photos |
| 6. Our Story | `.story-split` | Photo left, copy right on deep-coffee (NO separate route, NO button) |
| 7. Final CTA | `.final-cta` | Cream background with botanical SVG, overlapping photos, BOOK A DESK |

**Components used:** `Button`, `Link`

**Important code — hero buttons:**
```jsx
<Button as="link" to="/space" variant="primary">BOOK A DESK</Button>
<Button as="link" to="/fuel"  variant="secondary">BUILD YOUR SIP</Button>
```
`as="link"` tells the Button component to render as a React Router `<Link>` instead of a `<button>`. This navigates without a page reload.

**Assets imported:**
```jsx
import cornerDrip from '../../assets/corner-drip.png'
import sipDrip    from '../../assets/sip-drip.png'
import squadDrip  from '../../assets/squad-drip.png'
import heroImg    from '../../assets/hero.png'
import cornerImg  from '../../assets/corner.png'
import sipImg     from '../../assets/sip.jpg'
import squadImg   from '../../assets/squad.png'
```
The `-drip` images are pre-processed versions with a drip effect at the bottom edge, used in the journey card section.

**Story section — no route:**
The `<section class="story-split">` in Home.jsx is a homepage section only. The `/story` route does not exist in `App.jsx`. The `src/pages/Story/` folder is empty.

---

### 5.2 Space — `src/pages/Space/Space.jsx`

**Route:** `/space`
**CSS file:** `src/pages/Space/Space.css`
**Purpose:** Interactive café floor map, seat filtering, seat booking form, and session bar.

**Components used:** `FilterBar`, `SeatMap`, `Seat` (inside SeatMap), `SeatDetails`, `EmptyState`, `Button`, `Link`

**State variables (all local to Space.jsx):**

| Variable | Initial value | Stores |
|----------|--------------|--------|
| `activeFilters` | `[]` | Array of active filter keys e.g. `['power', 'quiet']` |
| `focusedSeat` | `null` | Seat object whose SeatDetails panel is open |
| `unavailableMsg` | `''` | Temporary message when clicking a reserved/occupied seat |
| `showForm` | `false` | Whether the booking modal is visible |
| `pendingSeat` | `null` | The seat being booked in the modal |
| `form` | `{name:'', phone:'', date:'', time:'', duration:1}` | Booking form field values |
| `formError` | `''` | Validation error message |
| `showSummary` | `false` | Whether the review step is showing (vs. the input step) |

**From `useSession()` (global context):**
`selectedSeatId`, `selectSeat`, `cancelBooking`, `bookingDetails`, `saveBookingDetails`, `isSeatLocallyBooked`, `locallyBookedIds`

**Demonstration flow:**
1. Click "Power" in FilterBar → `activeFilters` becomes `['power']` → seats without power dim.
2. Click an available seat → `focusedSeat` is set → `SeatDetails` panel slides in.
3. Click "Book this seat" in `SeatDetails` → `handleBook(seat)` → `showForm = true`.
4. Fill form → "Review Booking →" → `handleFormNext` validates → `showSummary = true`.
5. "Confirm Booking" → `handleConfirmBooking` → seat saved to context → session bar appears.

---

### 5.3 Fuel — `src/pages/Fuel/Fuel.jsx`

**Route:** `/fuel`
**CSS file:** `src/pages/Fuel/Fuel.css`
**Purpose:** Drink customiser and personal drink cart.

**State:** `Fuel.jsx` has no local state. All cart state lives in `SessionContext`.

**From `useSession()`:** `cart`, `addToCart`, `removeFromCart`, `updateCartQty`, `clearCart`

**Key piece of code:**
```jsx
<FuelBuilder
  confirmedDrink={null}
  onConfirm={addToCart}
/>
```
`confirmedDrink={null}` means the builder always starts fresh. `onConfirm={addToCart}` means clicking "Add to Order" in FuelBuilder calls `addToCart(draft)` from context, adding a new cart item.

**Cart total calculation in Fuel.jsx:**
```jsx
const cartTotal = cart.reduce((sum, item) => {
  const m = calculateDrinkMetrics(item.drinkConfig)
  return sum + m.price * item.quantity
}, 0)
```
`reduce` loops over every cart item, calculates its price × quantity, and sums all values.

**Cart rendering:**
```jsx
{cart.map((item, idx) => {
  const m = calculateDrinkMetrics(item.drinkConfig)
  return (
    <div key={item.id} className="fuel-cart__item">
      <div className="fuel-cart__item-name">{getDrinkLabel(item.drinkConfig)}</div>
      <div className="fuel-cart__item-price">₹{m.price} each</div>
      <button onClick={() => updateCartQty(item.id, item.quantity - 1)}>−</button>
      <span>{item.quantity}</span>
      <button onClick={() => updateCartQty(item.id, item.quantity + 1)}>+</button>
      <div className="fuel-cart__item-subtotal">₹{m.price * item.quantity}</div>
      <button onClick={() => removeFromCart(item.id)}>✕</button>
    </div>
  )
})}
```

---

### 5.4 Squad — `src/pages/Squad/Squad.jsx`

**Route:** `/squad`
**CSS file:** `src/pages/Squad/Squad.css`
**Purpose:** Group study session management — create, join, add members, assign drinks, split bill.

**Two visual modes:**

- **Mode A — No session** (`squad === null`): Shows two side-by-side panels with inputs for Create and Join. Applied class: `squad-page--no-session`.
- **Mode B — Active session**: Shows session header, member list, BillSplitter, and Checkout CTA.

**Local state:**

| Variable | Stores |
|----------|--------|
| `createName` | Text input for new session name |
| `joinName` | Text input for joining a session |

**From `useSession()`:** `squad`, `createSession`, `joinSession`, `addMember`, `removeMember`, `updateMemberName`, `updateMemberDrink`, `updateMemberSeat`, `setSplitMode`, `setCustomAmount`, `clearSquad`

**Member limit:**
```jsx
{squad.members.length < 8 && (
  <button onClick={() => addMember('New Member')}>+ ADD MEMBER</button>
)}
```
Maximum 8 members. The add button disappears when this limit is reached.

---

### 5.5 Checkout — `src/pages/Checkout/Checkout.jsx`

**Route:** `/checkout`
**CSS file:** `src/pages/Checkout/Checkout.css`
**Purpose:** Combined bill display, final total, Confirm Booking button, and Receipt screen.

**Three rendering states (checked in order):**

1. `if (receipt)` → Receipt screen (booking already confirmed).
2. `if (!hasAnything)` → EmptyState screen (nothing booked yet).
3. Otherwise → Summary screen (seat + drinks + squad blocks + confirm button).

**Derived values:**
```jsx
const seat       = selectedSeatId ? seats.find(s => s.id === selectedSeatId) : null
const hours      = bookingDetails?.duration ?? 1
const seatCharge = seat ? seat.pricePerHour * hours : 0

const cartTotal  = cart.reduce((sum, item) => {
  return sum + calculateDrinkMetrics(item.drinkConfig).price * item.quantity
}, 0)

const members    = squad?.members || []
const groupTotal = calculateGroupTotal(members)

let finalTotal = isSquad
  ? groupTotal + seatCharge + cartTotal
  : seatCharge + cartTotal
```

**What "PAY AT CAFÉ COUNTER" means:** This is a hardcoded string in the receipt JSX. There is no payment gateway. No real transaction takes place. The receipt is generated entirely on the frontend.

---

## PART 6 — COMPLETE CODE WALKTHROUGH

### 6.1 `src/main.jsx` — Application Entry Point

```jsx
import './styles/variables.css'   // 1. Load CSS variables first
import './styles/global.css'      // 2. Load CSS reset

import { StrictMode }    from 'react'
import { createRoot }    from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SessionProvider } from './context/SessionContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SessionProvider>
        <App />
      </SessionProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

**Line by line:**
- `import './styles/variables.css'` — CSS variables must load before any component CSS that references `var(--color-espresso)`. Order matters.
- `createRoot(document.getElementById('root'))` — Finds `<div id="root">` in `index.html`. This is where React will draw the app.
- `.render(...)` — Paints the entire React component tree into that div.
- `<StrictMode>` — A development helper. It intentionally renders components twice to catch bugs. Has no effect in production.
- `<BrowserRouter>` — Enables URL-based navigation. Without this, `<Link>` and `<NavLink>` would throw errors.
- `<SessionProvider>` — Wraps the entire app with global state. Any component inside can call `useSession()`.
- `<App />` — The actual visible content.

**Why is `<SessionProvider>` inside `<BrowserRouter>` and not outside?**
Either order works as long as both are above `<App />`. Routing needs to know the URL; state doesn't. The current nesting is conventional and correct.

---

### 6.2 `src/App.jsx` — Route Configuration

```jsx
import { Routes, Route } from 'react-router-dom'
import Navbar   from './components/Navbar/Navbar.jsx'
import Footer   from './components/Footer/Footer.jsx'
import Home     from './pages/Home/Home.jsx'
import Space    from './pages/Space/Space.jsx'
import Fuel     from './pages/Fuel/Fuel.jsx'
import Squad    from './pages/Squad/Squad.jsx'
import Checkout from './pages/Checkout/Checkout.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/space"    element={<Space />} />
        <Route path="/fuel"     element={<Fuel />} />
        <Route path="/squad"    element={<Squad />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </>
  )
}
```

**Key point:** `<Navbar />` and `<Footer />` are OUTSIDE `<Routes>`, so they appear on every page automatically.

**`<>...</>` is a React Fragment** — groups multiple elements without adding an extra HTML wrapper div.

**There is no `/story` route.** Only five routes exist: `/`, `/space`, `/fuel`, `/squad`, `/checkout`.

---

### 6.3 `src/hooks/useLocalStorage.js` — The Persistence Hook

```jsx
import { useState } from 'react'

export function useLocalStorage(key, defaultValue) {
  const [value, setValueState] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      if (stored === null) return defaultValue
      return JSON.parse(stored)
    } catch {
      return defaultValue
    }
  })

  function setValue(newVal) {
    setValueState(newVal)
    try {
      if (newVal === null || newVal === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, JSON.stringify(newVal))
      }
    } catch {
      // Silently ignore storage errors
    }
  }

  return [value, setValue]
}
```

**Line by line:**

`useState(() => { ... })` — The function inside is called a **lazy initialiser**. It runs only once, on the first render, to set the initial state. This is important because reading localStorage on every render would be wasteful.

`localStorage.getItem(key)` — Returns a string if the key exists, or `null` if it does not.

`if (stored === null) return defaultValue` — Nothing saved yet, so use the default (e.g. `[]` for cart).

`JSON.parse(stored)` — Converts the saved JSON string back to a JavaScript object or array.

`try/catch` — If the stored JSON is corrupted (e.g. someone manually edited localStorage), this silently returns `defaultValue` instead of crashing.

`setValue(newVal)` — Calls `setValueState` to update React state (triggers re-render), then also saves to localStorage.

`localStorage.removeItem(key)` — When `newVal` is `null`, the key is deleted instead of storing the string `"null"`.

`JSON.stringify(newVal)` — Converts a JS object/array to a string for storage. localStorage can only store strings.

---

### 6.4 `src/context/SessionContext.jsx` — Global State

#### State variables

```jsx
const [selectedSeatId,   setSelectedSeatId]  = useLocalStorage('syntaxsip_seat',       null)
const [bookingDetails,   setBookingDetails]   = useLocalStorage('syntaxsip_booking',    null)
const [cart,             setCart]             = useLocalStorage('syntaxsip_cart',        [])
const [squad,            setSquad]            = useLocalStorage('syntaxsip_squad',       null)
const [locallyBookedIds, setLocallyBookedIds] = useLocalStorage('syntaxsip_booked_ids', [])
const [receipt,          setReceipt]          = useLocalStorage('syntaxsip_receipt',     null)
```

| Variable | localStorage key | Type | Default | Purpose |
|----------|-----------------|------|---------|---------|
| `selectedSeatId` | `syntaxsip_seat` | string \| null | null | Which seat ID is currently booked |
| `bookingDetails` | `syntaxsip_booking` | object \| null | null | Form data: name, phone, date, time, duration |
| `cart` | `syntaxsip_cart` | array | [] | Personal drink cart items |
| `squad` | `syntaxsip_squad` | object \| null | null | Group session with members, splitMode, customAmounts |
| `locallyBookedIds` | `syntaxsip_booked_ids` | array | [] | Seat IDs booked in this browser session |
| `receipt` | `syntaxsip_receipt` | object \| null | null | Final confirmed booking snapshot |

#### Booking reference generation

```jsx
function generateRef() {
  return 'SS-' + Math.random().toString(36).toUpperCase().slice(2, 7)
}
```

- `Math.random()` → decimal like `0.4567...`
- `.toString(36)` → converts to base-36 (0-9 + a-z): `"0.gf3k2"`
- `.toUpperCase()` → `"0.GF3K2"`
- `.slice(2, 7)` → takes 5 chars from index 2: `"GF3K2"`
- Final result: `"SS-GF3K2"`

#### Cart operations

```jsx
function addToCart(drinkConfig) {
  const item = {
    id: drinkConfig.baseId + '_' + Date.now(),
    drinkConfig,
    quantity: 1,
  }
  setCart([...cart, item])
}
```
`[...cart, item]` — Creates a brand new array (spread copies all existing items, then appends the new one). React detects this as a new reference and re-renders. Never use `cart.push(item)` as it mutates the array in place and React may not re-render.

```jsx
function removeFromCart(itemId) {
  setCart(cart.filter(item => item.id !== itemId))
}
```
`.filter()` returns a new array excluding the item with the matching ID.

```jsx
function updateCartQty(itemId, qty) {
  if (qty <= 0) { removeFromCart(itemId); return }
  setCart(cart.map(item =>
    item.id === itemId ? { ...item, quantity: qty } : item
  ))
}
```
`.map()` returns a new array. For the matching item, it creates a new copy with `quantity` updated. All other items are returned unchanged.

#### Squad operations

```jsx
function addMember(memberName) {
  if (!squad) return
  const newMember = {
    id: Date.now().toString(),
    name: memberName || 'New Member',
    drinkConfig: null,
    seatId: null,
  }
  setSquad({ ...squad, members: [...squad.members, newMember] })
}
```
`{ ...squad, members: [...squad.members, newMember] }` — Copies all squad properties (name, splitMode, customAmounts) and replaces `members` with a new array containing the existing members plus the new one.

```jsx
function updateMemberDrink(memberId, drinkConfig) {
  if (!squad) return
  setSquad({
    ...squad,
    members: squad.members.map(m =>
      m.id === memberId ? { ...m, drinkConfig } : m
    ),
  })
}
```
Only the member with the matching ID gets a new object with the updated `drinkConfig`. Every other member is returned as-is. This is how member drinks remain independent.

#### `confirmSession()` — the most important function in the context

```jsx
function confirmSession() {
  const ref = generateRef()
  const newReceipt = {
    ref,
    bookingDetails,
    selectedSeatId,
    cart: [...cart],
    squad: squad ? { ...squad } : null,
    timestamp: new Date().toISOString(),
  }
  setReceipt(newReceipt)   // save the snapshot
  setSelectedSeatId(null)  // clear seat
  setBookingDetails(null)  // clear booking form
  setCart([])              // clear cart
  setSquad(null)           // clear squad
  // locallyBookedIds is NOT cleared — the booked seat stays marked as occupied
  return ref
}
```

This function **freezes** the entire session into a `receipt` object. After this, `cart`, `squad`, etc. go back to empty defaults. The Checkout page detects that `receipt` is truthy and shows the Receipt screen.

---

### 6.5 `src/context/calculations.js` — Pure Calculation Functions

**What "pure" means:** These functions take inputs and return outputs. They never read or write state. They never cause side effects. They can be called from anywhere.

#### `calculateDrinkMetrics(drinkConfig)`

```jsx
export function calculateDrinkMetrics(drinkConfig) {
  if (!drinkConfig) return { price: 0, caffeine: 0, calories: 0, protein: 0 }

  const base   = drinks.find(d => d.id === drinkConfig.baseId) || {}
  const milk   = milkOptions.find(m => m.id === drinkConfig.milkId) || {}
  const sweet  = sweetnessOptions.find(s => s.id === drinkConfig.sweetnessId) || {}
  const syrups = (drinkConfig.syrupIds || []).map(id => syrupOptions.find(s => s.id === id) || {})
  const extras = (drinkConfig.extraIds || []).map(id => extraOptions.find(e => e.id === id) || {})

  const sum = (arr, key) => arr.reduce((acc, item) => acc + (item[key] ?? 0), 0)

  return {
    price:    (base.basePrice ?? 0) + (milk.price ?? 0) + (sweet.price ?? 0)
              + sum(syrups, 'price') + sum(extras, 'price'),
    caffeine: (base.caffeine ?? 0) + sum(extras, 'caffeine'),
    calories: (base.calories ?? 0) + (milk.calories ?? 0) + (sweet.calories ?? 0)
              + sum(syrups, 'calories') + sum(extras, 'calories'),
    protein:  (base.protein  ?? 0) + (milk.protein  ?? 0) + sum(extras, 'protein'),
  }
}
```

**`|| {}`** — If `.find()` returns `undefined` (ID not in array), use an empty object so `.price` returns `undefined` instead of throwing a TypeError.

**`?? 0`** — The nullish coalescing operator. If the left side is `undefined` or `null`, use `0`. Unlike `||`, it does NOT treat `0` or `false` as falsy.

**`sum(arr, key)`** — Helper that reduces an array by summing a specific property. `sum(syrups, 'price')` adds up all syrup prices.

#### `getDrinkLabel(drinkConfig)`

```jsx
export function getDrinkLabel(drinkConfig) {
  if (!drinkConfig) return 'No drink'
  const base  = drinks.find(d => d.id === drinkConfig.baseId)
  const milk  = milkOptions.find(m => m.id === drinkConfig.milkId)
  const milkLabel = milk && milk.id !== 'none' ? milk.label : null
  const syrupLabels = (drinkConfig.syrupIds || []).map(id => {
    const s = syrupOptions.find(x => x.id === id)
    return s ? s.label : null
  }).filter(Boolean)

  let label = base ? base.name : 'Drink'
  if (milkLabel)       label = `${milkLabel} ${label}`
  if (syrupLabels.length) label += ` + ${syrupLabels.join(', ')}`
  return label
}
```

**Example:** `{ baseId: 'latte', milkId: 'oat', syrupIds: ['caramel'] }` → `"Oat Milk Latte + Caramel"`

#### `calculateSplitAmounts(members, groupTotal, splitMode, customAmounts)`

```jsx
if (splitMode === 'order') {
  return members.reduce((acc, m) => {
    acc[m.id] = calculateMemberSubtotal(m)
    return acc
  }, {})
}
```
Each member pays exactly their own drink price.

```jsx
if (splitMode === 'equal') {
  const base      = Math.floor(groupTotal / members.length)
  const remainder = groupTotal - base * members.length
  return members.reduce((acc, m, i) => {
    acc[m.id] = i === members.length - 1 ? base + remainder : base
    return acc
  }, {})
}
```
`Math.floor` rounds down so amounts are whole numbers. The last member absorbs the remainder to ensure the total is exact.

**Example:** ₹620 ÷ 3 = 206.67 → `base = 206`, `remainder = 2`. Members 1 & 2 pay ₹206, Member 3 pays ₹208. Sum = 206+206+208 = **620 ✓**

```jsx
if (splitMode === 'custom') {
  return members.reduce((acc, m) => {
    acc[m.id] = customAmounts[m.id] ?? 0
    return acc
  }, {})
}
```
Uses whatever the user typed in the custom inputs.

---

### 6.6 `src/data/drinks.js`

```js
export const drinks = [
  { id: 'espresso',  name: 'Espresso',  basePrice: 120, caffeine: 64,  calories: 5,   protein: 0.1, color: '#3B1F0E' },
  { id: 'latte',     name: 'Latte',     basePrice: 160, caffeine: 64,  calories: 120, protein: 6.5, color: '#8B5E3C' },
  { id: 'cold-brew', name: 'Cold Brew', basePrice: 180, caffeine: 155, calories: 10,  protein: 0.3, color: '#2C1A0E' },
  { id: 'americano', name: 'Americano', basePrice: 130, caffeine: 94,  calories: 10,  protein: 0.2, color: '#4A2810' },
  { id: 'matcha',    name: 'Matcha',    basePrice: 200, caffeine: 70,  calories: 40,  protein: 2.0, color: '#5A7A3A' },
]
```

**Memorise the base prices: Espresso ₹120, Latte ₹160, Cold Brew ₹180, Americano ₹130, Matcha ₹200.**

---

### 6.7 `src/data/ingredients.js`

```js
export const milkOptions = [
  { id: 'none',   label: 'No Milk',     price: 0,  calories: 0,  protein: 0   },
  { id: 'whole',  label: 'Whole Milk',  price: 30, calories: 61, protein: 3.2 },
  { id: 'oat',    label: 'Oat Milk',    price: 40, calories: 45, protein: 1.0 },
  { id: 'almond', label: 'Almond Milk', price: 40, calories: 30, protein: 1.0 },
  { id: 'soy',    label: 'Soy Milk',    price: 35, calories: 33, protein: 2.8 },
]

export const sweetnessOptions = [
  { id: 'none',   label: 'No Sugar', price: 0,  calories: 0  },
  { id: 'light',  label: 'Light',    price: 0,  calories: 10 },
  { id: 'medium', label: 'Medium',   price: 0,  calories: 25 },
  { id: 'sweet',  label: 'Sweet',    price: 10, calories: 50 },
]

export const syrupOptions = [
  { id: 'vanilla',  label: 'Vanilla',  price: 30, calories: 20 },
  { id: 'caramel',  label: 'Caramel',  price: 30, calories: 25 },
  { id: 'hazelnut', label: 'Hazelnut', price: 30, calories: 22 },
  { id: 'cinnamon', label: 'Cinnamon', price: 25, calories: 10 },
]

export const extraOptions = [
  { id: 'extra-shot', label: 'Extra Shot',     price: 40, caffeine: 64, calories: 5,  protein: 0   },
  { id: 'whip',       label: 'Whipped Cream',  price: 30, caffeine: 0,  calories: 52, protein: 0.4 },
  { id: 'protein',    label: 'Protein Powder', price: 60, caffeine: 0,  calories: 40, protein: 10  },
  { id: 'oat-foam',   label: 'Oat Foam',       price: 35, caffeine: 0,  calories: 18, protein: 0.5 },
]
```

**Note:** Sweetness does NOT add caffeine. Only the base drink and the Extra Shot add caffeine.

---

### 6.8 `src/data/seats.js` — 18 Seat Objects

Each seat has these properties:

| Property | Type | Example | Used by |
|----------|------|---------|---------|
| `id` | string | `'S01'` | Key for all seat lookups |
| `label` | string | `'Window Nook A'` | Displayed in SeatDetails and booking |
| `availability` | `'available' \| 'reserved' \| 'occupied'` | `'available'` | Seat colouring and booking logic |
| `seatType` | `'solo' \| 'group' \| 'booth' \| 'bar'` | `'solo'` | Group filter, seat sizing |
| `wifiSpeed` | number (Mbps) | `150` | Fast Wi-Fi filter (≥100) |
| `noiseLevel` | `'quiet' \| 'moderate' \| 'lively'` | `'quiet'` | Quiet filter |
| `hasPower` | boolean | `true` | Power filter |
| `naturalLighting` | boolean | `true` | Window filter |
| `trafficLevel` | `'low' \| 'moderate' \| 'high'` | `'low'` | Low Traffic filter |
| `pricePerHour` | number (INR) | `250` | Booking charge = pricePerHour × duration |
| `mapX`, `mapY` | number (SVG coords) | `130, 90` | Seat position on the floor map |

**Seat categories:** 6 Window Nooks (S01–S06), 4 Group Tables (G01–G04), 4 Corner Booths (B01–B04), 4 Bar Stools (R01–R04).

**Pre-set unavailable seats:** S03 (reserved), S06 (occupied), G03 (reserved), B03 (occupied), R03 (reserved).

---

### 6.9 `src/data/squad.js` — Example Session

```js
export const exampleSessions = [
  {
    sessionName: 'Study Group Alpha',
    members: [
      { id: 'm1', name: 'Priya',  drinkConfig: { baseId: 'latte',      milkId: 'oat',  sweetnessId: 'medium', syrupIds: ['vanilla'], extraIds: []           }, seatId: 'S01' },
      { id: 'm2', name: 'Arjun',  drinkConfig: { baseId: 'cold-brew',  milkId: 'none', sweetnessId: 'none',   syrupIds: [],          extraIds: ['extra-shot'] }, seatId: 'S02' },
      { id: 'm3', name: 'Kavya',  drinkConfig: { baseId: 'matcha',     milkId: 'oat',  sweetnessId: 'light',  syrupIds: [],          extraIds: []           }, seatId: null  },
    ],
    splitMode: 'order',
    customAmounts: {},
  },
]
```

This is the only joinable session. `joinSession("Study Group Alpha")` matches this entry (case-insensitive) and loads it into global state.

---

### 6.10 `src/components/Navbar/Navbar.jsx`

```jsx
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const isHome   = pathname === '/'
  const navClass = `navbar ${isHome ? 'navbar--overlay' : 'navbar--solid'}`
  ...
}
```

**`useLocation()`** — A React Router hook that returns the current URL location. `pathname` is the URL path, e.g. `'/'` or `'/space'`.

**`isHome`** — On the homepage, the navbar uses `navbar--overlay` class (dark espresso bar overlaying the hero). On all other pages it uses `navbar--solid`. Both result in the same espresso background, but the class distinction allows future differentiation.

**Mobile menu:**
```jsx
const [menuOpen, setMenuOpen] = useState(false)

function toggleMenu() { setMenuOpen(prev => !prev) }
function closeMenu()  { setMenuOpen(false) }
```

The mobile menu CSS uses `max-height: 0` when closed and `max-height: 400px` when `navbar__mobile-menu--open` is added. The CSS `transition` on `max-height` creates the slide-down animation.

**NavLink active state:**
```jsx
<NavLink
  to="/space"
  className={({ isActive }) =>
    `navbar__link${isActive ? ' navbar__link--active' : ''}`
  }
>
  SPACE
</NavLink>
```
React Router's `<NavLink>` passes `{ isActive }` to the className function. When the current URL is `/space`, `isActive` is `true` and the active class adds an underline.

---

### 6.11 `src/components/Button/Button.jsx`

```jsx
function Button({ variant = 'primary', as = 'button', to, href, onClick, children, ...rest }) {
  const className = `btn btn--${variant}`

  if (as === 'link' && to) {
    return <Link to={to} className={className} {...rest}>{children}</Link>
  }

  if (as === 'a' && href) {
    return <a href={href} className={className} {...rest}>{children}</a>
  }

  return (
    <button type={rest.type || 'button'} className={className} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}
```

**Three rendering modes:**
- `as="link"` → renders a `<Link>` from React Router (SPA navigation, no page reload).
- `as="a"` → renders a native `<a>` tag (useful for external URLs).
- Default → renders a `<button>` element.

**Three variants (controlled by CSS):** `primary` (espresso fill, cream text), `secondary` (outlined, inverts on hover), `ghost` (text only, underline on hover).

**`...rest`** — Passes through any additional props (like `aria-label`, `type`, `disabled`) to the rendered element.

---

### 6.12 `src/components/FuelBuilder/FuelBuilder.jsx`

```jsx
const DEFAULT_DRAFT = {
  baseId:      drinks[0].id,  // 'espresso'
  milkId:      'none',
  sweetnessId: 'none',
  syrupIds:    [],
  extraIds:    [],
}

export default function FuelBuilder({ confirmedDrink, onConfirm }) {
  const [draft, setDraft]         = useState(confirmedDrink || DEFAULT_DRAFT)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (confirmedDrink) setDraft(confirmedDrink)
  }, [])

  const metrics = calculateDrinkMetrics(draft)
  const base    = drinks.find(d => d.id === draft.baseId) || drinks[0]
  ...
}
```

**`draft`** — The drink currently being built. It is local state; it is not saved to context until "Add to Order" is clicked.

**`metrics = calculateDrinkMetrics(draft)`** — This is **derived state**. It is recalculated on every render from `draft`. No separate state variable for price/caffeine/calories is needed. When `draft` changes, `metrics` automatically updates.

**`useEffect([], [])`** — Runs once on mount to seed the builder from a saved drink if one was passed in. The empty `[]` dependency array means "run only once".

**Toggle functions:**
```jsx
function toggleSyrup(id) {
  setDraft(d => ({
    ...d,
    syrupIds: d.syrupIds.includes(id)
      ? d.syrupIds.filter(s => s !== id)   // remove if already selected
      : [...d.syrupIds, id]                // add if not selected
  }))
}
```
Using the **functional update form** `setDraft(d => ...)` ensures the update always starts from the latest state, not a stale closure value.

**`handleAddToOrder()`:**
```jsx
function handleAddToOrder() {
  onConfirm(draft)         // calls addToCart(draft) in context
  setDraft(DEFAULT_DRAFT)  // reset for next drink
  setConfirmed(true)
  setTimeout(() => setConfirmed(false), 2500)
}
```
After adding, the builder resets so the user can immediately start building a second drink. The confirmation flash message shows for 2.5 seconds.

---

### 6.13 `src/components/DrinkVisual/DrinkVisual.jsx`

This component renders an SVG illustration of the drink that updates live as options are selected.

**ViewBox:** `0 0 240 340`. Glass occupies x 48–192, y 68–300.

**How layers work:**
1. Watercolour wash blobs (background atmosphere, behind glass).
2. Base liquid fill — colour comes from `BASE[draft.baseId].top/mid/bot`.
3. Conditional layers clipped inside the glass:
   - Extra shot → dark layer at the bottom.
   - Milk layer → upper portion with blend edge.
   - Vanilla syrup → cream swirl path.
   - Hazelnut → amber swirl path.
   - Caramel drizzle → thick stroke paths.
   - Ice cubes → array of rectangles (only for cold-brew).
   - Protein powder → scatter dots.
   - Cinnamon → fine dot scatter.
   - Sweetness crystals → polygon shapes at level ≥ 2.
4. Glass overlay (rim, walls, highlights) — rendered on top so the glass looks transparent.
5. Toppings above the rim: whipped cream or oat foam.
6. Drink label text below the glass.

**`<clipPath id="dv-glass-clip">`** — Everything inside `<g clipPath="url(#dv-glass-clip)">` is clipped to the glass shape. Ingredients cannot "spill outside" the glass visually.

---

### 6.14 `src/components/Seat/Seat.jsx`

```jsx
const STATE_STYLES = {
  available:      { fill: '#D1B39C', inner: '#E8CEAA', stroke: '#5A2E12', opacity: 1,    cursor: 'pointer' },
  selected:       { fill: '#7A8C4F', inner: '#9AAF5F', stroke: '#1D0804', opacity: 1,    cursor: 'pointer' },
  reserved:       { fill: '#926347', inner: '#A87A58', stroke: '#6B3A1F', opacity: 0.60, cursor: 'not-allowed' },
  occupied:       { fill: '#2A1208', inner: '#3A1A0A', stroke: '#1D0804', opacity: 0.65, cursor: 'not-allowed' },
  'filtered-out': { fill: '#D4C4A8', inner: '#D4C4A8', stroke: '#C4B090', opacity: 0.20, cursor: 'default' },
}
```

**Visual state determination:**
```jsx
let visualState = availability
if (isSelected)      visualState = 'selected'
else if (isFilteredOut) visualState = 'filtered-out'
```

**Accessibility:**
```jsx
<g role="button" tabIndex={isDisabled || isFilteredOut ? -1 : 0}
   aria-label={`${label} — ${seatType}, ${isSelected ? 'your selection' : availability}`}
   aria-disabled={isDisabled}
   onClick={handleClick}
   onKeyDown={handleKeyDown}>
```
The seat is an SVG `<g>` element with `role="button"`. `tabIndex={0}` makes it keyboard-focusable. Enter and Space keys also trigger the click via `handleKeyDown`.

**Power indicator dot:**
```jsx
{seat.hasPower && visualState !== 'filtered-out' && (
  <circle cx={mapX + r * 0.68} cy={mapY - r * 0.68} r="3.5"
    fill="#7A8C4F" ... />
)}
```
A small olive-coloured dot appears in the top-right of the seat marker when `hasPower === true`.

---

### 6.15 `src/components/SeatDetails/SeatDetails.jsx`

```jsx
export default function SeatDetails({ seat, isCurrentlySelected, onBook, onClose }) {
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [seat?.id])
  ...
}
```

**`useRef`** — Creates a reference to the heading DOM element. When the panel opens, `useEffect` fires and auto-focuses the heading. This is an accessibility improvement — screen readers announce the panel content.

**`useEffect(..., [seat?.id])`** — Re-runs whenever a different seat is opened (the ID changes). This ensures focus moves correctly when the user opens one panel, then opens a different seat without closing first.

**TelemetryMetric rows:**
```jsx
<TelemetryMetric icon="📶" label="Wi-Fi"         value={`${wifiSpeed} Mbps`} />
<TelemetryMetric icon="🔊" label="Noise"         value={noiseLevel} />
<TelemetryMetric icon="⚡" label="Power"         value={hasPower ? 'Available' : 'None'} />
<TelemetryMetric icon="☀"  label="Natural Light" value={naturalLighting ? 'Yes' : 'No'} />
<TelemetryMetric icon="🚶" label="Traffic"       value={trafficLevel} />
<TelemetryMetric icon="₹"  label="Price"         value={`₹${pricePerHour}/hr`} />
```

---

### 6.16 `src/components/SquadMember/SquadMember.jsx`

Each squad member row has its own local state:
```jsx
const [editingName, setEditingName] = useState(false)
const [nameVal,     setNameVal]     = useState(member.name)
const [pickerOpen,  setPickerOpen]  = useState(false)
```

**`editingName`** — When `true`, the name label is replaced with a text input. On blur or Enter, `onUpdateName` is called to save the new name.

**`pickerOpen`** — When `true`, the `SquadDrinkPicker` modal is rendered. When "Save Drink" is clicked in the modal, `handleSaveDrink` calls `onUpdateDrink(member.id, drinkConfig)` and closes the modal.

**Initials avatar:**
```jsx
const initials = member.name
  .split(' ')
  .map(w => w[0] || '')
  .join('')
  .toUpperCase()
  .slice(0, 2)
```
"Priya Sharma" → `['P','S']` → `'PS'`. Single name "Priya" → `['P']` → `'P'`.

---

### 6.17 `src/components/SquadDrinkPicker/SquadDrinkPicker.jsx`

```jsx
export default function SquadDrinkPicker({ memberName, initialConfig, onSave, onCancel }) {
  const [draft, setDraft] = useState(initialConfig || DEFAULT_CONFIG)
  const metrics = calculateDrinkMetrics(draft)
  ...
  return (
    <div className="sdp-overlay" role="dialog" aria-modal="true">
      <div className="sdp-modal">
        ...
        <Button variant="primary" onClick={() => onSave(draft)}>Save Drink</Button>
        <Button variant="ghost"   onClick={onCancel}>Cancel</Button>
      </div>
    </div>
  )
}
```

**Key design — draft is LOCAL to this modal.** Changes here do NOT touch the personal `cart` in context. They do NOT affect any other member's `drinkConfig`. Only when "Save Drink" is clicked does `onSave(draft)` call `updateMemberDrink(memberId, draft)` in the parent, which then updates the squad state in context.

Clicking Cancel simply closes the modal without calling `onSave`, so the member's existing drink is unchanged.

---

## PART 7 — REACT CONCEPTS USED IN THIS PROJECT

### 7.1 Functional Components

**Simple:** A React component is just a JavaScript function that returns JSX (the HTML-like code you see on screen).

**Example in project:**
```jsx
// src/components/TelemetryMetric/TelemetryMetric.jsx
export default function TelemetryMetric({ label, value, icon }) {
  return (
    <div className="telemetry-metric">
      {icon && <span className="telemetry-metric__icon">{icon}</span>}
      <span className="telemetry-metric__label">{label}</span>
      <span className="telemetry-metric__value">{value}</span>
    </div>
  )
}
```

**Viva Q:** What is a functional component? — A JavaScript function that accepts props and returns JSX describing what should appear on screen.

---

### 7.2 JSX

**Simple:** JSX lets you write HTML-like code inside JavaScript. It compiles down to `React.createElement()` calls.

**Example:**
```jsx
<Button as="link" to="/space" variant="primary">BOOK A DESK</Button>
// Compiles to:
React.createElement(Button, { as:'link', to:'/space', variant:'primary' }, 'BOOK A DESK')
```

**Rules:** JSX must have one root element (or use a Fragment `<>...</>`). JavaScript expressions go inside `{}`.

---

### 7.3 Props

**Simple:** Props are the values a parent component passes to a child. They are read-only inside the child.

**Example:**
```jsx
// Parent (SeatDetails.jsx) passes props to TelemetryMetric:
<TelemetryMetric icon="📶" label="Wi-Fi" value={`${wifiSpeed} Mbps`} />

// Child (TelemetryMetric.jsx) receives them:
function TelemetryMetric({ label, value, icon }) { ... }
```

---

### 7.4 `useState`

**Simple:** Lets a component remember a value. When the value changes, the component re-renders.

**Most important examples:**

```jsx
// Space.jsx — 8 state variables
const [activeFilters, setActiveFilters] = useState([])
const [showForm,      setShowForm]      = useState(false)
const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', duration: 1 })

// FuelBuilder.jsx
const [draft, setDraft] = useState(confirmedDrink || DEFAULT_DRAFT)

// Navbar.jsx
const [menuOpen, setMenuOpen] = useState(false)
```

**Viva Q:** Why does React need state instead of just using a regular variable?
A regular variable disappears on every render. State persists across renders and triggers a UI update when it changes.

---

### 7.5 `useEffect`

**Simple:** Runs a side effect after the component renders. Used for things like loading data, timers, or focusing an element.

**Used in this project:**

```jsx
// FuelBuilder.jsx — seed form from saved drink, runs once on mount
useEffect(() => {
  if (confirmedDrink) setDraft(confirmedDrink)
}, [])  // empty array = run once only

// SeatDetails.jsx — auto-focus heading when panel opens
useEffect(() => {
  headingRef.current?.focus()
}, [seat?.id])  // re-runs when a different seat is opened
```

**Viva Q:** What does the empty dependency array `[]` do?
It means "run this effect only once — when the component first mounts". If you omit the array, the effect runs after every render.

---

### 7.6 `useContext` + Context API

**Simple:** A way to share data across many components without passing props through every level.

**Problem it solves (prop drilling):**
Without context, the seat booking data from Space would need to pass through App → Routes → Checkout just to reach the Checkout page — even though App and Routes don't need that data.

**How it works in this project:**
```jsx
// 1. Create the context
const SessionContext = createContext(null)

// 2. Provide it at the root (main.jsx)
<SessionProvider><App /></SessionProvider>

// 3. Any component can consume it
const { cart, addToCart } = useSession()
// useSession() is just: return useContext(SessionContext)
```

---

### 7.7 `useRef`

**Simple:** Gives you a reference to a real DOM element.

**Used in `SeatDetails.jsx`:**
```jsx
const headingRef = useRef(null)
useEffect(() => { headingRef.current?.focus() }, [seat?.id])
// ...
<h2 ref={headingRef} tabIndex={-1}>{label}</h2>
```
When SeatDetails opens, the `<h2>` is automatically focused. Screen readers announce the seat name. This is an accessibility feature.

---

### 7.8 React Router Hooks and Components

```jsx
// useLocation — read current URL
const { pathname } = useLocation()
const isHome = pathname === '/'   // used in Navbar for overlay vs solid mode

// Link — navigate without page reload
<Link to="/squad">START A SQUAD →</Link>

// NavLink — Link that knows if it's active
<NavLink to="/space" className={({ isActive }) =>
  `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
  SPACE
</NavLink>

// Routes + Route — render correct page for current URL
<Routes>
  <Route path="/space" element={<Space />} />
</Routes>
```

---

### 7.9 Conditional Rendering

**Simple:** Show different JSX based on a condition.

**Three patterns used in this project:**

**Pattern 1 — `&&` (render if true):**
```jsx
{showForm && pendingSeat && (
  <div className="booking-overlay">...</div>
)}
```

**Pattern 2 — ternary `? :`:**
```jsx
{editingName ? (
  <input value={nameVal} ... />
) : (
  <button onClick={() => setEditingName(true)}>{member.name}</button>
)}
```

**Pattern 3 — early return:**
```jsx
// Checkout.jsx
if (receipt)       return <ReceiptScreen />
if (!hasAnything)  return <EmptyState />
return <SummaryScreen />
```

---

### 7.10 Lists with `.map()` and `key`

**Simple:** `.map()` turns an array of data into an array of JSX elements. `key` helps React know which item changed when the list updates.

**Example:**
```jsx
{squad.members.map(member => (
  <SquadMember
    key={member.id}      // unique stable key
    member={member}
    onRemove={removeMember}
    onUpdateDrink={updateMemberDrink}
  />
))}
```

`key={member.id}` uses the timestamp-based ID, not the array index. Using array index as key causes bugs when items are reordered or removed.

---

### 7.11 Controlled Components

**Simple:** React controls the input value. Every keystroke updates state, and state drives the displayed value.

```jsx
<input
  id="bf-name"
  name="name"
  type="text"
  value={form.name}                   // controlled: value comes from state
  onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
  placeholder="e.g. Priya Sharma"
/>
```

**Viva Q:** What is the difference between a controlled and uncontrolled input?
Controlled: React state drives the value via `value={}`. Every change updates state via `onChange`. Uncontrolled: the DOM manages its own value; you read it with a ref.

---

### 7.12 Immutable State Updates

**Simple:** Never directly modify state variables. Always create new objects/arrays.

**Wrong:**
```jsx
cart.push(newItem)      // mutates original — React won't detect change
form.name = 'Priya'    // mutates original — no re-render
```

**Right:**
```jsx
setCart([...cart, newItem])                            // new array
setForm(prev => ({ ...prev, name: e.target.value }))  // new object
```

React uses reference equality (`===`) for change detection. Same reference = no re-render.

---

### 7.13 Derived State

**Simple:** Some values can be calculated from state rather than stored in separate state.

```jsx
// FuelBuilder.jsx — metrics recalculate automatically when draft changes
const metrics = calculateDrinkMetrics(draft)
// price, caffeine, calories, protein are NOT stored in useState
// They are freshly computed every render from draft
```

Storing derived values in state creates bugs (stale data) and is unnecessary complexity.

---

## PART 8 — SESSIONCONTEXT AND GLOBAL STATE

### 8.1 Why Global State Is Needed

Consider this without context:
- User books seat S01 on the Space page.
- User navigates to Checkout.
- Checkout needs to know about S01.

**Without context:** Space would need to pass the seat data to `App.jsx`, which passes it through `Routes`, which passes it to `Checkout` — even though App and Routes don't use the seat data. This is called **prop drilling**.

**With context:** Space writes `selectedSeatId` to context. Checkout reads it directly. No intermediate component is involved.

### 8.2 Data Flow: Which Page Writes What

```
Space.jsx
  selectSeat("S01")           → selectedSeatId   → syntaxsip_seat
  saveBookingDetails({...})   → bookingDetails   → syntaxsip_booking

Fuel.jsx / FuelBuilder.jsx
  addToCart(drinkConfig)      → cart             → syntaxsip_cart

Squad.jsx
  createSession("Alpha")      → squad            → syntaxsip_squad
  updateMemberDrink(id, cfg)  → squad.members[i]

Checkout.jsx
  reads: selectedSeatId, bookingDetails, cart, squad  ← all from context
  confirmSession()            → receipt          → syntaxsip_receipt
                                (clears all other state)
```

### 8.3 Personal Cart vs Squad Cart — They Are Completely Separate

| | Personal Cart | Squad Cart |
|---|---|---|
| **State variable** | `cart` (array in context) | `squad.members[i].drinkConfig` |
| **localStorage key** | `syntaxsip_cart` | `syntaxsip_squad` |
| **Updated by** | `addToCart()`, `removeFromCart()`, `updateCartQty()` | `updateMemberDrink()` |
| **Rendered by** | `Fuel.jsx` cart section | `SquadMember.jsx` |
| **Affects the other** | Never | Never |

Calling `addToCart()` never touches `squad`. Calling `updateMemberDrink()` never touches `cart`. This separation is enforced by the code structure.

### 8.4 What Happens on Page Refresh

1. Browser re-runs `main.jsx`.
2. `SessionProvider` mounts. Each `useLocalStorage` call runs its lazy initialiser.
3. `localStorage.getItem('syntaxsip_seat')` returns the saved seat ID.
4. `JSON.parse()` converts it back to a string.
5. All state is restored: seat, booking form, cart, squad.
6. The user sees their session exactly as they left it.

### 8.5 What Happens When localStorage Is Cleared

1. All six keys return `null` from `getItem`.
2. Each `useLocalStorage` returns its `defaultValue`.
3. `selectedSeatId = null`, `cart = []`, `squad = null`, `receipt = null`.
4. All pages show their empty/initial states.
5. No crash — the `try/catch` in `useLocalStorage` handles this gracefully.

### 8.6 `useSession()` — The Custom Hook

```jsx
export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside SessionProvider')
  return ctx
}
```

The `if (!ctx)` check provides a helpful error if someone uses `useSession()` outside the provider. Without this check, the error would be a confusing "Cannot read property of null".

### 8.7 The `value` Object Provided by SessionProvider

```jsx
const value = {
  // Seat
  selectedSeatId, selectSeat, clearSeat, cancelBooking,
  isSeatLocallyBooked, locallyBookedIds,
  // Booking form
  bookingDetails, saveBookingDetails,
  // Cart
  cart, addToCart, removeFromCart, updateCartQty, clearCart,
  // Legacy compat
  confirmedDrink, confirmDrink, clearDrink,
  // Squad
  squad, createSession, joinSession,
  addMember, removeMember, updateMemberName,
  updateMemberDrink, updateMemberSeat,
  setSplitMode, setCustomAmount, clearSquad,
  // Confirm
  confirmSession,
  // Receipt
  receipt, clearReceipt,
}
```

Every component that calls `useSession()` has access to this entire object. They destructure only what they need:
```jsx
const { cart, addToCart } = useSession()
```

---

## PART 9 — COMPLETE FUNCTIONALITY EXPLANATION

### 9.A SPACE — Step by Step

**Step 1: Page loads**
`Space.jsx` imports `seats` from `seats.js` as `allSeats`. It merges static data with locally booked IDs:
```jsx
const seatsWithLocalState = allSeats.map(seat => ({
  ...seat,
  availability: locallyBookedIds.includes(seat.id) ? 'occupied' : seat.availability,
}))
```
If the user booked S01 earlier, this map replaces S01's static `'available'` with `'occupied'`.

**Step 2: Filtering**
```jsx
function applyFilters(filters) {
  if (filters.length === 0) return null
  return allSeats
    .filter(seat => {
      if (seat.availability !== 'available') return false
      if (filters.includes('power')       && !seat.hasPower)              return false
      if (filters.includes('quiet')       && seat.noiseLevel !== 'quiet') return false
      if (filters.includes('fast-wifi')   && seat.wifiSpeed < 100)        return false
      if (filters.includes('window')      && !seat.naturalLighting)       return false
      if (filters.includes('group')       && seat.seatType !== 'group')   return false
      if (filters.includes('low-traffic') && seat.trafficLevel !== 'low') return false
      return true
    })
    .map(s => s.id)
}
```
Returns `null` when no filters are active (show all). Returns an array of matching seat IDs when filters are active. Seats NOT in this array receive `isFilteredOut=true` and become 80% transparent.

**Step 3: Seat click**
- Available seat → `setFocusedSeat(seat)` → `SeatDetails` panel opens.
- Reserved/occupied seat → `handleUnavailableClick` → temporary message for 2.5 seconds.

**Step 4: Booking form**
`handleBook(seat)` → `setPendingSeat(seat)`, resets form fields, `setShowForm(true)`.

The booking modal has two steps: form input step (`showSummary === false`) and review step (`showSummary === true`).

**Step 5: Validation**
```jsx
function handleFormNext(e) {
  e.preventDefault()
  if (!form.name.trim())  { setFormError('Please enter your name.'); return }
  if (!form.phone.trim()) { setFormError('Please enter your phone number.'); return }
  if (!form.date)         { setFormError('Please select a date.'); return }
  if (!form.time)         { setFormError('Please select an arrival time.'); return }
  setFormError('')
  setShowSummary(true)
}
```
`e.preventDefault()` stops the form from submitting and reloading the page.

**Step 6: Confirmation**
```jsx
function handleConfirmBooking() {
  selectSeat(pendingSeat.id)                                 // saves seat ID to context
  saveBookingDetails({ ...form, duration: Number(form.duration) })  // saves form data
  setShowForm(false)
  setPendingSeat(null)
  setShowSummary(false)
}
```
Inside `saveBookingDetails`:
```jsx
function saveBookingDetails(details) {
  setBookingDetails(details)
  if (selectedSeatId && !locallyBookedIds.includes(selectedSeatId)) {
    setLocallyBookedIds([...locallyBookedIds, selectedSeatId])
  }
}
```
The seat ID is added to `locallyBookedIds`, so it appears as occupied on the map.

**Step 7: Session bar**
```jsx
{bookedSeat && bookingDetails && (
  <div className="space-page__session-bar">
    <span>{bookingDetails.name} · {bookedSeat.label} · ...</span>
    <Link to="/checkout">Checkout →</Link>
    <button onClick={cancelBooking}>Cancel Booking</button>
  </div>
)}
```
Shows a fixed bar at the bottom of the screen once a booking is confirmed.

---

### 9.B FUEL — Step by Step

**Step 1: Building a drink**
`draft` starts as `DEFAULT_DRAFT = { baseId: 'espresso', milkId: 'none', sweetnessId: 'none', syrupIds: [], extraIds: [] }`.

Each option button calls a setter:
- Base: `setBase(id)` → `setDraft(d => ({ ...d, baseId: id }))`
- Milk: `setMilk(id)` → single-select
- Sweetness: `setSweetness(id)` → single-select
- Syrups: `toggleSyrup(id)` → multi-select (add or remove from array)
- Extras: `toggleExtra(id)` → multi-select

**Step 2: Live updates**
Every `setDraft` call triggers a re-render. `const metrics = calculateDrinkMetrics(draft)` runs again. `MetricsPanel` and `DrinkVisual` both receive the new values immediately.

**Step 3: Adding to cart**
```jsx
function handleAddToOrder() {
  onConfirm(draft)         // = addToCart(draft) in context
  setDraft(DEFAULT_DRAFT)  // reset for next drink
  setConfirmed(true)
  setTimeout(() => setConfirmed(false), 2500)
}
```
`addToCart(draft)` creates:
```js
{ id: 'latte_1700000000000', drinkConfig: { ... }, quantity: 1 }
```

**Step 4: Cart management (Fuel.jsx)**
- `+` button → `updateCartQty(item.id, item.quantity + 1)`
- `−` button → `updateCartQty(item.id, item.quantity - 1)` (removes if qty reaches 0)
- `✕` button → `removeFromCart(item.id)`
- Clear all → `clearCart()`

---

### 9.C SQUAD — Step by Step

**Step 1: Create a session**
```jsx
createSession("My Study Group")
// Sets squad = { sessionName: 'My Study Group', members: [], splitMode: 'order', customAmounts: {} }
```

**Step 2: Join "Study Group Alpha"**
```jsx
joinSession("Study Group Alpha")
// Finds match in exampleSessions (case-insensitive)
// Sets squad to the full example session with 3 pre-built members
```

**Step 3: Adding members**
```jsx
addMember('New Member')
// Creates { id: Date.now().toString(), name:'New Member', drinkConfig:null, seatId:null }
// Appends to squad.members
```

**Step 4: Assigning drinks (keeping them independent)**
- Clicking "Add Drink" on a `SquadMember` row sets `pickerOpen = true` in that member component.
- `SquadDrinkPicker` modal opens with a LOCAL `draft` state initialised from `member.drinkConfig`.
- User selects options. These only change the local `draft` inside the modal.
- Clicking "Save Drink" calls `onSave(draft)` → parent calls `updateMemberDrink(member.id, draft)` → context updates `squad.members` with only that member changed.
- Clicking "Cancel" closes the modal; `draft` is discarded; member's drink is unchanged.

**Step 5: Bill splitting**
Three modes, all calculated by `calculateSplitAmounts()` in `BillSplitter.jsx`:

- **By Order**: Each member pays `calculateMemberSubtotal(m)` = their drink price + (optional) their seat's hourly rate.
- **Equal**: `Math.floor(total / count)` for each, last member absorbs remainder.
- **Custom**: Each member's amount comes from the number input. Validation shows remaining unallocated amount.

---

### 9.D CHECKOUT — Step by Step

**Step 1: Collecting all data**
```jsx
const { selectedSeatId, bookingDetails, cart, squad, receipt, confirmSession, clearReceipt } = useSession()
```

**Step 2: Calculating totals**
```jsx
const seatCharge = seat ? seat.pricePerHour * hours : 0
const cartTotal  = cart.reduce((sum, item) =>
  sum + calculateDrinkMetrics(item.drinkConfig).price * item.quantity, 0)
const groupTotal = calculateGroupTotal(members)
const finalTotal = isSquad
  ? groupTotal + seatCharge + cartTotal
  : seatCharge + cartTotal
```

**Step 3: Confirm Booking button**
```jsx
<Button variant="primary" onClick={confirmSession}>Confirm Booking</Button>
```
Calls `confirmSession()` in context which:
1. Calls `generateRef()` → `"SS-XK4A2"`.
2. Creates a `receipt` snapshot of all current session data.
3. Saves `receipt` to localStorage.
4. Clears `selectedSeatId`, `bookingDetails`, `cart`, `squad`.
5. Returns the reference string.

**Step 4: Receipt screen**
Once `receipt` is truthy, the `if (receipt)` branch renders the receipt. The receipt is calculated fresh from `receipt.*` data (the snapshot), not from live session state (which is now empty).

**Step 5: Start New Booking**
```jsx
<Button variant="primary" onClick={clearReceipt}>Start New Booking</Button>
```
`clearReceipt()` sets `receipt = null` and `locallyBookedIds = []`, returning everything to empty state.

---

## PART 10 — ALGORITHMS AND CALCULATIONS

### 10.1 Drink Price Formula

```
price = base.basePrice + milk.price + sweetness.price + Σ syrups[i].price + Σ extras[i].price
```

**Worked example — Oat Latte + Caramel + Whipped Cream:**
| Component | Price |
|-----------|-------|
| Latte base | ₹160 |
| Oat Milk | +₹40 |
| No Sugar (sweetness) | +₹0 |
| Caramel syrup | +₹30 |
| Whipped Cream extra | +₹30 |
| **Total** | **₹260** |

**Edge case — null config:** `calculateDrinkMetrics(null)` returns `{ price: 0, caffeine: 0, calories: 0, protein: 0 }`. No crash, no NaN.

---

### 10.2 Caffeine Formula

```
caffeine = base.caffeine + Σ extras[i].caffeine
```

Milk, sweetness, and syrups add 0 caffeine. Only the base and Extra Shot contribute.

**Worked example — Cold Brew + Extra Shot:**
- Cold Brew base: 155mg
- Extra Shot: +64mg
- **Total: 219mg**

---

### 10.3 Calorie Formula

```
calories = base.calories + milk.calories + sweetness.calories + Σ syrups[i].calories + Σ extras[i].calories
```

**Worked example — Matcha + Oat Milk + Medium Sweetness:**
- Matcha base: 40 kcal
- Oat Milk: +45 kcal
- Medium sweetness: +25 kcal
- No syrups, no extras
- **Total: 110 kcal**

---

### 10.4 Seat Charge Formula

```
seatCharge = seat.pricePerHour × bookingDetails.duration
```

**Worked example — Window Nook A, 3 hours:**
- `seat.pricePerHour = 250` (from seats.js)
- `duration = 3`
- **Charge = ₹750**

---

### 10.5 By Order Split

```
member's amount = calculateMemberSubtotal(member)
                = calculateDrinkMetrics(member.drinkConfig).price + (member.seatId ? seat.pricePerHour : 0)
```

**Worked example — Study Group Alpha:**
| Member | Drink | Seat | Total |
|--------|-------|------|-------|
| Priya | Oat Latte+Vanilla = ₹160+₹40+₹30 = ₹230 | S01 ₹250 | ₹480 |
| Arjun | Cold Brew+Extra Shot = ₹180+₹40 = ₹220 | S02 ₹200 | ₹420 |
| Kavya | Oat Matcha = ₹200+₹40 = ₹240 | None | ₹240 |

Group total = 480 + 420 + 240 = **₹1140**

---

### 10.6 Equal Split Algorithm

```
base      = Math.floor(groupTotal / members.length)
remainder = groupTotal - base × members.length
Each member pays `base`, last member pays `base + remainder`
```

**Example — ₹620 among 3:**
- `base = Math.floor(620/3) = Math.floor(206.67) = 206`
- `remainder = 620 − 206×3 = 620 − 618 = 2`
- Member 1: ₹206, Member 2: ₹206, Member 3: ₹208
- **Sum: 206+206+208 = 620 ✓**

**Why Math.floor?** Avoids fractional rupees. The remainder (always ≤ members.length−1) is absorbed by the last member.

**Example — ₹100 among 3:**
- `base = 33`, `remainder = 1`
- Members 1 & 2: ₹33, Member 3: ₹34. **Sum = 100 ✓**

---

### 10.7 Custom Split

```
member's amount = customAmounts[member.id] ?? 0
remaining = groupTotal - Σ customAmounts
```

Validation: if `remaining !== 0`, BillSplitter shows an error message. The user cannot proceed to Checkout in a balanced custom split (the button is not prevented, but the unbalanced amount is clearly shown).

---

### 10.8 Checkout Final Total

```
finalTotal = seatCharge + cartTotal + (isSquad ? groupTotal : 0)
```

**Example — Full session:**
- Seat: Window Nook A × 2hr = ₹500
- Personal drinks: Espresso × 2 = ₹240
- Squad group total: ₹620
- **Final total: 500 + 240 + 620 = ₹1360**

---

### 10.9 Booking Reference Generation

```js
function generateRef() {
  return 'SS-' + Math.random().toString(36).toUpperCase().slice(2, 7)
}
```

**Step by step:**
- `Math.random()` → `0.834729...`
- `.toString(36)` → `"0.u4j8p"` (base-36 uses 0-9 and a-z)
- `.toUpperCase()` → `"0.U4J8P"`
- `.slice(2, 7)` → `"U4J8P"`
- Result: `"SS-U4J8P"`

This is a **frontend-only pseudo-random ID**. In a real system, the server generates a unique guaranteed ID.

---

## PART 11 — ROUTING AND USER JOURNEY

### 11.1 Route Table

| Path | Component | Purpose |
|------|-----------|---------|
| `/` | `Home` | Homepage |
| `/space` | `Space` | Seat map + booking |
| `/fuel` | `Fuel` | Drink builder + cart |
| `/squad` | `Squad` | Group sessions |
| `/checkout` | `Checkout` | Combined bill + receipt |

**There is no `/story` route.**

### 11.2 How Navigation Works

```jsx
// App.jsx registers routes:
<Routes>
  <Route path="/space" element={<Space />} />
</Routes>

// Navbar links:
<NavLink to="/space">SPACE</NavLink>
// OR
<Button as="link" to="/space">BOOK A DESK</Button>
```

When a user clicks a `<Link to="/space">`:
1. React Router intercepts the click.
2. The browser URL changes to `/space`.
3. React Router matches the path and renders `<Space />`.
4. `<Home />` unmounts. `<Space />` mounts.
5. No HTTP request is made to a server.

**SessionContext survives navigation** because it is mounted at the root level (above `<Routes>`). When you navigate from Space to Checkout, the context — and all saved state — is preserved.

### 11.3 Complete User Journey

```
Homepage
  ↓ Click "BOOK A DESK" or "FIND A SEAT →"
Space (/space)
  → Browse floor map
  → Apply filters (optional)
  → Click seat → SeatDetails panel
  → Click "Book this seat"
  → Fill name/phone/date/time/duration
  → Review Booking → Confirm
  → Session bar appears at bottom
  ↓ Click "Checkout →" in session bar

Homepage OR independently:
  ↓ Click "BUILD YOUR SIP"
Fuel (/fuel)
  → Select base → milk → sweetness → syrups → extras
  → Watch live visual + price update
  → Click "Add to Order" → cart item appears
  → Add more drinks (optional)
  ↓ Click "Go to Checkout →" button

Homepage OR independently:
  ↓ Click "START A SQUAD"
Squad (/squad)
  → Type session name → "Create Session"
     OR type "Study Group Alpha" → "Join Session"
  → Add members
  → Click "Add Drink" for each member → SquadDrinkPicker modal
  → Choose split mode in BillSplitter
  ↓ Click "Go to Checkout →" button

Checkout (/checkout)
  → View combined bill (seat + personal drinks + squad)
  → Confirm Booking
  → Receipt screen: booking reference + "PAY AT CAFÉ COUNTER"
  → Click "Start New Booking" → back to empty state
```

---

## PART 12 — DESIGN SYSTEM

### 12.1 CSS Variables (`src/styles/variables.css`)

```css
:root {
  --color-espresso:       #1D0804;   /* darkest — primary backgrounds on dark sections */
  --color-deep-coffee:    #592F1D;   /* Fuel section background */
  --color-roasted-brown:  #734830;   /* borders, wood tones */
  --color-warm-clay:      #926347;   /* labels, secondary text */
  --color-caramel:        #D1B39C;   /* card borders, accents, cream-on-dark text */
  --color-cream:          #E9E6E3;   /* input backgrounds, button text on dark */
  --color-soft-beige:     #F3E9DF;   /* main page background */
  --color-dark-text:      #1D0804;   /* body text */
  --color-accent:         #7A8C4F;   /* olive — only for selected states, focus rings */

  --font-display: "Fredoka", sans-serif;
  --font-body:    "Coffee Morning Sans", sans-serif;

  --size-display-xl: clamp(4rem,   10vw, 9rem);
  --size-display-lg: clamp(2.5rem,  6vw, 5.5rem);
  --size-display-md: clamp(1.75rem, 4vw, 3rem);
  --size-heading:    clamp(1.25rem, 2.5vw, 1.75rem);
  --size-body:       1rem;
  --size-small:      0.875rem;
}
```

**Why CSS variables?** Change `--color-espresso` in one place → updates everywhere. No search-and-replace needed.

**What is `clamp(min, preferred, max)`?** A fluid value. `clamp(2.5rem, 6vw, 5.5rem)` means: minimum 2.5rem on small screens, preferred 6% of viewport width on medium screens, capped at 5.5rem on large screens. This creates smooth type scaling without media queries.

### 12.2 Fonts

**Display font — Fredoka:**
- Loaded from Google Fonts via `<link>` in `index.html`.
- Weight 700, `--font-display` CSS variable.
- Used for: hero headlines, section headings, card titles, metric numbers, booking modal titles.

**Body/UI font — Coffee Morning Sans:**
- Self-hosted via `@font-face` in `variables.css`.
- Files: `CoffeeMorning-Reg.woff` (weight 400), `CoffeeMorning-Bld.woff` (weight 700).
- Used for: navigation links, body copy, descriptions, labels, buttons, prices, inputs.

**WAGHU font file is preserved** at `src/assets/fonts/WAGHU-PersonalUse.otf` but is NOT loaded. The `@font-face` for it was removed.

### 12.3 Global CSS (`src/styles/global.css`)

```css
*,  *::before, *::after { box-sizing: border-box; }
* { margin: 0; padding: 0; }
html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
body {
  background-color: var(--color-soft-beige);
  color: var(--color-dark-text);
  font-family: var(--font-body);
}
```

Box-sizing `border-box` means padding and border are included in an element's total width/height. Without this, adding padding makes elements unexpectedly wider.

### 12.4 Button CSS (3 variants)

```css
.btn { min-height: 44px; padding: 10px 24px; font-family: var(--font-body); font-size: var(--size-small); letter-spacing: 0.1em; text-transform: uppercase; border-radius: var(--radius-sm); }

.btn--primary   { background-color: var(--color-espresso); color: var(--color-cream); }
.btn--secondary { background-color: transparent; border: 1.5px solid currentColor; }
.btn--ghost     { background-color: transparent; border: none; text-decoration: underline; }
```

### 12.5 CSS Naming Convention — BEM

```
.fuel-builder           ← Block
.fuel-builder__controls ← Element (double underscore)
.btn--primary           ← Modifier (double dash)
```

This prevents CSS naming collisions and makes it clear which component a class belongs to.

### 12.6 Layout — CSS Grid and Flexbox

**Grid examples:**
```css
/* Space page — 3 columns: sidebar | map | details panel */
.space-page__layout { display: grid; grid-template-columns: 200px 1fr 0fr; }
/* expands when SeatDetails is open */
.space-page__layout:has(.seat-details) { grid-template-columns: 200px 1fr 320px; }

/* Fuel feature section — full-width 2-column split */
.fuel-feat { display: grid; grid-template-columns: 1fr 1fr; }
```

**`:has()` CSS pseudo-class** — A modern selector that targets a parent when it contains a matching child. When `.seat-details` exists inside `.space-page__layout`, the grid expands its third column.

### 12.7 Responsive Design

Breakpoints used:
- `max-width: 1023px` — Tablet: stacks two-column layouts to single column.
- `max-width: 767px` — Mobile: hides navbar links, shows hamburger; reduces padding; hides some decorative elements.
- `max-width: 479px` — Small mobile: further reduces padding.

**Navbar mobile:**
```css
@media (max-width: 767px) {
  .navbar__links, .navbar__cta { display: none; }
  .navbar__hamburger { display: flex; }
}
```

**Reduced motion:**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
Respects the system preference for reduced motion. All animations and transitions are effectively disabled.

---

## PART 13 — ERROR HANDLING, VALIDATION AND EDGE CASES

### 13.1 Validation That IS Implemented

| Location | What Is Validated | Code |
|----------|------------------|------|
| Space booking form | Name must not be empty | `if (!form.name.trim()) { setFormError('...'); return }` |
| Space booking form | Phone must not be empty | `if (!form.phone.trim()) { setFormError('...'); return }` |
| Space booking form | Date must be selected | `if (!form.date) { setFormError('...'); return }` |
| Space booking form | Time must be selected | `if (!form.time) { setFormError('...'); return }` |
| Space booking form | Date cannot be in the past | `<input type="date" min={today} />` (browser-enforced) |
| BillSplitter | Custom amounts must balance | `remaining = groupTotal - customSum; if (!== 0) show error` |
| Squad addMember | Guard against null squad | `if (!squad) return` |
| calculateDrinkMetrics | Null config | Returns all zeros — no crash |
| useLocalStorage | Corrupt JSON | `try/catch` returns `defaultValue` |
| Space unavailable click | User clicks reserved/occupied | Shows fade-out message, does not open form |

### 13.2 Known Limitations (No Validation)

| Issue | Limitation |
|-------|-----------|
| Phone format | No regex. Any string accepted. |
| Duplicate member names | Allowed. Members use unique timestamp IDs, not names. |
| Empty session name | `createSession("")` creates a session named "My Squad". |
| Quantity at exact 0 | `updateCartQty(id, 0)` removes the item — correct behaviour, no crash. |
| Custom split negative | Entering a negative number is not prevented by the input. |
| Two members added same millisecond | They would get the same `Date.now()` ID. Extremely unlikely. |
| Invalid URL paths | No 404 route. Navigating to `/unknown` renders a blank page (Navbar + Footer only). |
| Session join — arbitrary names | Only "Study Group Alpha" (case-insensitive) loads a pre-built session. Any other name creates a new empty session. |

### 13.3 What Is Frontend Simulation vs Real

| "Feature" | Reality |
|-----------|---------|
| Booking a seat | `selectedSeatId` saved to localStorage. No real reservation system. |
| Reserved seats | Hardcoded in `seats.js` as `availability: 'reserved'`. Not real-time. |
| Booking reference | `Math.random()` frontend ID. Not globally unique. |
| Payment status "UNPAID" | Hardcoded string in JSX. No transaction. |
| "Pay at Café Counter" | Hardcoded display message. |
| "Joining a session" | Matches against hardcoded `exampleSessions` array. No shared server state. |
| "Live telemetry" | Static data in `seats.js`. Not actually live. |

---

## PART 14 — MANUAL TESTING CHECKLIST

Before your evaluation, clear localStorage (DevTools → Application → Local Storage → Right-click → Clear).

| ID | Feature | Steps | Expected Result |
|----|---------|-------|----------------|
| T01 | Homepage navigation | Open `localhost:5173` | Hero with FIND YOUR CORNER shows |
| T02 | Navbar links | Click SPACE in navbar | URL = /space, Space page renders |
| T03 | Navbar active state | Click FUEL | FUEL link shows underline active state |
| T04 | Mobile hamburger | Resize to 375px, click hamburger | Mobile menu slides down |
| T05 | Filter — single | On Space, click Power | Seats without power dim to near-invisible |
| T06 | Filter — multiple | Click Power AND Quiet | Only seats with BOTH features appear bright |
| T07 | Filter — no matches | Click Group + Quiet | "No seats match" EmptyState + Clear button |
| T08 | Filter — clear | Click Clear all | All seats return to normal |
| T09 | Seat click (available) | Click Window Nook A | SeatDetails panel slides in with 6 metrics |
| T10 | Seat click (reserved) | Click Window Nook C (S03) | Fade-out message "Window Nook C is unavailable" |
| T11 | Seat click (occupied) | Click Window Nook F (S06) | Fade-out message shown |
| T12 | Booking form — open | In SeatDetails, click "Book this seat" | Booking modal opens with form |
| T13 | Booking form — validation | Submit empty form | Error message appears, stays on form |
| T14 | Booking form — partial | Fill name only, submit | Error asks for phone |
| T15 | Booking form — review | Fill all fields, click "Review Booking →" | Summary table shows with seat charge |
| T16 | Booking — confirm | Click "Confirm Booking" | Modal closes, session bar appears at bottom |
| T17 | Session bar content | View session bar | Shows name, seat label, date, time, duration, charge |
| T18 | Persistence — booking | Confirm booking then refresh page | Session bar still shows same booking |
| T19 | Cancel booking | Click "Cancel Booking" in session bar | Bar disappears, seat returns to available |
| T20 | Fuel base select | Click Latte | DrinkVisual changes to warm brown tones |
| T21 | Fuel milk select | Click Oat Milk | Milk layer appears in visual; price increases by ₹40 |
| T22 | Fuel syrup toggle | Click Caramel | Caramel drizzle appears; +₹30 to price |
| T23 | Fuel syrup untoggle | Click Caramel again | Drizzle disappears; price decreases |
| T24 | Fuel extra — whip | Click Whipped Cream | Whipped cream renders above glass rim |
| T25 | Fuel metrics live | Select Espresso + Extra Shot | Caffeine shows 128mg (64+64) |
| T26 | Add to cart | Click "Add to Order" | Cart item appears below builder with correct label |
| T27 | Multiple cart items | Add Espresso, then reset + add Latte | Two separate cart items with different labels |
| T28 | Cart quantity | Click + on a cart item | Quantity increases, subtotal updates |
| T29 | Cart quantity to zero | Click − until qty is 1, click again | Item removed from cart |
| T30 | Cart clear all | Click "Clear all" | Cart section disappears |
| T31 | Cart persistence | Add item, refresh page | Cart item still present |
| T32 | Squad — no session | Navigate to /squad | Shows Create / Join panels |
| T33 | Squad create | Type "My Group", click Create | Session view opens, header shows "My Group" |
| T34 | Squad join example | Type "Study Group Alpha", click Join | 3 pre-built members (Priya, Arjun, Kavya) appear |
| T35 | Squad join — case insensitive | Type "study group alpha" | Same result as T34 |
| T36 | Squad join — unknown | Type "Unknown Group" | New empty session named "Unknown Group" created |
| T37 | Add member | Click "+ ADD MEMBER" | New "New Member" row appears |
| T38 | Edit member name | Click the name text | Name becomes input; type, press Enter | Name updates |
| T39 | Member drink picker | Click "Add Drink" for Priya | SquadDrinkPicker modal opens with Priya's config |
| T40 | Save member drink | Select Matcha + Oat Milk, click Save | Modal closes, Priya row shows Matcha drink |
| T41 | Cancel drink picker | Select options, click Cancel | Modal closes, member drink unchanged |
| T42 | Member drinks independent | Edit Priya's drink, then edit Arjun's | Each has their own drink; neither affects the other |
| T43 | Bill split — By Order | Select By Order | Each member shows their own drink price |
| T44 | Bill split — Equal | Select Equal | All members show same amount (last may be +1 for remainder) |
| T45 | Bill split — Custom (balanced) | Enter amounts summing to group total | "Amounts balance ✓" message |
| T46 | Bill split — Custom (unbalanced) | Enter amounts NOT summing to total | Error shows remaining unallocated amount |
| T47 | Squad persistence | Create session + add members, refresh | Session restored with all members |
| T48 | Cart vs Squad separation | Add Espresso to Fuel cart; give Priya a Latte in Squad | Each stays in its correct place |
| T49 | Checkout — empty | Navigate to /checkout before anything | EmptyState with links to Space, Fuel, Squad |
| T50 | Checkout — with seat | After booking, go to Checkout | Seat section shows label, date, charge |
| T51 | Checkout — with drinks | After adding to cart, go to Checkout | Drinks section shows items + subtotal |
| T52 | Checkout — with squad | After creating squad with drinks, go to Checkout | Squad section shows members and split amounts |
| T53 | Checkout — final total | Seat ₹500 + drinks ₹260 | Total shows ₹760 |
| T54 | Confirm booking | Click "Confirm Booking" | Receipt screen appears with SS-XXXXX reference |
| T55 | Receipt content | View receipt | Booking reference, name, seat, drinks, total, UNPAID |
| T56 | Receipt persistence | On receipt screen, refresh | Receipt still shows |
| T57 | Start New Booking | Click "Start New Booking" | Receipt clears, Checkout shows EmptyState |
| T58 | Responsive — Space | Resize to 767px | Filter sidebar stacks above map |
| T59 | Responsive — Fuel | Resize to 767px | Builder controls stack below visual |
| T60 | Responsive — Squad | Resize to 767px | Create/Join panels stack vertically |

---

## PART 15 — LIMITATIONS AND FUTURE SCOPE

### 15.1 What Does NOT Exist

| Feature | Reality |
|---------|---------|
| Backend server | None. No Node.js, Express, Flask, or any server. |
| Database | None. Data lives in JS files or localStorage. |
| Real-time seat availability | None. Two users on different devices see different data. |
| User accounts / login | None. No authentication. |
| Online payment | None. Receipt says "PAY AT CAFÉ COUNTER". |
| Email/SMS confirmation | None. |
| Admin dashboard | None. |
| Server-side validation | None. All validation is client-side only. |
| Shared squad sessions (network) | None. Only "Study Group Alpha" is joinable, from hardcoded data. |

### 15.2 Realistic Future Enhancements

1. **Node.js + Express + MongoDB backend** — Real seat reservation, real user data persisted in a database.
2. **WebSockets or polling** — Real-time seat availability updates across multiple users.
3. **User authentication** — JWT tokens or sessions; login, logout, booking history.
4. **Online payment** — Razorpay or Stripe integration.
5. **Dynamic seat data** — Admin interface to add/edit/remove seats.
6. **Real squad joining** — Generate a session code that another user on another device can enter.
7. **Email/SMS confirmation** — Nodemailer or Twilio sends the booking reference.
8. **Backend validation** — Server rejects invalid or duplicate bookings.

---

## PART 16 — 120+ VIVA QUESTIONS AND ANSWERS

### Section 1: Project Introduction

**Q1. Tell me about your project in one sentence.**
Syntax & Sip is a smart café workspace platform where students and coders can book seats, customise drinks, manage group orders, and split bills — all built as a frontend React application with no backend.

**Q2. What problem does your project solve?**
Most café websites only show a menu and address. My project solves the specific problem of workspace selection — helping students find a seat with the right features (Wi-Fi speed, power, noise level) — along with drink customisation and group bill splitting.

**Q3. Why did you choose a café as the domain?**
Cafés are very relevant to student life. Many students spend hours studying in cafés and face the real problems of choosing the right seat, ordering customised drinks, and splitting bills in a group.

**Q4. Is this a real application deployed online?**
No. This is a frontend-only university project. It runs locally using Vite and simulates all functionality using local data files and localStorage. There is no backend server or database.

**Q5. What are the five pages in your project?**
Homepage (`/`), Space (`/space`), Fuel (`/fuel`), Squad (`/squad`), and Checkout (`/checkout`).

**Q6. Is there a Story page?**
No. The `/story` route was removed. The homepage has an "Our Story" section which is part of `Home.jsx`, not a separate page.

---

### Section 2: Technology Stack

**Q7. What is React?**
React is a JavaScript library from Meta that makes it easy to build interactive user interfaces using reusable components. It uses a virtual DOM to efficiently update only the parts of the page that changed.

**Q8. What is Vite?**
Vite is a build tool and development server. `npm run dev` starts it and provides Hot Module Replacement — changes in source files appear in the browser instantly without a full reload.

**Q9. What is React Router?**
React Router enables client-side navigation in React apps. Without it, navigating between pages would require a full server request and page reload. With it, clicking a Link changes the URL and swaps the rendered component without any network request.

**Q10. Why did you not use Redux or Zustand for state management?**
For this project, React's built-in Context API was sufficient. The project has one global state object and doesn't need the complexity of Redux (actions, reducers, store). Context keeps the code simple and understandable.

**Q11. What is localStorage?**
localStorage is a browser API that stores key-value pairs persistently. Data survives page refreshes and browser restarts. I used it to persist booking data, cart items, and squad sessions across refreshes.

**Q12. What is the difference between localStorage and sessionStorage?**
localStorage persists until explicitly cleared. sessionStorage is cleared when the browser tab is closed. I chose localStorage so users don't lose their session if they accidentally close and reopen the tab.

**Q13. What libraries does your project use?**
Only three: `react`, `react-dom`, and `react-router-dom`. No UI libraries, no charting libraries, no payment libraries.

---

### Section 3: HTML, CSS and JavaScript

**Q14. What is the purpose of `index.html`?**
It is the single HTML file for the entire application. It has a `<div id="root">` where React mounts the app, loads the Fredoka font from Google, and loads `src/main.jsx` as a module.

**Q15. What is `box-sizing: border-box`?**
It makes padding and border included in an element's total width/height. Without it, adding padding to a 200px element makes it wider than 200px, causing layout issues.

**Q16. What is a CSS variable and why did you use them?**
CSS variables (custom properties) are values defined once and reused everywhere. `--color-espresso: #1D0804` can be used as `var(--color-espresso)` in any CSS file. If I need to change the brand colour, I change one line.

**Q17. What is `clamp()` in CSS?**
`clamp(min, preferred, max)` creates a fluid value. `clamp(2.5rem, 6vw, 5.5rem)` scales smoothly between 2.5rem on small screens and 5.5rem on large screens. Used for typography to avoid a fixed font size that looks too big on mobile or too small on desktop.

**Q18. What is CSS Grid? Give an example from your project.**
CSS Grid is a two-dimensional layout system. Example: `.space-page__layout { display: grid; grid-template-columns: 200px 1fr 0fr; }` creates three columns — a fixed sidebar, a flexible map area, and a hidden third column that expands to 320px when SeatDetails is open.

**Q19. What is Flexbox? Where do you use it?**
Flexbox is a one-dimensional layout system. Used in the navbar inner (`display: flex; justify-content: space-between`) to align brand, links, and CTA in one row. Used in hero CTAs (`display: flex; gap: var(--space-md)`) to place two buttons side by side.

**Q20. What are CSS media queries?**
Conditional CSS rules applied at specific screen widths. `@media (max-width: 767px) { .navbar__links { display: none; } }` hides desktop links on mobile.

---

### Section 4: React Fundamentals

**Q21. What is a component?**
A React component is a JavaScript function that returns JSX. It accepts props, manages state, and describes a piece of UI. `function Button({ variant, onClick, children }) { return <button ...>; }` is a component.

**Q22. What is JSX?**
JSX is a syntax extension that lets you write HTML-like code in JavaScript. `<Button variant="primary">BOOK</Button>` is JSX. Vite compiles it to `React.createElement(Button, { variant: 'primary' }, 'BOOK')`.

**Q23. What are props?**
Props are data passed from a parent component to a child. They are read-only inside the child. Example: `<SquadMember member={memberObj} onRemove={removeMember} />` — `member` and `onRemove` are props.

**Q24. What is `useState`?**
A React hook that creates a state variable and its setter. `const [showForm, setShowForm] = useState(false)` creates `showForm` (initially false) and `setShowForm` (function to update it). Calling `setShowForm(true)` triggers a re-render.

**Q25. What happens when you call a state setter?**
React schedules a re-render of the component with the new value. After the re-render, the JSX reflects the updated state.

**Q26. What is `useEffect`?**
A React hook that runs code after a render. Used for side effects (operations that affect things outside the component). The dependency array controls when it re-runs: `[]` = once on mount, `[value]` = when value changes, omitted = every render.

**Q27. What is a React Fragment?**
`<>...</>` is a Fragment. It groups multiple JSX elements without adding an extra DOM element. Used in `App.jsx` to wrap `Navbar + Routes + Footer` without a wrapping div.

**Q28. What is `useContext`?**
A React hook that reads from a Context. `const { cart, addToCart } = useSession()` calls `useContext(SessionContext)` via the custom `useSession` hook.

**Q29. What is `useRef`?**
A hook that creates a mutable reference object. `headingRef.current` points to the actual DOM element. Used in `SeatDetails.jsx` to auto-focus the heading when the panel opens.

**Q30. What is a custom hook?**
A function whose name starts with "use" that internally uses React hooks. `useLocalStorage(key, default)` is a custom hook that uses `useState` and adds localStorage synchronisation. `useSession()` is a custom hook wrapping `useContext`.

---

### Section 5: State, Props, Context

**Q31. What is the difference between state and props?**
State is data a component owns and can change. Props are data received from a parent and are read-only. `form.name` is state in Space.jsx (the component owns it). `member.name` passed to `SquadMember` is a prop (SquadMember reads it but calls a callback to request a change).

**Q32. What is prop drilling and how did you avoid it?**
Prop drilling is passing data through multiple component levels that don't need it, just to reach a deep child. I avoided it using the Context API — the booking data saved in Space is accessible in Checkout directly, without passing through App or Routes.

**Q33. What is the spread operator and why do you use it in state updates?**
The spread operator `...` copies properties from an object or items from an array. `setCart([...cart, newItem])` creates a new array. React uses reference equality — if I mutated the original array with `push`, React would see the same reference and skip re-rendering.

**Q34. What does `setDraft(d => ({ ...d, baseId: id }))` do?**
It uses the functional update form of `setDraft`. The function receives the current draft `d`, spreads all its properties, and replaces only `baseId`. This guarantees the update uses the latest state, not a potentially stale closure value.

**Q35. What is the difference between `null` and `undefined` in your code?**
`null` is intentional — `selectedSeatId = null` means "no seat booked on purpose". `undefined` means a property doesn't exist. The `?? 0` guards handle `undefined` values from ingredient lookups when an ID isn't found.

---

### Section 6: Space and Booking

**Q36. How many seats does the floor map have?**
18 seats: 6 Window Nooks (S01–S06), 4 Group Tables (G01–G04), 4 Corner Booths (B01–B04), 4 Bar Stools (R01–R04).

**Q37. How is the floor map built technically?**
Using SVG (Scalable Vector Graphics). `SeatMap.jsx` renders an `<svg viewBox="0 0 800 600">` with an architectural floor plan drawn entirely in SVG shapes — walls, windows, furniture, counters, plants. Each seat is a separate `<Seat>` component rendered as a clickable SVG `<g>` element.

**Q38. How does the Power filter work?**
`filters.includes('power') && !seat.hasPower → return false`. Seats where `hasPower` is false are excluded from the filtered list. The `&&` means: only apply this check if the Power filter is active.

**Q39. How does the Fast Wi-Fi filter work?**
`filters.includes('fast-wifi') && seat.wifiSpeed < 100 → return false`. Seats with Wi-Fi below 100 Mbps are filtered out. Window Nooks S01–S03, S05 pass (150, 120, 110, 160 Mbps). Bar Stools all fail (45–60 Mbps).

**Q40. What happens when multiple filters are active?**
They are AND conditions. A seat must pass ALL active filter checks to be included. `Power AND Quiet` only shows seats where `hasPower === true` AND `noiseLevel === 'quiet'`.

**Q41. What does `applyFilters` return when no filters are active?**
It returns `null`. In `SeatMap`, `filteredSeatIds={null}` means "show all seats at full opacity". This avoids dimming seats unnecessarily when no filter is selected.

**Q42. How is the booking form validated?**
Four checks in `handleFormNext`: name not empty, phone not empty, date selected, time selected. Each check calls `setFormError('message')` and `return` to exit early. If all pass, `setFormError('')` and `setShowSummary(true)`.

**Q43. How is the seat charge calculated?**
`seat.pricePerHour × Number(form.duration)`. Example: Window Nook E (₹300/hr) × 2 hours = ₹600.

**Q44. What happens after Confirm Booking?**
`selectSeat(pendingSeat.id)` saves the seat ID. `saveBookingDetails({ ...form, duration: Number(form.duration) })` saves the form. The seat ID is added to `locallyBookedIds` so it appears occupied on the map. The session bar appears.

**Q45. How does the session bar get the seat information?**
`const bookedSeat = selectedSeatId ? allSeats.find(s => s.id === selectedSeatId) : null`. It finds the full seat object by looking up `selectedSeatId` in `allSeats`.

---

### Section 7: Fuel and Drink Builder

**Q46. What is the `draft` object?**
`draft` is the drink currently being built in the FuelBuilder. Structure: `{ baseId: 'latte', milkId: 'oat', sweetnessId: 'medium', syrupIds: ['vanilla', 'caramel'], extraIds: ['whip'] }`.

**Q47. How does changing an option update the drink visual instantly?**
Every selection calls a setter like `setBase(id)` which updates `draft` state. React re-renders `FuelBuilder`. `const metrics = calculateDrinkMetrics(draft)` runs again. `<DrinkVisual draft={draft} />` receives the new draft and re-renders its SVG layers.

**Q48. How is milk selection different from syrup selection?**
Milk is single-select: `setDraft(d => ({ ...d, milkId: id }))`. Selecting a new milk replaces the previous one. Syrups are multi-select: `toggleSyrup` adds or removes an ID from `syrupIds` array. Multiple syrups can be active simultaneously.

**Q49. Walk me through calculating the price of Matcha + Almond Milk + Vanilla.**
- Matcha base: ₹200
- Almond Milk: +₹40
- No sweetness: +₹0
- Vanilla syrup: +₹30
- No extras: +₹0
- **Total: ₹270**

**Q50. What does "Add to Order" do to the builder state?**
`onConfirm(draft)` saves the drink to the cart. `setDraft(DEFAULT_DRAFT)` resets the builder to espresso, no milk, no sugar, no syrups, no extras — ready for the next drink.

**Q51. Can a user have multiple different drinks in the cart?**
Yes. Each `addToCart` call creates a new cart item with a unique ID (`baseId + '_' + Date.now()`). The builder resets after each addition, so the user can build a completely different drink next.

**Q52. How does `updateCartQty(itemId, qty)` handle qty = 0?**
```js
if (qty <= 0) { removeFromCart(itemId); return }
```
Quantity 0 removes the item entirely rather than showing a "0 ×" cart row.

---

### Section 8: Squad

**Q53. How is a session created?**
`createSession("My Group")` → `setSquad({ sessionName: 'My Group', members: [], splitMode: 'order', customAmounts: {} })`.

**Q54. How does "Join Session" work?**
`joinSession(name)` does `exampleSessions.find(s => s.sessionName.toLowerCase() === name.toLowerCase())`. If found, it loads the pre-built session. If not found, it calls `createSession(name)` to make a new empty session.

**Q55. What is the only joinable session?**
"Study Group Alpha" (case-insensitive). It has three pre-built members: Priya (Oat Latte + Vanilla), Arjun (Cold Brew + Extra Shot), Kavya (Oat Matcha).

**Q56. How is each member's drink kept independent?**
`updateMemberDrink(memberId, drinkConfig)` uses `.map()` to create a new members array where only the matching member gets a new object with the updated `drinkConfig`. All other member objects are returned unchanged.

**Q57. What happens when "Cancel" is clicked in SquadDrinkPicker?**
The `onCancel` prop calls `setPickerOpen(false)` in `SquadMember`. The modal unmounts. The local `draft` state inside the modal is discarded. The member's `drinkConfig` in context is never updated.

**Q58. What is the maximum number of squad members?**
8. The "+ ADD MEMBER" button is hidden when `squad.members.length >= 8`.

**Q59. How is a member name edited?**
Clicking the name text in `SquadMember` sets `editingName = true`, which switches the display from a `<button>` showing the name to a text `<input>`. On blur or Enter, `onUpdateName(member.id, trimmedName)` calls `updateMemberName` in context.

---

### Section 9: Bill Splitting

**Q60. What are the three split modes?**
"By Order" (`order`): each member pays for their own drink. "Equal" (`equal`): total divided equally. "Custom" (`custom`): user manually enters each member's amount.

**Q61. Walk me through the equal split for ₹500 among 4 members.**
`base = Math.floor(500 / 4) = 125`. `remainder = 500 - 125×4 = 0`. All 4 members pay ₹125. Sum = 500 ✓.

**Q62. Walk me through the equal split for ₹303 among 2 members.**
`base = Math.floor(303 / 2) = 151`. `remainder = 303 - 151×2 = 1`. Member 1: ₹151, Member 2: ₹152. Sum = 303 ✓.

**Q63. What prevents incorrect custom split amounts?**
`BillSplitter` calculates `remaining = groupTotal - Σ customAmounts`. If `remaining !== 0`, an error message shows the unbalanced amount. The user can still navigate to Checkout but the imbalance is clearly visible.

**Q64. What is `calculateMemberSubtotal(member)`?**
`calculateDrinkMetrics(member.drinkConfig).price + (member.seatId ? seat.pricePerHour : 0)`. It adds the member's drink price to their optional seat's hourly rate.

---

### Section 10: Checkout

**Q65. How does Checkout get data from Space, Fuel, and Squad without any direct connection to those pages?**
All three pages write their data to `SessionContext` (global state). Checkout reads from the same context using `useSession()`. Since `SessionProvider` wraps the entire app at the root, all pages share the same state.

**Q66. What are the three rendering states in Checkout?**
1. `if (receipt)` → show Receipt screen (booking confirmed).
2. `if (!hasAnything)` → show EmptyState (nothing booked yet).
3. Otherwise → show Summary screen with Confirm Booking button.

**Q67. What is the booking reference?**
A string like "SS-XK4A2" generated by `generateRef()` using `Math.random().toString(36).toUpperCase().slice(2, 7)`. It is stored in the `receipt` object in localStorage.

**Q68. What happens when "Confirm Booking" is clicked?**
`confirmSession()` creates a `receipt` snapshot of all current session data, saves it to localStorage, then clears `selectedSeatId`, `bookingDetails`, `cart`, and `squad`. The `receipt` is now truthy, so Checkout shows the Receipt screen.

**Q69. What does "Start New Booking" do?**
Calls `clearReceipt()` → `setReceipt(null)` and `setLocallyBookedIds([])`. All state is now empty. Checkout shows the EmptyState. The user can start fresh.

**Q70. Why is the payment status shown as "UNPAID"?**
Because there is no payment processing in this application. The receipt simply displays a hardcoded string "UNPAID" and "Pay at Café Counter". In a real system, this would be updated after a successful payment gateway transaction.

---

### Section 11: Calculations

**Q71. What is the caffeine of Americano + Extra Shot?**
Americano base: 94mg. Extra Shot: +64mg. **Total: 158mg.**

**Q72. What is `calculateDrinkMetrics(null)`?**
Returns `{ price: 0, caffeine: 0, calories: 0, protein: 0 }`. The null guard `if (!drinkConfig) return { ... }` prevents errors when a squad member has no drink assigned yet.

**Q73. What does `?? 0` mean?**
Nullish coalescing. Returns the left side if it is NOT null or undefined, otherwise returns 0. `base.basePrice ?? 0` → if `base` is an empty object `{}`, `base.basePrice` is `undefined`, so `?? 0` returns `0`. This prevents NaN in calculations.

**Q74. Why use `|| {}` when finding ingredients?**
`.find()` returns `undefined` if no match is found. If `base = undefined`, then `base.basePrice` throws `TypeError: Cannot read properties of undefined`. `|| {}` replaces `undefined` with an empty object, so `{}.basePrice` returns `undefined` safely, and `?? 0` converts it to 0.

---

### Section 12: localStorage

**Q75. What are the localStorage keys used in your project?**
`syntaxsip_seat`, `syntaxsip_booking`, `syntaxsip_cart`, `syntaxsip_squad`, `syntaxsip_booked_ids`, `syntaxsip_receipt`. The `syntaxsip_` prefix prevents conflicts with other sites.

**Q76. How does data survive a page refresh?**
On first render, `useState(() => { localStorage.getItem(key) })` reads from localStorage. If data was saved there, the state initialises with that value instead of the default.

**Q77. How is the data saved to localStorage?**
`localStorage.setItem(key, JSON.stringify(newVal))`. `JSON.stringify` converts a JavaScript object to a string because localStorage can only store strings.

**Q78. What happens if `JSON.parse` throws an error?**
The `catch` block in `useLocalStorage` returns `defaultValue` instead. This handles corrupted data (e.g. if someone manually edits localStorage) without crashing the app.

---

### Section 13: Routing

**Q79. How many routes does your project have?**
Five: `/`, `/space`, `/fuel`, `/squad`, `/checkout`. There is no `/story` route.

**Q80. What is the difference between `Link` and `NavLink`?**
Both create client-side navigation without page reload. `NavLink` additionally passes `{ isActive }` to the className function, allowing you to style the link differently when its path matches the current URL. Used in the Navbar for the active underline.

**Q81. What is `useLocation` and where do you use it?**
A React Router hook that returns the current location object including `pathname`. Used in `Navbar.jsx`: `const { pathname } = useLocation()` → `const isHome = pathname === '/'` → applies `navbar--overlay` class on the homepage only.

**Q82. What happens if a user navigates to `/unknown`?**
There is no catch-all route in `App.jsx`. React Router renders nothing for the page content, but `Navbar` and `Footer` still appear (they are outside `Routes`). The user sees an empty content area.

---

### Section 14: Components

**Q83. What is the Button component and what are its three variants?**
A reusable component that renders as `<button>`, `<a>`, or `<Link>` depending on the `as` prop. Variants: `primary` (espresso fill), `secondary` (outlined, inverts on hover), `ghost` (text only, underline).

**Q84. What is EmptyState used for?**
A reusable component that shows an icon, heading, message, and optional action button when there is nothing to display. Used in Space (no matching seats) and Checkout (nothing booked).

**Q85. What is MetricsPanel?**
A component that displays four drink metrics in a row: PRICE (₹), CAFFEINE (mg), CALORIES (kcal), PROTEIN (g). It has `aria-live="polite"` so screen readers announce updates when values change.

**Q86. What is IngredientOption?**
A reusable button component used for all selection chips and cards in FuelBuilder and SquadDrinkPicker. Props: `label`, `description` (optional), `isSelected`, `onClick`, `size` ("chip" or "card"). The `size` prop controls CSS class and whether the description is shown.

**Q87. What is FilterBar?**
A component that renders 6 filter toggle buttons (Power, Quiet, Fast Wi-Fi, Window, Group, Low Traffic). It also shows a "Clear all" button when any filter is active. It calls `onToggleFilter(key)` when clicked and `onClearFilters()` for Clear.

---

### Section 15: CSS and Responsive Design

**Q88. What is the BEM naming convention?**
Block-Element-Modifier. `.fuel-builder` is a block. `.fuel-builder__controls` is an element (double underscore). `.ingredient-option--selected` is a modifier (double dash). It prevents CSS conflicts and makes class names self-describing.

**Q89. How does the navbar change between homepage and other pages?**
`useLocation()` detects the current path. On `/`, the class `navbar--overlay` is applied. On all other paths, `navbar--solid`. Both currently apply the same espresso background, but the separate classes allow future independent styling.

**Q90. What is the `:has()` CSS pseudo-class used for?**
`.space-page__layout:has(.seat-details) { grid-template-columns: 200px 1fr 320px; }`. When `.seat-details` is present inside `.space-page__layout`, the third grid column expands from 0 to 320px. This creates a smooth panel reveal without JavaScript.

**Q91. How is the hero section styled?**
```css
.hero {
  background-image: url('../../assets/hero.png');
  background-size: cover;
  filter: saturate(0.80) contrast(0.92);  /* slightly desaturated and softened */
}
.hero::before {
  content: ''; position: absolute; inset: 0;
  background-color: rgba(59, 53, 53, 0.397);  /* dark overlay */
}
```
The photo has reduced saturation and contrast via CSS filter. The `::before` pseudo-element adds a semi-transparent dark overlay so the cream text is readable.

---

### Section 16: Difficult Follow-ups

**Q92. Why do you use `[...cart, item]` instead of `cart.push(item)`?**
`cart.push(item)` mutates the array in place. The array reference stays the same. React uses `===` reference equality — same reference means no change detected, no re-render. `[...cart, item]` creates a brand new array with a new reference. React detects the change and re-renders.

**Q93. What is a lazy initialiser in `useState`?**
Passing a function to `useState(() => { ... })` instead of a value. The function runs only once, on the first render. Used in `useLocalStorage` to read from localStorage only on mount, not on every re-render.

**Q94. How do you prevent a stale closure bug in state updates?**
Use the functional update form: `setDraft(d => ({ ...d, baseId: id }))` instead of `setDraft({ ...draft, baseId: id })`. The functional form always receives the current state at the time of execution, preventing stale reads from a closure.

**Q95. What is `aria-live="polite"` on MetricsPanel?**
It tells screen readers to announce the updated content after the user finishes their current action. When the drink price changes, the screen reader announces the new price. `polite` waits for a pause; `assertive` interrupts immediately.

**Q96. What is `e.preventDefault()` in `handleFormNext`?**
It prevents the default browser behaviour for form submission — which would cause a full page reload. Without it, the form would submit and navigate away, losing all React state.

**Q97. What does `Date.now().toString()` produce as a member ID?**
A string of the current time in milliseconds, like `"1700000000000"`. It is unique as long as no two members are added in the exact same millisecond.

**Q98. What is `seat?.id` (optional chaining)?**
The `?.` operator safely accesses a property that might be on a null or undefined value. `seat?.id` returns `undefined` if `seat` is null, instead of throwing `TypeError: Cannot read property 'id' of null`.

**Q99. How does the receipt screen know what to display after `cart` and `squad` are cleared?**
`confirmSession()` creates a `receipt` snapshot BEFORE clearing the other state. The snapshot contains its own copy of `cart`, `squad`, `bookingDetails`, and `selectedSeatId`. The receipt screen reads from `receipt.*`, not from the now-empty live state.

**Q100. What would happen if two users on the same computer shared a browser?**
They would see each other's bookings because localStorage is shared across all tabs and sessions of the same origin. This is a known limitation. A real system would use user accounts and server-side storage.

**Q101. Why is the `Story/` folder empty?**
It is an empty directory, likely from a planning phase where a Story page was intended but later removed or merged into the homepage's Our Story section. The directory itself is harmless.

**Q102. What is `font-display: swap` in `@font-face`?**
It tells the browser to use a system fallback font immediately while the custom font loads, then swap to the custom font when it's ready. This prevents invisible text during font loading.

**Q103. Why does `calculateSplitAmounts` accept both `members` and `groupTotal` separately instead of calculating the total internally?**
Separation of concerns. `calculateGroupTotal` is called once in `BillSplitter.jsx` and the result is passed to both the display and to `calculateSplitAmounts`. This avoids recalculating the total unnecessarily.

**Q104. What is `aria-modal="true"` on the booking modal and SquadDrinkPicker?**
It tells screen readers and assistive technology that this is a modal dialog. Combined with `role="dialog"`, it signals that focus should be trapped inside the modal. This is an accessibility attribute.

**Q105. How does `toggleFilter` work?**
```js
setActiveFilters(prev =>
  prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
)
```
If `key` is in the array, remove it. If not, add it. This toggles the filter on and off.

**Q106. What does `Object.values(customAmounts).reduce((a, b) => a + (Number(b) || 0), 0)` do in BillSplitter?**
`Object.values` extracts all values from the `customAmounts` object (all amounts typed by the user). `Number(b)` converts them to numbers. `|| 0` treats NaN (empty input) as 0. `reduce` sums them all to get the total entered so far.

**Q107. What is the purpose of the `confirmedDrink` and `confirmDrink` / `clearDrink` in SessionContext?**
These are marked "Legacy compat" in the code. They were used in an earlier version. Currently, `confirmedDrink` reads the last cart item's config (or null). `confirmDrink` just calls `addToCart`. They are kept for compatibility but are not the primary interface for the Fuel page, which uses `addToCart` directly.

**Q108. What is the `Splatter` component in `DrinkVisual.jsx`?**
It generates deterministic pseudo-random splatter dots around the glass for a watercolour atmosphere effect. It uses a seeded pseudo-random number generator (linear congruential generator) to produce consistent dot positions — the same `seed` always produces the same splatter pattern.

**Q109. Why does `SeatMap.jsx` use `role="img"` on the `<svg>`?**
The floor plan SVG is a complex graphic that is not interactive by itself — the interactive elements are the individual `<Seat>` components inside it. The outer SVG is treated as a static image with `aria-label="Syntax and Sip café floor plan"`.

**Q110. How does the mobile menu animation work without JavaScript?**
```css
.navbar__mobile-menu { overflow: hidden; max-height: 0; transition: max-height 0.25s ease; }
.navbar__mobile-menu--open { max-height: 400px; }
```
The class `navbar__mobile-menu--open` is toggled by React state (`menuOpen`). CSS transitions animate the `max-height` from 0 to 400px, creating the slide effect. `overflow: hidden` hides content when `max-height` is 0.

---

### Section 17: Testing

**Q111. How did you test your project?**
Manual testing by running `npm run dev` and verifying each feature step by step. Testing included each filter combination, form validation, cart operations, squad creation, all three split methods, and the full checkout flow including confirmation and receipt.

**Q112. What would you do differently for automated testing?**
I would add unit tests for `calculateDrinkMetrics` and `calculateSplitAmounts` using Vitest, since these are pure functions with predictable inputs and outputs. I would add integration tests for the booking flow using React Testing Library.

---

### Section 18: Limitations

**Q113. Can two users see each other's booked seats in real time?**
No. localStorage is local to the browser. Two users on different devices have completely separate storage. This is a fundamental limitation of a frontend-only app.

**Q114. Is the booking reference genuinely unique?**
No. It is generated by `Math.random()` on the frontend. Two users could theoretically get the same reference, though it is statistically unlikely for a demo. A real system uses a server-generated ID.

**Q115. What would you add if you had a backend?**
A Node.js + Express server with a MongoDB database. Seats would be stored in the database with real-time availability. Bookings would be saved with a unique server-generated ID. Users could log in and see their booking history. Payments could be processed via Razorpay.

---

### Section 19: React General

**Q116. What is `StrictMode` and what does it do?**
A React development tool that intentionally renders components twice to detect side effects and deprecated patterns. It has no effect in production builds.

**Q117. What is the virtual DOM?**
React's internal representation of the UI. When state changes, React creates a new virtual DOM, diffs it against the previous one, and applies only the minimal required changes to the real DOM.

**Q118. What is a key prop and why must it be stable?**
React uses `key` to identify items in a list across renders. A stable key (like a unique ID) lets React match old and new list items and only update the changed ones. Using array index as a key causes bugs when items are removed or reordered.

**Q119. What is the difference between `==` and `===` in JavaScript?**
`==` performs type coercion (`0 == false` is true). `===` checks both value and type (`0 === false` is false). React state comparisons use `===`. The project consistently uses `===`.

**Q120. What is optional chaining (`?.`)?**
Safely accesses nested properties. `bookingDetails?.duration ?? 1` returns `bookingDetails.duration` if `bookingDetails` exists, otherwise returns 1 without throwing a TypeError.

**Q121. What is destructuring?**
Extracting values from objects or arrays into named variables. `const { cart, addToCart } = useSession()` is object destructuring. `const [value, setValue] = useState(...)` is array destructuring.

**Q122. What is the difference between `.map()`, `.filter()`, and `.reduce()`?**
`.map()` transforms each item and returns a same-length array. `.filter()` removes items and returns a shorter array. `.reduce()` accumulates all items into a single value. All three return new arrays/values without modifying the original.

**Q123. What is event delegation?**
A pattern where a parent element handles events from its children, since events bubble up the DOM. React's synthetic event system uses event delegation internally — all events are attached to the root, not individual elements.

**Q124. What is `e.stopPropagation()` used for in `handleRemoveDrink`?**
```js
function handleRemoveDrink(e) {
  e.stopPropagation()
  onUpdateDrink(member.id, null)
}
```
The "Clear" button is inside a container that may have its own click handler. `stopPropagation` prevents the click from bubbling up to that container's handler.

---

## PART 17 — HOW TO EXPLAIN THE PROJECT

### 17.1 30-Second Introduction

> "My project is Syntax & Sip — a smart café workspace platform built as a frontend React application. It lets users browse a café's interactive floor map, book a seat, customise their drinks using a visual builder, manage group study sessions with bill splitting, and get a full checkout receipt. The entire application runs in the browser using React, React Router, and localStorage — there is no backend server."

---

### 17.2 2-Minute Introduction

> "Syntax & Sip is designed for students and remote workers who use cafés as workspaces. The idea is that an ordinary café website doesn't tell you which seats have fast Wi-Fi or power outlets, and it doesn't let you pre-order a customised drink or split a bill with friends.
>
> My project solves all three problems. On the Space page, there's an interactive SVG floor map showing 18 seats with telemetry — Wi-Fi speed, noise level, power availability. Users apply filters to find the right seat, then fill a booking form to reserve it.
>
> The Fuel page has a full drink builder where every option — base, milk, sweetness, syrups, extras — updates a live price calculation and an SVG glass illustration in real time. Multiple drinks can be added to a personal cart.
>
> The Squad page handles group sessions — adding members, assigning each member a fully customised drink, and calculating the bill using three different split methods: by order, equal, or custom.
>
> Finally, Checkout combines the seat booking, personal drinks, and squad order into one receipt with a booking reference and a Pay at Café Counter instruction.
>
> All state is managed through React Context API and persisted to localStorage. The application is completely frontend-only — no server, no database, no payment gateway."

---

### 17.3 Detailed 5-Minute Explanation

> "Let me walk you through the architecture first, then the features.
>
> **Architecture:** The project is built with React 19, React Router v7, and Vite. The entry point is `main.jsx`, which mounts the app inside a `<BrowserRouter>` and a `<SessionProvider>`. The `SessionProvider` creates a Context that holds all shared state — the booked seat, the drink cart, and the squad session. This state is persisted to localStorage through a custom hook called `useLocalStorage`, so if the user refreshes the page, everything is restored.
>
> **Space page:** The floor map is an SVG rendered by `SeatMap.jsx`. It has 18 seat nodes, each rendered by `Seat.jsx` as an SVG group element with a role of 'button'. `FilterBar` manages 6 filter toggles that use an AND logic — a seat must pass every active filter to remain highlighted. Clicking an available seat opens the `SeatDetails` panel, which shows 6 telemetry metrics via `TelemetryMetric` components. Clicking 'Book this seat' opens a booking modal with form validation. After confirming, the seat ID and form data are saved to `SessionContext` via `selectSeat` and `saveBookingDetails`.
>
> **Fuel page:** The `FuelBuilder` component maintains a local `draft` object representing the drink under construction. Every selection updates `draft` using immutable state updates. `calculateDrinkMetrics(draft)` runs on every render as derived state — recalculating price, caffeine, calories, and protein. `DrinkVisual` renders a layered SVG glass illustration that updates immediately with each selection. Clicking 'Add to Order' calls `addToCart(draft)` from context, which creates a new cart item with a unique timestamp ID and resets the builder.
>
> **Squad page:** Users create or join a session. The only pre-built joinable session is 'Study Group Alpha' in `data/squad.js`. Members are added with `addMember()`. Each member has an independent `drinkConfig`. The `SquadDrinkPicker` modal has its own local draft state — changes are only saved to context when 'Save Drink' is clicked, so members never accidentally affect each other's drinks. Bill splitting is handled by `calculateSplitAmounts` in `calculations.js` with three algorithms: by order, equal with floor rounding, and custom with balance validation.
>
> **Checkout:** Collects `selectedSeatId`, `bookingDetails`, `cart`, and `squad` from context. Calculates `seatCharge + cartTotal + groupTotal`. On 'Confirm Booking', `confirmSession()` creates a receipt snapshot, saves it to localStorage, then clears the live session state. The Checkout page detects that `receipt` is truthy and renders the Receipt screen with a booking reference and the instruction to pay at the café counter."

---

### 17.4 Live Demonstration Script

**Step 1: Homepage (60 seconds)**
- Open `localhost:5173`.
- Scroll slowly through each section.
- Say: "This is the homepage. Each section — Space, Fuel, Squad — previews a core feature. The design uses warm coffee tones, Fredoka for display headings, and Coffee Morning Sans for body text."

**Step 2: Space (2 minutes)**
- Click SPACE in the navbar.
- Click "Quiet" filter → seats dim. Say: "The filter runs `applyFilters(['quiet'])` which checks `seat.noiseLevel !== 'quiet'` and returns a list of matching IDs."
- Click Power → both active. Say: "Multiple filters are AND conditions."
- Clear filters.
- Click Window Nook A. Say: "Clicking an available seat calls `handleSeatClick`, sets `focusedSeat` state, and renders the `SeatDetails` component."
- Show the 6 telemetry metrics.
- Click "Book this seat" → fill the form → "Review Booking" → "Confirm Booking".
- Say: "This calls `selectSeat` and `saveBookingDetails` in the context, which also adds the seat to `locallyBookedIds` so the seat appears occupied on the map."
- Show the session bar at the bottom.

**Step 3: Fuel (90 seconds)**
- Click FUEL.
- Select Latte → watch visual and price update.
- Add Oat Milk (+₹40), Caramel (+₹30). Say: "Each selection calls a setter that updates the `draft` state. `calculateDrinkMetrics(draft)` recalculates everything instantly — this is derived state."
- Click "Add to Order" → cart item appears.
- Change selections → add a second different drink to the cart.
- Show quantity controls.

**Step 4: Squad (2 minutes)**
- Click SQUAD.
- Type "Study Group Alpha" → click Join. Say: "`joinSession` does a case-insensitive search through `exampleSessions` in `data/squad.js`."
- Show 3 pre-built members.
- Click "Add Drink" for Kavya → SquadDrinkPicker modal opens.
- Change a selection → click Save.
- Say: "The modal has its own local `draft` state. Changes only reach the context when Save is clicked. This keeps every member's drink independent."
- Click Equal split in BillSplitter. Explain the floor division.

**Step 5: Checkout (90 seconds)**
- Navigate to /checkout.
- Show all three sections: Seat, Drinks, Squad.
- Show the final total and breakdown.
- Click "Confirm Booking".
- Show the receipt with the SS-XXXXX reference.
- Say: "`confirmSession()` saved a snapshot of everything before clearing the session state. The receipt reads from that snapshot."

**Step 6: Refresh demo (30 seconds)**
- After confirming, refresh the page.
- Say: "The receipt is still showing because `receipt` is stored in `syntaxsip_receipt` in localStorage. It survives a refresh."

---

### 17.5 Answers to Common Professor Questions

**"What exactly did you implement?"**
A five-page React SPA: an interactive SVG café floor map with seat filtering and booking, a live drink customiser with SVG visual feedback, a personal drink cart, a group squad session manager with three bill-split algorithms, and a combined checkout with a receipt.

**"How did you manage state?"**
Using React's Context API. I created a `SessionProvider` that wraps the entire app. All cross-page state — seat booking, drink cart, squad session — lives in this context and is persisted to localStorage through a custom `useLocalStorage` hook.

**"How did you calculate the prices?"**
Pure JavaScript functions in `calculations.js`. Drink price = sum of base price, milk price, sweetness price, all syrup prices, and all extra prices, using `.find()` to look up each ingredient in the data arrays.

**"How did you store data?"**
In the browser's localStorage as JSON strings. The custom `useLocalStorage` hook creates React state variables that automatically sync with localStorage on every update.

**"Why is there no backend?"**
The scope was a frontend college project. Adding a backend would require knowledge of Node.js, Express, MongoDB, authentication, and deployment, which is beyond the intended scope. The frontend simulation demonstrates all the interaction patterns that a backend would support.

**"What would you improve if you had more time?"**
Add a Node.js + Express + MongoDB backend for real seat reservation, user accounts, and email confirmation. Use WebSockets for real-time seat availability across users. Integrate a payment gateway like Razorpay.

---

## PART 18 — IMPORTANT CODE SNIPPETS TO MEMORISE

### Snippet 1: Entry Point Nesting — `src/main.jsx`

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SessionProvider>
        <App />
      </SessionProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

**Why each wrapper is there:** `BrowserRouter` enables URL routing. `SessionProvider` enables global state access. `StrictMode` is a development quality tool.

**Viva Q:** Why is `SessionProvider` inside `BrowserRouter`?
Both need to wrap `App`. Nesting order doesn't matter as long as both are above `App`. `BrowserRouter` is traditionally placed at the outermost level by convention.

---

### Snippet 2: `useLocalStorage` — `src/hooks/useLocalStorage.js`

```jsx
export function useLocalStorage(key, defaultValue) {
  const [value, setValueState] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      if (stored === null) return defaultValue
      return JSON.parse(stored)
    } catch {
      return defaultValue
    }
  })

  function setValue(newVal) {
    setValueState(newVal)
    try {
      if (newVal === null || newVal === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, JSON.stringify(newVal))
      }
    } catch {}
  }

  return [value, setValue]
}
```

**Explain:** `useState(() => {...})` is a lazy initialiser — runs once. It reads from localStorage. `JSON.parse` converts the stored string back to an object. `setValue` updates both React state (triggering re-render) and localStorage (persisting data).

---

### Snippet 3: Drink Price Calculation — `src/context/calculations.js`

```jsx
export function calculateDrinkMetrics(drinkConfig) {
  if (!drinkConfig) return { price: 0, caffeine: 0, calories: 0, protein: 0 }
  const base   = drinks.find(d => d.id === drinkConfig.baseId) || {}
  const milk   = milkOptions.find(m => m.id === drinkConfig.milkId) || {}
  const sweet  = sweetnessOptions.find(s => s.id === drinkConfig.sweetnessId) || {}
  const syrups = (drinkConfig.syrupIds || []).map(id => syrupOptions.find(s => s.id === id) || {})
  const extras = (drinkConfig.extraIds || []).map(id => extraOptions.find(e => e.id === id) || {})
  const sum    = (arr, key) => arr.reduce((acc, item) => acc + (item[key] ?? 0), 0)
  return {
    price:    (base.basePrice ?? 0) + (milk.price ?? 0) + (sweet.price ?? 0) + sum(syrups,'price') + sum(extras,'price'),
    caffeine: (base.caffeine  ?? 0) + sum(extras, 'caffeine'),
    calories: (base.calories  ?? 0) + (milk.calories ?? 0) + (sweet.calories ?? 0) + sum(syrups,'calories') + sum(extras,'calories'),
    protein:  (base.protein   ?? 0) + (milk.protein  ?? 0) + sum(extras, 'protein'),
  }
}
```

**Explain:** Looks up each selected ingredient from the data arrays. Uses `|| {}` to handle missing IDs without crashing. Uses `?? 0` to treat undefined values as 0. The `sum` helper reduces an array of objects by summing one property.

---

### Snippet 4: Filter Logic — `src/pages/Space/Space.jsx`

```jsx
function applyFilters(filters) {
  if (filters.length === 0) return null
  return allSeats
    .filter(seat => {
      if (seat.availability !== 'available') return false
      if (filters.includes('power')       && !seat.hasPower)              return false
      if (filters.includes('quiet')       && seat.noiseLevel !== 'quiet') return false
      if (filters.includes('fast-wifi')   && seat.wifiSpeed < 100)        return false
      if (filters.includes('window')      && !seat.naturalLighting)       return false
      if (filters.includes('group')       && seat.seatType !== 'group')   return false
      if (filters.includes('low-traffic') && seat.trafficLevel !== 'low') return false
      return true
    })
    .map(s => s.id)
}
```

**Explain:** Returns `null` when no filters are active (all seats shown). Each check only applies if that filter is in the `filters` array (`&&`). A seat fails if its attribute doesn't meet the criterion. Returns an array of matching IDs, not full objects.

---

### Snippet 5: Equal Split — `src/context/calculations.js`

```jsx
if (splitMode === 'equal') {
  const base      = Math.floor(groupTotal / members.length)
  const remainder = groupTotal - base * members.length
  return members.reduce((acc, m, i) => {
    acc[m.id] = i === members.length - 1 ? base + remainder : base
    return acc
  }, {})
}
```

**Explain:** `Math.floor` ensures whole number amounts. `remainder` captures the leftover. The last member (index `members.length - 1`) absorbs it. Result: all amounts are integers summing exactly to `groupTotal`.

---

### Snippet 6: Independent Member Drinks — `src/context/SessionContext.jsx`

```jsx
function updateMemberDrink(memberId, drinkConfig) {
  if (!squad) return
  setSquad({
    ...squad,
    members: squad.members.map(m =>
      m.id === memberId ? { ...m, drinkConfig } : m
    ),
  })
}
```

**Explain:** Spread `...squad` copies all squad properties unchanged. `.map()` creates a new members array. Only the member matching `memberId` gets a new object with the updated `drinkConfig`. All other members return as-is. This is how member drinks remain independent.

---

### Snippet 7: `confirmSession` — `src/context/SessionContext.jsx`

```jsx
function confirmSession() {
  const ref = generateRef()
  const newReceipt = {
    ref,
    bookingDetails,
    selectedSeatId,
    cart: [...cart],
    squad: squad ? { ...squad } : null,
    timestamp: new Date().toISOString(),
  }
  setReceipt(newReceipt)   // freeze the session into a snapshot
  setSelectedSeatId(null)
  setBookingDetails(null)
  setCart([])
  setSquad(null)
  return ref
}
```

**Explain:** Generates a reference. Saves a snapshot to `receipt` state (and localStorage). Clears all live session state. The Receipt screen reads from `receipt.*`, which is a stable snapshot even though the live state is now empty.

---

### Snippet 8: Cart Operations — `src/context/SessionContext.jsx`

```jsx
function addToCart(drinkConfig) {
  const item = { id: drinkConfig.baseId + '_' + Date.now(), drinkConfig, quantity: 1 }
  setCart([...cart, item])
}

function removeFromCart(itemId) {
  setCart(cart.filter(item => item.id !== itemId))
}

function updateCartQty(itemId, qty) {
  if (qty <= 0) { removeFromCart(itemId); return }
  setCart(cart.map(item => item.id === itemId ? { ...item, quantity: qty } : item))
}
```

**Explain three array methods:** `.concat` via spread adds an item. `.filter` removes by ID. `.map` updates one item. All return new arrays — required for React to detect the change.

---

### Snippet 9: Navbar Active Detection — `src/components/Navbar/Navbar.jsx`

```jsx
const { pathname } = useLocation()
const isHome   = pathname === '/'
const navClass = `navbar ${isHome ? 'navbar--overlay' : 'navbar--solid'}`
```

**Explain:** `useLocation()` from React Router returns the current URL path. On the homepage, `navbar--overlay` is applied. On all other pages, `navbar--solid`. Both currently produce the same espresso background.

---

### Snippet 10: Button Polymorphism — `src/components/Button/Button.jsx`

```jsx
function Button({ variant = 'primary', as = 'button', to, href, onClick, children, ...rest }) {
  const className = `btn btn--${variant}`
  if (as === 'link' && to)   return <Link to={to} className={className} {...rest}>{children}</Link>
  if (as === 'a'   && href)  return <a href={href} className={className} {...rest}>{children}</a>
  return <button type={rest.type || 'button'} className={className} onClick={onClick} {...rest}>{children}</button>
}
```

**Explain:** One component renders three different HTML elements based on the `as` prop. `as="link"` for SPA navigation. `as="a"` for external links. Default for interactive buttons. The `...rest` spread passes through any additional props.

---

## PART 19 — FINAL QUICK REVISION SHEET

### One-Page Project Summary

| Item | Detail |
|------|--------|
| **Name** | Syntax & Sip |
| **Type** | Frontend-only React SPA |
| **Purpose** | Smart café workspace: seat booking, drink ordering, group bill splitting |
| **Pages** | Home `/`, Space `/space`, Fuel `/fuel`, Squad `/squad`, Checkout `/checkout` |
| **Data** | Static: `seats.js`, `drinks.js`, `ingredients.js`. Dynamic: `localStorage` |
| **Backend** | None |
| **Payment** | None — Pay at Counter |
| **Auth** | None |
| **Build tool** | Vite 8.3.0 |
| **React** | 19.2.8 |
| **Router** | react-router-dom 7.18.4 |

---

### Technology Cheat Sheet

| Technology | Why Used |
|-----------|---------|
| React | Reactive UI, components, hooks |
| React DOM | Mounts React into the HTML div |
| React Router | Client-side navigation between pages |
| Context API | Share state across pages without prop drilling |
| localStorage | Persist data across page refreshes |
| Vite | Fast development server and build tool |
| SVG | Seat map, drink glass illustration, seat markers |
| CSS Variables | Design token system — colours, fonts, spacing |
| `clamp()` | Fluid typography that scales with viewport |
| BEM CSS | Naming convention to prevent CSS conflicts |

---

### Folder Structure Quick Reference

```
src/
  main.jsx         ← Entry point. Wraps app in BrowserRouter + SessionProvider.
  App.jsx          ← Five <Route> definitions. Navbar + Footer outside Routes.
  styles/
    variables.css  ← All CSS custom properties.
    global.css     ← CSS reset and body base.
  hooks/
    useLocalStorage.js  ← useState + localStorage sync.
  context/
    SessionContext.jsx  ← All global state + 20+ action functions.
    calculations.js     ← Pure math functions.
  data/
    seats.js        ← 18 seat objects.
    drinks.js       ← 5 base drink objects.
    ingredients.js  ← milk, sweetness, syrups, extras.
    squad.js        ← 1 example session.
  pages/
    Home/Space/Fuel/Squad/Checkout  ← 5 page components.
  components/
    Navbar, Footer, Button, FilterBar,
    SeatMap, Seat, SeatDetails, TelemetryMetric,
    FuelBuilder, DrinkVisual, MetricsPanel, IngredientOption,
    SquadMember, SquadDrinkPicker, BillSplitter, EmptyState
  assets/
    hero.png, corner.png, sip.jpg, squad.png
    corner-drip.png, sip-drip.png, squad-drip.png
    fonts/CoffeeMorning-Reg.woff, CoffeeMorning-Bld.woff
```

---

### Important State Variables

| Variable | File | Stores |
|----------|------|--------|
| `selectedSeatId` | SessionContext | Booked seat ID (e.g. `'S01'`) |
| `bookingDetails` | SessionContext | `{ name, phone, date, time, duration }` |
| `cart` | SessionContext | Array of `{ id, drinkConfig, quantity }` |
| `squad` | SessionContext | `{ sessionName, members[], splitMode, customAmounts }` |
| `locallyBookedIds` | SessionContext | Array of seat IDs marked occupied in this session |
| `receipt` | SessionContext | Final confirmed booking snapshot |
| `activeFilters` | Space.jsx | Array of active filter keys |
| `showForm` | Space.jsx | Whether booking modal is open |
| `form` | Space.jsx | Booking form field values |
| `draft` | FuelBuilder.jsx | Drink currently being built |
| `pickerOpen` | SquadMember.jsx | Whether SquadDrinkPicker modal is open |

---

### localStorage Keys

| Key | Contains |
|-----|----------|
| `syntaxsip_seat` | `selectedSeatId` |
| `syntaxsip_booking` | `bookingDetails` |
| `syntaxsip_cart` | `cart` array |
| `syntaxsip_squad` | `squad` object |
| `syntaxsip_booked_ids` | `locallyBookedIds` array |
| `syntaxsip_receipt` | `receipt` object |

---

### Important Functions

| Function | File | Does |
|----------|------|------|
| `useLocalStorage(key, default)` | hooks/useLocalStorage.js | useState synced with localStorage |
| `calculateDrinkMetrics(config)` | context/calculations.js | Returns `{ price, caffeine, calories, protein }` |
| `getDrinkLabel(config)` | context/calculations.js | Returns `"Oat Milk Latte + Caramel"` |
| `calculateGroupTotal(members)` | context/calculations.js | Sum of all member subtotals |
| `calculateSplitAmounts(...)` | context/calculations.js | Returns `{ memberId: amount }` map |
| `applyFilters(filters)` | pages/Space/Space.jsx | Returns matching seat IDs or null |
| `generateRef()` | context/SessionContext.jsx | Returns `"SS-XXXXX"` |
| `confirmSession()` | context/SessionContext.jsx | Freezes session to receipt, clears state |
| `addToCart(drinkConfig)` | context/SessionContext.jsx | Adds new cart item |
| `updateMemberDrink(id, config)` | context/SessionContext.jsx | Updates one member's drink |
| `toggleSyrup(id)` | components/FuelBuilder/FuelBuilder.jsx | Adds/removes syrup from draft |
| `handleFormNext(e)` | pages/Space/Space.jsx | Validates booking form |
| `handleConfirmBooking()` | pages/Space/Space.jsx | Saves booking to context |

---

### Important Calculations Reference

| Calculation | Formula |
|-------------|---------|
| Drink price | `base.basePrice + milk.price + sweet.price + Σsyrup.price + Σextra.price` |
| Caffeine | `base.caffeine + Σextra.caffeine` (milk/sweet/syrup add 0) |
| Seat charge | `seat.pricePerHour × bookingDetails.duration` |
| By-order split | `calculateDrinkMetrics(m.drinkConfig).price + optionalSeatCost` |
| Equal split | `Math.floor(total/n)` for each; last gets `+ remainder` |
| Final total | `seatCharge + cartTotal + (isSquad ? groupTotal : 0)` |

---

### React Concepts Used

| Concept | Where |
|---------|-------|
| Functional components | Every `.jsx` file |
| JSX | Every `.jsx` file |
| Props | All component files |
| `useState` | Space.jsx (8 vars), FuelBuilder.jsx, Navbar.jsx, SquadMember.jsx |
| `useEffect` | FuelBuilder.jsx, SeatDetails.jsx |
| `useContext` | Via `useSession()` in every page |
| `useRef` | SeatDetails.jsx (focus management) |
| Custom hooks | `useLocalStorage`, `useSession` |
| Context API | SessionContext.jsx |
| React Router | App.jsx, Navbar.jsx, Footer.jsx, Button.jsx, all pages |
| Conditional rendering | Checkout.jsx (3 screens), Space.jsx (modal), Squad.jsx (2 modes) |
| Lists + keys | Squad members, cart items, filter buttons, seat nodes |
| Controlled inputs | Space booking form, Squad name inputs, BillSplitter custom inputs |
| Immutable state updates | All `setCart`, `setSquad`, `setDraft` calls |
| Derived state | `metrics` in FuelBuilder.jsx, `cartTotal` in Fuel.jsx/Checkout.jsx |

---

### Most Likely 30 Viva Questions (Quick Reference)

1. What is Syntax & Sip?
2. What problem does it solve?
3. What technology stack did you use?
4. What is React and why did you use it?
5. What is React Router?
6. What is the Context API and why did you use it?
7. How does localStorage help in your project?
8. What is a custom hook? Show `useLocalStorage`.
9. What is `useState`? Give an example.
10. What is `useEffect` and where is it used?
11. What is conditional rendering? Show Checkout.
12. How is the seat map built?
13. How do seat filters work?
14. How is the booking form validated?
15. How is the seat charge calculated?
16. How does the drink builder work?
17. How is the drink price calculated? Walk through one example.
18. How does the cart work?
19. How are squad member drinks kept independent?
20. How does equal split work? What about the remainder?
21. How is the booking reference generated?
22. How does Checkout get data from Space, Fuel, and Squad?
23. What is the difference between personal cart and squad drinks?
24. What happens after Confirm Booking?
25. What is the spread operator? Why use it in state updates?
26. What are the limitations?
27. What is `Math.floor`? Why use it for equal split?
28. What does `?? 0` mean?
29. How does data persist after a page refresh?
30. What is a `key` prop and why is it needed?

---

### Common Mistakes to Avoid During Demo

- ❌ Do NOT say "the backend stores..." — there is no backend.
- ❌ Do NOT navigate to `/checkout` before booking anything — it shows the EmptyState.
- ❌ Do NOT forget to clear localStorage before the demo (old testing data may appear).
- ❌ Do NOT try to join a random session name — only "Study Group Alpha" loads pre-built members.
- ❌ Do NOT confuse `/story` (does not exist) with the homepage "Our Story" section (exists in Home.jsx).
- ❌ Do NOT say the project has real-time features — all data is local to the browser.
- ❌ Do NOT confuse cart (`syntaxsip_cart`) and squad drinks (`syntaxsip_squad`).
- ❌ Do NOT say `useSession` is a built-in React hook — it is a custom hook you wrote.
- ❌ Do NOT claim validation covers phone format — only presence is validated.

---

### Day-Before Evaluation Checklist

- [ ] Run `npm run dev` — confirm app starts at `localhost:5173`.
- [ ] Clear localStorage (DevTools → Application → Local Storage → Clear All).
- [ ] Test full flow: book seat → add drinks → join squad → checkout → receipt.
- [ ] Test "Study Group Alpha" join.
- [ ] Test all three split modes — especially Custom with unbalanced amounts.
- [ ] Test adding two different drinks to Fuel cart.
- [ ] Refresh mid-session and confirm state restores.
- [ ] Know the base prices: Espresso ₹120, Latte ₹160, Cold Brew ₹180, Americano ₹130, Matcha ₹200.
- [ ] Know the localStorage keys: `syntaxsip_seat`, `syntaxsip_cart`, `syntaxsip_squad`, etc.
- [ ] Know which files to open: state → `SessionContext.jsx`, calculations → `calculations.js`, routes → `App.jsx`.
- [ ] Know how to explain `useState`, `useEffect`, `useContext`, `useLocalStorage` with actual examples.
- [ ] Practice 30-second, 2-minute, 5-minute introductions aloud.
- [ ] Be ready to say confidently: "This is a frontend simulation — there is no backend."
- [ ] Check mobile responsiveness at 375px width.
- [ ] Confirm receipt screen appears after Confirm Booking.

---

*End of SYNTAX_AND_SIP_COMPLETE_STUDY_GUIDE.md*

*Document based on direct inspection of all source files in the project at `c:\Users\LENOVO\OneDrive\Desktop\syntax and sip\`. Every file name, function name, variable name, component name, and code snippet is taken directly from the actual codebase.*
