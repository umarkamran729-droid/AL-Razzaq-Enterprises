---
name: ar-razzaq image weight
description: Image assets in artifacts/ar-razzaq must be compressed before shipping
---

# ar-razzaq image weight

Source photos added to `artifacts/ar-razzaq/src/assets/images` (and `public/images`) have historically been shipped raw and oversized (single JPGs up to ~3MB, some 700px-wide files weighing 400KB+). `src/assets` images are bundled by Vite, so oversized ones bloat the client payload directly.

**Rule:** compress any new photo before committing. Baseline that worked well with no visible quality loss:
`magick IN -resize '1600x1600>' -quality 82 -strip -interlace Plane OUT` (only overwrite if the result is smaller).

**Why:** a one-time pass cut `src/assets/images` from 13MB to 3.5MB and `public/images` from 3.4MB to 2.2MB. ImageMagick (`magick`/`convert`) is available in the environment; `sharp` is not installed.

**How to apply:** whenever adding/replacing images in this artifact, run the compress step and confirm the file actually shrank.
