# Via Product Design Skill

## When to use this skill
Any time you design, implement, spec, or review UI for Via's product — screens, components, flows, tokens, or code with visual output.

---

## Step 1 — Fetch before you build

**IMPORTANT:** Before touching any design system token, foundation, or component, fetch live state from Figma. Never rely on memory or cached values.

- Tokens/foundations → `get_variable_defs` on the relevant VOC Foundations node
- Components → `get_design_context` + `get_screenshot` on the VOC Components node
- Cross-check implementation → Via React Design System Storybook

If fetched values conflict with anything in this file, **Figma wins**.

---

## Step 2 — Use the system, don't invent it

- **Component-first.** Check VOC Components before building anything custom.
- **Token-first.** Never hardcode hex, px, or font values — always use VOC tokens.
- **Icon-first.** Use `ui/`, `viacore/`, `navigation/`, `communication/`, `finance/` icon families only.
- **Unsure which component fits?** Ask. State the options you're considering before proceeding.
- **Component missing?** Stop. Confirm the gap, then propose a new component built entirely from VOC tokens — designed to be contributed back to the system.

---

## Step 3 — Design states, not just the happy path

Every interactive component requires: **default · hover · focus · active · disabled · loading · error · empty**

Never ship a design without all states accounted for. Missing states are unfinished work.

---

## Step 4 — Think like a Principal Designer

Before designing any screen or flow, answer:
1. What is the user's job-to-be-done here?
2. What is their context, stress level, and familiarity?
3. What comes before and after this screen?
4. What's the simplest version that solves the problem?

Apply **Nielsen's 10 heuristics** as a review lens. Apply **growth.design cognitive principles** (Hick's Law, Peak-End Rule, Progressive Disclosure, Cognitive Load, etc.) to every user-facing flow. Reference: https://growth.design/case-studies

---

## Step 5 — Look for the creative opportunity

When there's room to delight — a success state, onboarding moment, empty state, transition — **name it and propose it.** Format:

> **Standard:** [the safe, compliant solution]
> **Creative opportunity:** [the elevated version, why it's better for the user, how it stays in-system]
> **To validate:** [open questions]

Creativity must stay within VOC tokens and components. Delight must serve the user, not the designer.

---

## Non-negotiables

- WCAG AA contrast minimum on all text. AAA for core flows.
- Keyboard operable. Screen reader compatible. 44px touch targets.
- Errors explain the problem and offer a next step. Never "Something went wrong."
- Empty states have context, direction, and a CTA.
- No arbitrary spacing. 4px grid only.

---

## Sources of truth

| What | Where |
|---|---|
| **Full DS reference (tokens, components, APIs, rules)** | `references/VIA-DESIGN-REFERENCE.md` ← **read this before building anything** |
| VOC Foundations (tokens, icons) | https://www.figma.com/design/ZRUmX5zdxYWyBahfF5GviB/VOC-Foundations |
| VOC Components | https://www.figma.com/design/nkeDQGJFrloWBBmsM18NvT/VOC-Components-Pub |
| Via React Design System Storybook | https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/ |
| growth.design (product psychology) | https://growth.design/case-studies |
| Nielsen Norman Group | https://www.nngroup.com |
