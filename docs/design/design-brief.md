# Climate Tracker — Design Brief

> **This document is law.** Every component, token, animation, and contrast decision must trace back to a rule here. If something isn't covered, add it here before shipping it.

---

## 1. Color Palette

### Base Scale (5 tokens)

| Token | Hex | Role |
|---|---|---|
| `--color-canvas` | `#0A0E14` | React Flow canvas background |
| `--color-surface` | `#111827` | Node card backgrounds (gray-900) |
| `--color-overlay` | `#1E293B` | Elevated surfaces, active/hover states |
| `--color-accent` | `#38BDF8` | Primary interactive — links, handles, selection rings, weather data |
| `--color-muted` | `#94A3B8` | Secondary text, borders, placeholders |

### Semantic Tokens

| Token | Hex | Use |
|---|---|---|
| `--color-danger` | `#F43F5E` | Severe weather alerts, hazardous AQI, parse errors |
| `--color-warning` | `#F59E0B` | Moderate AQI, watch advisories, degraded data |
| `--color-success` | `#34D399` | Good AQI, clear conditions, valid connections |

### Foreground

| Token | Hex | Use |
|---|---|---|
| `--color-text-primary` | `#F1F5F9` | All body copy, labels |
| `--color-text-muted` | `#94A3B8` | Secondary labels, units, timestamps (same as `--color-muted`) |

### Rules
- Never use pure `#000000` or `#FFFFFF`. Ever.
- Never introduce a sixth base color without updating this document.
- All semantic colors are for **state only** — never decoration.
- Data-series colors (charts with multiple lines) use accent + semantic tokens only; do not add palette colors for series differentiation.

---

## 2. Typography

### Pairing

| Role | Family | Weight | Source |
|---|---|---|---|
| Display / Headings | **Syne** | 600, 700 | [fonts.google.com/specimen/Syne](https://fonts.google.com/specimen/Syne) |
| Body / UI labels | **Syne** | 400, 500 | Same family, lighter weight |
| Data values / Mono | **JetBrains Mono** | 400, 500 | [jetbrains.com/lp/mono](https://www.jetbrains.com/lp/mono/) |

**Why Syne:** Geometric grotesque with a slightly angular, technical edge — reads as purposeful and precise without the neutrality fatigue of Inter/Geist. Distinctive at large sizes (node titles, temperature readouts).

**Why JetBrains Mono:** Superior legibility at small sizes for numeric data. Fixed-width digits prevent layout shift when values update. Better than Geist Mono for tabular climate figures (temperature, pressure, AQI index).

### Scale (Tailwind tokens)

```
text-xs   → 11px / 1.5 — unit labels, badge text
text-sm   → 13px / 1.5 — secondary node data, timestamps
text-base → 15px / 1.6 — node body labels
text-lg   → 18px / 1.4 — node section headers
text-2xl  → 24px / 1.2 — primary metric values (mono)
text-4xl  → 36px / 1   — hero metric (temperature °C, AQI index)
```

### Rules
- Metric values (temperature, AQI, UV index, flood stage) always render in `font-mono` (JetBrains Mono).
- Never mix more than two type sizes within a single node card.
- Unit labels (°C, µg/m³, m/s) are always `text-xs text-muted` — they must never compete with the value.

---

## 3. Node Visual Design

### Shared Node Anatomy

```
┌─────────────────────────────────────┐  ← rounded-2xl, surface bg
│ ● NodeType     [Icon]  [Status dot] │  ← header row
│─────────────────────────────────────│  ← border-b border-overlay
│                                     │
│   PRIMARY METRIC (mono, 4xl)        │
│   secondary · secondary · secondary │  ← text-sm text-muted
│                                     │
│  [sparkline or gauge if applicable] │
└─────────────────────────────────────┘
       ◉ source handle (right, mid)
```

- **Border:** `1px solid --color-overlay` at rest; `1px solid --color-accent/40` on hover
- **Shadow:** `0 0 0 1px var(--color-overlay), 0 4px 24px rgba(0,0,0,0.4)` at rest
- **Selection ring:** `0 0 0 2px var(--color-accent)` — replaces shadow, not added to it
- **Width:** 240px fixed. Height: content-driven, min 140px.
- **Padding:** `p-4` (16px) inner, `gap-2` between rows.

### WeatherNode

- **Header accent:** `--color-accent` (#38BDF8) — sky blue matches the weather domain
- **Primary metric:** Current temperature. Format: `−12.4` in `text-4xl font-mono text-accent`
- **Secondary row:** Wind speed · Humidity · Pressure — `text-sm font-mono text-muted`
- **Status dot:** Top-right 8px circle — `success` (clear), `warning` (clouds/rain), `danger` (storm/extreme)
- **Icon:** Lucide `Cloud`, `Sun`, `CloudRain`, `Snowflake` — 16px, `text-muted`, swaps based on `weathercode`
- **Edge handles:** Right-side source handle only. Color: `--color-accent`. Appears on node hover; hidden at rest.
- **No chart inside the node.** Sparklines live in a separate ChartNode that accepts WeatherNode output.

### AQINode

- **Header accent:** Semantic — border-left 3px, color driven by AQI category (`success`/`warning`/`danger`)
- **Primary metric:** AQI index number. `text-4xl font-mono` colored by semantic token (not always accent)
- **Category label:** "Good" / "Moderate" / "Unhealthy" — `text-sm` in matching semantic color
- **Gauge:** Thin horizontal bar beneath metric. 0–500 range. Fill color = semantic token. Height: 3px. `role="meter"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`.
- **Pollutant pills:** PM2.5 · PM10 · O₃ · NO₂ as `text-xs font-mono` in overlay-background pills. Max 4 pills.
- **Edge handles:** Right-side source handle. Color = current semantic token (updates reactively).
- **Never render AQINode with `--color-accent` as primary** — this node's color is always semantic, always meaningful.

### UVNode, AlertNode, FloodNode

Follow WeatherNode structure. Specific token assignments:
- **UVNode primary:** `--color-warning` for UV ≥ 6; `--color-success` for UV < 3
- **AlertNode:** Always `--color-danger` accent. Pulsing status dot (CSS animation only, see §5).
- **FloodNode primary:** `--color-accent`. Stage labels in `text-muted`.

---

## 4. Canvas Aesthetic

### Background
- Color: `--color-canvas` (`#0A0E14`)
- Pattern: React Flow `<Background variant="dots" gap={20} size={1} color="#1E293B" />`
- Do not use lines variant — dots read as quieter and don't compete with edges.

### Edges
- Type: `smoothstep` (not bezier — more readable at orthogonal node layouts)
- Stroke: `--color-accent` at `opacity: 0.35` idle; `opacity: 1.0` on hover/selection
- Width: `2px`
- Animated edges (data flowing): `strokeDasharray="6 3"` with `stroke-dashoffset` CSS animation, `1.5s linear infinite`. Only applied when node has `isLoading: false` and connection is active.
- Error edge (invalid type connection): `--color-danger`, `opacity: 0.7`, no animation.
- **Edge labels:** Never. Use node output type as implicit communication.

### Minimap
- Background: `--color-surface`
- Node fill: `--color-accent` at `opacity: 0.6`
- Mask color: `rgba(10, 14, 20, 0.8)` (canvas color)
- Position: bottom-right, `12px` inset

### Selection State
- Single node selected: selection ring (see §3) + `scale(1.02)` transform, `transition: transform 150ms ease-out`
- Multi-select box: `border: 1.5px dashed --color-accent`, `background: rgba(56, 189, 248, 0.05)`
- Canvas click-to-deselect resets all transforms immediately (no transition on deselect).

### Controls Panel
- Bottom-left. Background: `--color-surface`. Border: `1px solid --color-overlay`.
- Icons: Lucide, 16px, `text-muted`. Hover: `text-primary`.
- Zoom display: `font-mono text-xs text-muted`.

---

## 5. Micro-Interaction Philosophy

### What Animates

| Interaction | Animation | Duration | Easing |
|---|---|---|---|
| Node selection ring | `opacity 0 → 1` | `120ms` | `ease-out` |
| Node hover scale | `scale(1.0 → 1.02)` | `150ms` | `ease-out` |
| Metric value update | Number count-up (react-spring) | `600ms` | `easeInOutCubic` |
| Edge data-flow dash | `stroke-dashoffset` loop | `1500ms` | `linear` |
| AlertNode status dot | `opacity` pulse `0.4 → 1 → 0.4` | `2000ms` | `ease-in-out` (infinite) |
| Node connection drop | Spring settle | `300ms` | `spring(stiffness:200, damping:20)` |
| Error shake | `translateX` ±4px × 3 | `400ms` | `ease-in-out` |
| Toast/notification in | `translateY(8px) → 0` + `opacity` | `200ms` | `ease-out` |

### What Does NOT Animate

- Canvas pan and zoom — always instant. Latency here causes nausea.
- Node drag — position updates are synchronous with pointer. Never interpolate.
- Skeleton loaders — use static opacity, not shimmer (shimmer flickers on reduced-motion).
- Route/page transitions — this is a single-canvas SPA; no page transitions exist.
- Data labels, unit text, status badges — text never animates; only numeric values count-up.

### Reduced Motion

All animations must respect `prefers-reduced-motion: reduce`. Implementation:

```ts
// In a shared hook
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

When `true`: disable count-up (snap to final value), disable dash animation, disable scale transforms. Opacity transitions under 150ms are acceptable.

---

## 6. Accessibility Contrast Ratios

All ratios calculated against `--color-canvas` (#0A0E14, luminance ≈ 0.003) as worst-case background.

| Foreground | Hex | Luminance | Ratio vs Canvas | WCAG AA (4.5:1) | WCAG AA Large (3:1) |
|---|---|---|---|---|---|
| `--color-text-primary` | `#F1F5F9` | 0.880 | **17.5:1** | ✓ Pass | ✓ Pass |
| `--color-accent` | `#38BDF8` | 0.440 | **9.2:1** | ✓ Pass | ✓ Pass |
| `--color-muted` | `#94A3B8` | 0.280 | **6.2:1** | ✓ Pass | ✓ Pass |
| `--color-success` | `#34D399` | 0.320 | **7.0:1** | ✓ Pass | ✓ Pass |
| `--color-warning` | `#F59E0B` | 0.280 | **6.2:1** | ✓ Pass | ✓ Pass |
| `--color-danger` | `#F43F5E` | 0.220 | **5.1:1** | ✓ Pass | ✓ Pass |
| `--color-overlay` (border) | `#1E293B` | 0.014 | 1.3:1 | — | — |

> `--color-overlay` intentionally fails contrast — it is **never used for text or interactive boundaries**. It is surface elevation only.

**On `--color-surface` (#111827, luminance ≈ 0.006):**
- `--color-text-primary`: 16.6:1 ✓
- `--color-muted`: 5.9:1 ✓
- `--color-accent`: 8.75:1 ✓
- All semantic tokens: ≥ 4.5:1 ✓

**Non-text UI components (WCAG 1.4.11, requires 3:1):**
- Node border on hover (accent vs canvas): 9.2:1 ✓
- AQI gauge fill vs surface: all semantic tokens ≥ 5:1 ✓
- Focus ring (accent vs canvas): 9.2:1 ✓
- Edge handles vs canvas: 9.2:1 ✓

### Additional A11y Rules
- Every node must have `aria-label` describing its type and primary output (e.g., `"Weather node: Paris, 12.4°C"`).
- `ariaDescription` field in `NodeDefinition` is required — used in `aria-describedby` for the node card.
- AQI gauge must use `role="meter"` with min/max/now attributes.
- All icon-only buttons in the control panel require `aria-label`.
- Focus must be keyboard-reachable to all nodes via Tab. React Flow's `focusable` prop must remain `true`.
- Color is never the **sole** indicator of state — always pair with text label or icon.

---

## 7. Component Sources

- **Icons:** Lucide React — consistent stroke width (1.5px), 16px default
- **Primitives:** React Aria (all interactive elements: buttons, dialogs, select, sliders)
- **Animation:** `react-spring` for value count-ups; CSS keyframes for looping animations
- **Additional UI patterns:** shadcn/ui (via 21st.dev registry) for toasts, tooltips, command palette — install only, do not modify internals
- **Magic UI:** Bordered beams for AlertNode active state; no other Magic UI patterns (avoid over-animation)

---

*Last updated: 2026-05-22 — research from Muzli, WebAIM, Behance dark weather UI, React Flow docs, 21st.dev registry.*
