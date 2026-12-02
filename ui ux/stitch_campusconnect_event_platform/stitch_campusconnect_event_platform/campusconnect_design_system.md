---
name: "CampusConnect Design System"
description: "A crisp, modern light-mode design system for CampusConnect, a university event discovery and registration platform."
---

## Overview

CampusConnect is a modern campus event discovery and registration platform built for university students. The interface balances academic clarity with energetic campus life: generous whitespace, crisp card boundaries, and a vibrant Violet (`#6D5EF8`) primary accent over a cool Light Slate (`#F8FAFC`) canvas. Typography pairs geometric **Lexend** headings with clean **Instrument Sans** body copy so event details, dates, and registration states scan effortlessly at a glance.

## Colors

The palette anchors on a vibrant **Violet** (`#6D5EF8`) primary brand color for primary actions, active filters, and navigation focus, paired with **Dark Navy** (`#111827`) and **Slate** (`#475569`) typography over a **Light Slate** (`#F8FAFC`) background and pure white (`#FFFFFF`) elevated cards. **Emerald Green** (`#10B981`) and **Coral** (`#F97360`) are reserved strictly for semantic feedback—confirmed registrations, available capacity, and full/closed states—paired with high-contrast tinted containers for accessible text legibility.

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-hover: "#5543DF"
  primary-container: "#F3EEFF"
  on-primary-container: "#2600A1"
  surface: "#F8FAFC"
  surface-card: "#FFFFFF"
  surface-muted: "#F1F5F9"
  on-surface: "#111827"
  on-surface-secondary: "#475569"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  success: "#10B981"
  on-success: "#054232"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  coral: "#F97360"
  on-coral: "#111827"
  coral-container: "#FFF0EE"
  on-coral-container: "#9A2516"
  disabled-bg: "#E2E8F0"
  disabled-text: "#475569"
```

## Typography

CampusConnect uses **Lexend** for headlines and display titles to give campus events an approachable, geometric presence, and **Instrument Sans** for body copy, metadata, badges, and buttons. **Source Code Pro** is available for structured identifiers. All numeric dates, times, and seat counts use `tabular-nums` for clean alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Lexend"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Lexend"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Lexend"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Lexend"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Lexend"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **12-column responsive container** (`max-w-7xl` / `1200px` centered) on desktop with `24px` (`px-6`) horizontal page padding, collapsing to a single-column fluid layout with `16px` (`px-4`) padding on mobile. All spacing strictly follows an **8px grid** (`8px`, `16px`, `24px`, `32px`), with a `4px` half-step reserved only for tight icon-to-label gaps.

```yaml
spacing:
  grid-xs: 4px
  grid-1: 8px
  grid-2: 16px
  grid-3: 24px
  grid-4: 32px
  section: 48px
```

## Elevation & Depth

CampusConnect uses **crisp low-contrast outlines** (`1px solid #E2E8F0`) combined with subtle surface contrast (`#FFFFFF` cards on `#F8FAFC` canvas) and whisper-soft ambient shadows (`0 1px 3px rgba(17, 24, 39, 0.06)`). Interactive cards lift slightly on hover with a gentle border tint rather than heavy drop shadows.

## Shapes

Cards, confirmation panels, and major containers use a **`12px` (`rounded-md`)** border radius. Buttons, search inputs, and form controls use an **`8px` (`rounded`)** border radius. Filter chips, status badges, and user email pills use full pill rounding (`rounded-full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Hover transitions on buttons, filter chips, and event cards complete in `150ms` using `ease-out`, while view or confirmation transitions settle in `220ms`. Nothing loops or animates purely for decoration, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is **clear, student-friendly, and action-oriented**. Headings use sentence case or crisp title case for event names. Action buttons always use specific verb phrases (`View Details →`, `Register Now`, `Go to My Registrations`) rather than vague labels. Dates follow concise campus formatting (`Apr 12, 2025` or `12 Nov`), and seat counts always pair a number with `seats left` for instant scannability.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
