# UI Microinteraction Choreography Reference

## 1. Natural Cursor Movement (`AnimatedCursor`)
- **Pathing**: Move between waypoints using smooth easing (`EASE_IN_OUT_QUART` or `EASE_OUT_EXPO`), never constant-velocity linear jumps.
- **Pacing**:
  1. Travel to target (`18–26` frames).
  2. Hover settle (`6–10` frames) while target button shifts background/border glow.
  3. Click press (`4` frames scale dip `1.0 -> 0.88 -> 1.0`) + expanding ripple ring (`16` frames).
  4. Result feedback (`4–8` frames after click: progress bar, badge flip, toast notification).

## 2. Form, Input & Search Simulation
- Reveal typed characters deterministically via `text.slice(0, visibleChars)` using `interpolate` + blinking caret (`Math.floor(frame / 15) % 2 === 0`).
- Follow input completion with an explicit trigger (Enter highlight or Search button click).

## 3. Approval, Payment & Notification Flows
- **Approval**: Pending pill -> cursor click -> processing spinner/bar -> green/emerald settled badge + toast slide-in from top-right (`SPRING_SNAPPY`).
- **Data Extraction**: Sweeping horizontal/vertical scan gradient (`linear-gradient`) across an invoice or email card, popping structured field pills (`Vendor`, `Amount`, `Due Date`) sequentially (`3–5` frame stagger).

## 4. Scroll & List Choreography
- Scroll inner containers smoothly with `translate3d(0, -scrollY, 0)` inside `overflow: hidden` viewports rather than scrolling the outer `BrowserFrame`.
