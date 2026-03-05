# Laws of UX — Gestion Velora / ManagerSyndicat Website Audit

An audit of flows, layouts, and copy for the ManagerSyndicat marketing site (Gestion Velora). The site is in `/Users/cno/NewProject`, served at http://localhost:5181.

---

## Scrolling & Mouse Experience (Implemented)

| Enhancement | Principle | Implementation |
|-------------|-----------|----------------|
| **Lenis smooth scroll** | Doherty Threshold, Aesthetic-Usability | `ReactLenis` with `lerp: 0.08`, `duration: 1.2` |
| **Scroll to top on route change** | Jakob's Law, Peak-End Rule | `ScrollToTop` component using `useLenis().scrollTo(0)` on pathname change |
| **Subtle mouse parallax (hero)** | Aesthetic-Usability, Flow | `useMouseParallax` hook, strength 8px, ease 0.06 |
| **Cursor feedback** | Fitts's Law | Base `cursor: pointer` for `a`, `button` in index.css |
| **White background** | Consistency | `bg-white` on App (replaces `bg-waabi-charcoal`) |

---

## 1. Jakob's Law

> Users expect your site to work like the ones they already know.

| Finding | Recommendation |
|---------|----------------|
| Header pattern (logo left, nav right) | ✅ Familiar |
| Hero → sections → CTA → footer | ✅ Standard landing flow |
| **"We built our own path."** (English) | Translate to French: "Nous avons tracé notre propre chemin." |
| **"We're just getting started"** (English) | Translate: "Nous ne faisons que commencer" |

---

## 2. Hick's Law & Choice Overload

| Finding | Recommendation |
|---------|----------------|
| Hero: 2 CTAs | ✅ Good |
| Partners: 6 items (Comptabilité, PAD, etc.) | Clarify intent (modules? features?) or group |
| Value cards: 3 | ✅ Good |
| Footer nav: 4 links | ✅ Good |

---

## 3. Fitts's Law

| Finding | Recommendation |
|---------|----------------|
| CTAs: `px-6 py-3`, pill shape | ✅ Adequate size |
| Nav links: `px-3 py-2` | ✅ Adequate |
| News table row links | Ensure min 44px tap area on mobile |
| "Voir tout" link | Add padding for touch targets |

---

## 4. Law of Proximity & Common Region

| Finding | Recommendation |
|---------|----------------|
| Sections separated by borders | ✅ Clear grouping |
| Stats in row of 3 | ✅ Grouped |
| Value cards in grid | ✅ Grouped |
| Testimonials: 2-column grid | ✅ Grouped |

---

## 5. Serial Position Effect

| Finding | Recommendation |
|---------|----------------|
| Hero first | ✅ Strong |
| Footer CTA last | Consider strengthening end (translate copy, add CTA) |
| News: newest first (Mars 2025) | ✅ Correct order |

---

## 6. Von Restorff Effect

| Finding | Recommendation |
|---------|----------------|
| Primary CTA (Découvrir) darker | ✅ Stands out |
| Testimonial cards: accent border-left | ✅ Stands out |
| Portals CTA section: bg-surface | ✅ Differentiates |

---

## 7. Aesthetic-Usability Effect

| Finding | Recommendation |
|---------|----------------|
| Lora + DM Sans | ✅ Professional |
| Light theme, clean hierarchy | ✅ Polished |
| Lenis + parallax | Enhances perceived quality |

---

## 8. Cognitive Load

| Finding | Recommendation |
|---------|----------------|
| Hero: short value prop | ✅ Low load |
| Partners: 6 labels without context | Add subheading or group by domain |
| Value cards: concise | ✅ Good |

---

## 9. Peak-End Rule

| Finding | Recommendation |
|---------|----------------|
| End: "We're just getting started" + email | Translate and consider stronger CTA |
| Portals CTA before footer | ✅ Good penultimate peak |

---

## 10. Postel's Law

| Finding | Recommendation |
|---------|----------------|
| External links (Espace syndic, copropriétaire) | Ensure `rel="noopener noreferrer"` for security |
| Mailto links | ✅ Liberal in acceptance |

---

## Priority Summary

| Priority | Action |
|----------|--------|
| **Done** | Scroll restoration on route change |
| **Done** | Lenis smooth scroll |
| **Done** | Subtle hero mouse parallax |
| **Done** | Cursor feedback, white bg |
| **Medium** | Translate hero + footer to French |
| **Low** | Ensure 44px touch targets on news/table links |
| **Low** | Add `rel="noopener noreferrer"` to external links |

---

## File References

- **App**: `src/App.tsx` (ReactLenis, ScrollToTop)
- **Hero**: `src/components/HeroSection.tsx` (parallax)
- **Hook**: `src/hooks/useMouseParallax.ts`
- **Styles**: `src/index.css`
- **Pages**: `LandingPage`, `FeaturesPage`, `PricingPage`
- **Layout**: `Header`, `Footer`
