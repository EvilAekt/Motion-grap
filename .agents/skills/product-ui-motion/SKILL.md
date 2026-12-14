---
name: product-ui-motion
description: >-
  Designs and animates software, web app, mobile app, and dashboard interfaces
  including cards, tables, forms, modals, notifications, payment flows, and natural
  cursor microinteractions. Supports screenshot-based animation and faithful React
  UI reconstruction. Do NOT activate for abstract geometric art or 3D-only scenes
  without product UI.
---

# Product UI Motion Design

Bring software interfaces to life with authentic microinteractions while preserving 100% product fidelity.

## Dual Production Workflows

1. **Workflow A — Screenshot-Based Animation**:
   - Place verified product screenshots in `public/images/` and render via `<Img src={staticFile(...)} />`.
   - Keep text crisp: avoid aggressive Ken Burns zoom/blur that degrades UI readability; use subtle framing pans, highlight callouts, and cursor overlays instead.
2. **Workflow B — React Interface Reconstruction**:
   - Rebuild key screens using `BrowserFrame`, `FloatingCard`, and clean HTML/CSS/SVG tokens from `ProductTheme` (`src/config/product-theme.ts`) so individual rows, charts, buttons, and inputs animate independently.

## Detailed Microinteraction Reference

Read [microinteractions.md](./references/microinteractions.md) before animating cursors, clicks, typing, dropdowns, toggles, approval flows, or payment confirmations.

## Product Accuracy Rules

- Preserve exact labels, hierarchy, and numbers from user-provided Figma designs, screenshots, or copy.
- Never invent fictional buttons, tabs, or features when real product UI assets are supplied.
- Every cursor action must trigger a plausible UI state change (hover highlight -> press dip -> ripple -> status/badge update).

## Verification Checklist

- [ ] UI text remains sharp and legible throughout movement.
- [ ] Cursor path follows natural eased arcs with purposeful pauses before clicks.
- [ ] Zero fabricated UI features when real product assets exist.
