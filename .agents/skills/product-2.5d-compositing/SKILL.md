---
name: product-2.5d-compositing
description: >-
  Composes layered 2.5D floating product interfaces, browser frames, dashboards,
  and cards with CSS 3D perspective, depth shadows, parallax, and motivated
  UI-to-UI transitions. Do NOT activate for flat 2D typography-only scenes or
  FFmpeg rendering tasks.
---

# Product 2.5D Compositing

Create dimensional, cinema-grade UI presentations where layered depth elevates product clarity rather than obscuring it.

## Reusable Workspace Components

- `BrowserFrame` (`src/components/product/BrowserFrame.tsx`) — App/web chrome with specular highlight and elevation shadow.
- `PerspectivePanel` (`src/components/product/PerspectivePanel.tsx`) — CSS 3D `perspective` container (`rotateX`, `rotateY`, `translateZ`) with smooth spring/eased settling.
- `FloatingCard` (`src/components/product/FloatingCard.tsx`) — Clean white or dark elevated card with controlled accent glow.
- `CameraRig` & `ParallaxLayer` (`src/components/camera/CameraRig.tsx`) — Multi-plane camera push/pull and depth separation.

## Composition & Transition Rules

1. **Readability Over Extreme Tilt**: Keep `rotateY` within `[-14deg, 14deg]` and `rotateX` within `[-10deg, 10deg]` during active reading; settle closer to `0deg` when the viewer reads dense metrics.
2. **Motivated Transitions**: Bridge scenes visually (e.g., kinetic headline clears to reveal a rising `BrowserFrame`; an invoice card zooms forward into a full extraction view).
3. **Depth Separation**: Combine a deep ambient mesh backdrop, mid-plane primary UI window, and 1–2 foreground floating callout cards moving at distinct parallax speeds.

## Verification Checklist

- [ ] Perspective tilt never distorts small dashboard labels into unreadability.
- [ ] Layered cards separate clearly via shadow depth and parallax offset.
- [ ] Transitions carry visual motivation rather than arbitrary slides.
