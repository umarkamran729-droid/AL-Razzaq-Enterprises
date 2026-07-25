---
name: ar-razzaq navbar breakpoint
description: Which Tailwind breakpoint the ar-razzaq desktop navbar must switch on, and why.
---

The ar-razzaq desktop navbar (7 links + logo + Request Quote CTA + language switcher) switches to the hamburger menu BELOW `lg` (1024px). Do NOT raise this to `xl` (1280px).

**Why:** Windows/HP laptops commonly run display scaling at 125-150%, so a 1366px or 1920px physical screen reports an effective CSS width well under 1280px. An `xl` breakpoint made real laptops fall into phone/hamburger mode ("acts like a phone"). `lg` covers scaled laptops while still fitting the row.

**How to apply:** Keep the full row fitting at ~960px content width (lg container). Achieve this by scaling down below `xl`: smaller logo, `text-[11px]` links with tight padding, compact CTA, and hide the redundant nav WhatsApp icon below `xl` (the floating WhatsApp button already covers it). French ("Demander un devis") and Dutch ("Offerte aanvragen") strings are the longest, so verify against those, not just English.
