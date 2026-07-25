---
name: SVG animateMotion begin offsets
description: Why SVG <animateMotion> should use negative begin values when staggering many looping motion dots
---

# SVG `<animateMotion>` staggering: use negative `begin`, not positive

When staggering many looping elements along paths with `<animateMotion ... repeatCount="indefinite">`, set `begin` to a **negative** offset (e.g. `begin="-1.4s"`), not a positive one.

**Why:** With a positive `begin` delay, the element renders at its own base position (a `<circle>` defaults to `cx=0,cy=0` → the SVG origin / top-left corner) until the animation starts. Multiple delayed elements stack there as a visible stray blob at load. `animateMotion` applies a translate transform relative to the element's base position, so no translate = parked at origin. A negative `begin` means the animation started in the past, so at first paint the element is already partway along its path — never parked at the origin — while still preserving the visual stagger.

**How to apply:** Any time you have 2+ looping motion elements you want offset from each other, flip the delay sign. This surfaced on the ar-razzaq world delivery map (WorldDeliveryMap.tsx) where delivery dots appeared as a square at top-left before their delayed animations began.
