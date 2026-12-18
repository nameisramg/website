---
name: "Ram Portfolio — Editorial Index"
description: "A minimalist, typography-led editorial design system for Ram's personal software developer portfolio, built around generous whitespace, crisp ink contrast, and tabular metadata."
---

## Overview

This design system powers a personal portfolio website for **Ram**, a software developer. Inspired by the calm, index-style clarity of minimalist personal sites, it pairs **Minimalism** with an **Editorial** sensibility: generous negative space, a single focused reading column, subtle hairline dividers, and restrained typography that lets projects, work history, and writing speak without visual clutter.

The default polarity is **light mode** (warm paper-white canvas with deep charcoal ink), with a calibrated **dark mode** counterpart for low-light reading.

## Colors

The palette pairs a deep slate-indigo primary (`#0E3566`) for interactive links and active focus states with neutral paper surfaces (`#FAF9FE`) and crisp charcoal text (`#1A1C1F`). Secondary and surface-variant tones carry dates, roles, and tabular download counts quietly without competing with primary titles.

```yaml
colors:
  light:
    primary: "#0E3566"
    on-primary: "#FFFFFF"
    primary-container: "#2B4C7E"
    on-primary-container: "#9EBDF7"
    secondary: "#545F74"
    on-secondary: "#FFFFFF"
    secondary-container: "#D7E3FD"
    on-secondary-container: "#59657B"
    tertiary: "#4B2F00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#694400"
    on-tertiary-container: "#E7B369"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9FE"
    on-background: "#1A1C1F"
    surface: "#FAF9FE"
    surface-dim: "#DAD9DE"
    surface-bright: "#FAF9FE"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F8"
    surface-container: "#EEEDF2"
    surface-container-high: "#E8E7EC"
    surface-container-highest: "#E3E2E7"
    on-surface: "#1A1C1F"
    surface-variant: "#E0E2ED"
    on-surface-variant: "#43474F"
    outline: "#747780"
    outline-variant: "#C3C6D0"
    inverse-surface: "#2F3034"
    inverse-on-surface: "#F1F0F5"
    inverse-primary: "#A9C7FF"
  dark:
    primary: "#A9C7FF"
    on-primary: "#063061"
    primary-container: "#2B4C7E"
    on-primary-container: "#9EBDF7"
    secondary: "#BBC7E0"
    on-secondary: "#263144"
    secondary-container: "#3C475C"
    on-secondary-container: "#AAB5CE"
    tertiary: "#F3BD72"
    on-tertiary: "#452B00"
    tertiary-container: "#694400"
    on-tertiary-container: "#E7B369"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121317"
    on-background: "#E3E2E7"
    surface: "#121317"
    surface-dim: "#121317"
    surface-bright: "#38393D"
    surface-container-lowest: "#0D0E12"
    surface-container-low: "#1A1C1F"
    surface-container: "#1E2023"
    surface-container-high: "#292A2E"
    surface-container-highest: "#333538"
    on-surface: "#E3E2E7"
    surface-variant: "#43474F"
    on-surface-variant: "#C3C6D0"
    outline: "#8D909A"
    outline-variant: "#43474F"
    inverse-surface: "#E3E2E7"
    inverse-on-surface: "#2F3034"
    inverse-primary: "#3F5F92"
```

## Typography

A two-voice technical hierarchy: **JetBrains Mono** brings an unmistakable programming-font aesthetic to the portfolio owner's name, section headings, code snippets, dates, and tabular metrics; **Instrument Sans** handles descriptions, list titles, and interactive labels with crisp Neo-Grotesque legibility.

```yaml
typography:
  display-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "JetBrains Mono"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "JetBrains Mono"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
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
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width Editorial Column** (`640px` max width, centered on desktop with generous outer whitespace) that transitions to a **Fluid Single Column** on mobile with `24px` horizontal safe margins. Every spacing decision follows a strict `4px` base grid.

- **Desktop (`>= 768px`)**: Centered `640px` reading column, `64px` top/bottom breathing room, `48px` between major sections (`Work`, `Software`, `Writing`, `Elsewhere`).
- **Mobile (`< 768px`)**: Full-width fluid column with `24px` side padding, `36px` between major sections, and stacked row metadata where needed so titles never wrap awkwardly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

This system is intentionally **flat and typographic**. Hierarchy comes from scale, ink weight, and whitespace rather than drop shadows or frosted glass.

- **Tonal Hover**: Interactive index rows (`Work`, `Software`, `Writing`, `Elsewhere`) reveal a subtle `surface-container-low` wash on hover, keeping the resting state completely borderless.
- **Hairline Dividers**: Section breaks and list separators use `1px` `outline-variant` rules at low visual weight, never heavy borders.
- **No Drop Shadows or Blur**: Avoid ambient shadows and `backdrop-blur` on cards or headers.

## Shapes

Corners are crisp and understated—just enough softness on hover rows, badges, and buttons to feel modern without looking bubbly.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is quiet and immediate. Hovering a project or essay row gently shifts its background tint and nudges trailing arrow icons, while switching filters or opening a detail drawer settles smoothly without bounce.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, factual, and unhurried. No marketing buzzwords or self-congratulatory adjectives.
- **Capitalisation**: Sentence case for descriptions and dates; clean title case for proper nouns and project names.
- **Numbers & Dates**: Use `tabular-nums` for all year ranges (`2024 – Present`), publish dates (`Jan 2026`), and software usage metrics (`14.2K`, `2.8M`).
- **Links & Actions**: Every row in `Work`, `Software`, `Writing`, and `Elsewhere` reads as a scannable pair: title + concise one-line description on the left, year/metric/handle on the right.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
