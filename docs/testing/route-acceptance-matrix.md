# Frontend Route Acceptance Matrix

Use this matrix for independent frontend acceptance. Run each route at 390 px, 768 px and 1280 px, in light and dark themes, and in all five locales (es, en, fr, it, de). Record the tested commit SHA and evidence before marking a row accepted.

| Route | Content and locale | Responsive | Keyboard and focus | States / interactions |
|---|---|---|---|---|
| `/` | Headline, proposition, cards, authored copy | [ ] | [ ] | [ ] |
| `/feed` | Feed labels, source attribution, preview disclosure | [ ] | [ ] | Loading, filters, empty, fallback, error |
| `/welcome` | Onboarding copy and controls | [ ] | [ ] | Skip, finish, dismiss, replay |
| `/explore` | Categories, cards, empty states | [ ] | [ ] | Filters and links |
| `/learn` | Expert cards and image alternatives | [ ] | [ ] | Navigation |
| `/mentors` | Expert cards and descriptions | [ ] | [ ] | Navigation |
| `/mentors/[slug]` | Detail copy and actions | [ ] | [ ] | Return and primary action |
| `/profile` | Labels, validation, privacy disclosure | [ ] | [ ] | Avatar, save, reload, clear, storage failure |
| `/agent` | Mock-mode disclosure and accessible labels | [ ] | [ ] | Submit, refine, approve preview, reset |
| `/demo` | Demo instructions and disclosures | [ ] | [ ] | Guided navigation |
| `/roadmap` | Phase copy and progress labels | [ ] | [ ] | Checklist and persistence |
| `/sandbox` | Sandbox labels and safety disclosure | [ ] | [ ] | Available controls |

## Shared acceptance

- [ ] Header, language selector and footer are consistent on all routes.
- [ ] Current locale persists after reload and client-side navigation; `html[lang]` matches.
- [ ] Spanish is the first-visit default.
- [ ] No user-generated profile text or original external source title is silently translated.
- [ ] Every control has an accessible name; icon-only controls have an explicit label.
- [ ] Keyboard focus is visible and follows a logical order; skip links reach the main content.
- [ ] Status, loading, success and error messages are announced without moving focus unexpectedly.
- [ ] No page-level horizontal overflow at the three target widths.
- [ ] Contrast is acceptable in light and dark themes.
- [ ] Screenshots and test reports are attached to the issue/PR and tied to the exact candidate SHA.

## Existing evidence

- PR #69 reports Playwright browser checks at 390, 768 and 1280 px, including light/dark screenshots.
- PR #70 reports locale persistence coverage for all five locales on `/welcome` and `/roadmap`, plus profile avatar save/reload.
- These results do not replace the remaining route-by-route acceptance above.
