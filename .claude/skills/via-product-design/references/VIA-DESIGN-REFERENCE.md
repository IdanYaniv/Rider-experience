# Via Product Design — AI Implementation Reference

> **How to use this document:** This is the single merged decision-making guide for implementing Via UI. Start at the top — rules and workflow come first, technical tokens and component APIs follow. Figma is always the live source of truth; this document is a structured snapshot to guide implementation.

---

## Part 1 — Rules & Workflow

### 1.1 Before You Build Anything

**IMPORTANT:** Before touching any design system token, foundation, or component, fetch live state from Figma. Never rely on memory or cached values.

- Tokens/foundations → `get_variable_defs` on the relevant VOC Foundations node
- Components → `get_design_context` + `get_screenshot` on the VOC Components node
- Cross-check implementation → Via React Design System Storybook

**If fetched values conflict with anything in this document, Figma wins.**

### 1.2 System-First Decision Order

1. **Component-first.** Check VOC Components before building anything custom.
2. **Token-first.** Never hardcode hex, px, or font values — always use VOC tokens.
3. **Icon-first.** Use `ui/`, `viacore/`, `navigation/`, `communication/`, `finance/` icon families only.
4. **Unsure which component fits?** State the options you are considering before proceeding.
5. **Component missing?** Stop. Confirm the gap, then propose a new component built entirely from VOC tokens — designed to be contributed back to the system.

### 1.3 Non-Negotiables

- WCAG AA contrast minimum on all text. AAA for core flows.
- Keyboard operable. Screen reader compatible. 44px touch targets.
- Errors explain the problem and offer a next step. Never "Something went wrong."
- Empty states have context, direction, and a CTA.
- No arbitrary spacing. 4px grid only.

### 1.4 Design All States — Never Just the Happy Path

Every interactive component requires: **default · hover · focus · active · disabled · loading · error · empty**

Missing states are unfinished work.

### 1.5 Think Like a Principal Designer

Before designing any screen or flow, answer:
1. What is the user's job-to-be-done here?
2. What is their context, stress level, and familiarity?
3. What comes before and after this screen?
4. What's the simplest version that solves the problem?

Apply **Nielsen's 10 heuristics** as a review lens. Apply **growth.design cognitive principles** (Hick's Law, Peak-End Rule, Progressive Disclosure, Cognitive Load) to every user-facing flow.

### 1.6 Surfacing Creative Opportunities

When there is room to delight — a success state, onboarding moment, empty state, transition — name it and propose it:

> **Standard:** [the safe, compliant solution]
> **Creative opportunity:** [the elevated version, why it's better for the user, how it stays in-system]
> **To validate:** [open questions]

Creativity must stay within VOC tokens and components. Delight must serve the user, not the designer.

---

## Part 2 — Pre-Handoff / Pre-Ship Checklist

### States & Behavior
- All 8 states designed: default, hover, focus, active, disabled, loading, error, selected
- Transitions and animations specified
- Edge cases documented (empty states, long text, extreme data)

### Design System Compliance
- VOC tokens re-fetched from Figma (no hardcoded values)
- Existing VOC components used where applicable
- Missing components flagged, confirmed, designed to system standards
- Component variants match design system patterns

### Accessibility
- WCAG AA contrast ratios verified (4.5:1 text, 3:1 UI elements)
- Keyboard navigation defined
- Screen reader labels and ARIA specified
- Focus states visible and consistent

### Responsive & Mobile
- Mobile/tablet/desktop breakpoints defined
- Touch targets meet 44x44px minimum
- Responsive behavior documented

### Content
- Copy is clear, actionable, and human
- Error messages are helpful and specific
- Microcopy reviewed for tone and clarity

### User Experience
- Flow makes sense end-to-end (before and after this screen)
- Cognitive load evaluated and minimized
- Emotional arc considered (Peak-End Rule)

### Documentation
- Creative opportunity surfaced and evaluated
- Design decisions and rationale documented
- Edge cases and error scenarios defined

---

## Part 3 — Sources of Truth

| What | Where |
|---|---|
| VOC Foundations (tokens, icons) | https://www.figma.com/design/ZRUmX5zdxYWyBahfF5GviB/VOC-Foundations |
| VOC Components | https://www.figma.com/design/nkeDQGJFrloWBBmsM18NvT/VOC-Components-Pub |
| Via React Design System Storybook | https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/ |
| Repository | https://git.ridewithvia.dev/clex/vocx/via-react-design-system |
| growth.design (product psychology) | https://growth.design/case-studies |
| Nielsen Norman Group | https://www.nngroup.com |

**Package:** `@via/react-design-system` v0.69.2
**Install:** `npm install @via/react-design-system`
**Peer deps:** `react` >= 16 <= 18, `react-dom` >= 16 <= 18

```jsx
import { ViaButton } from '@via/react-design-system';
```

---

## Part 4 — Design Tokens

### 4.1 Color Tokens

```typescript
import { viaColorTokens } from '@via/react-design-system';
```

#### Brand Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `via.regular` | `#00A8E2` | Via brand primary |
| `via.emphasis` | `#009AD9` | Via brand emphasis |

#### Primary / Action Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `action.primary.medium` | `#0069E2` (blue-600) | Primary actions, links |
| `action.primary.strong` | `#0054B4` (blue-800) | Primary hover/emphasis |
| `action.secondary.medium` | `#42474F` (greyscale-850) | Secondary actions |
| `action.secondary.strong` | `#222429` (greyscale-950) | Secondary hover |
| `action.tertiary.medium` | `#6C7380` (greyscale-650) | Tertiary actions |
| `action.tertiary.strong` | `#4F545D` (greyscale-800) | Tertiary hover |

#### Background Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `background.canvas.default` | `#F7F8FA` (greyscale-50) | Page background |
| `background.surface.idle` | `#FFFFFF` (greyscale-0) | Card/surface background |
| `background.surface.hover` | `#F2F3F5` (greyscale-100) | Surface hover |
| `background.surface.select` | `#E8F4FF` (blue-200) | Selected surface |
| `background.surface.selectWeak` | `#EDF5FF` (blue-100) | Weak selected surface |
| `background.other.weak` | `#F2F3F5` (greyscale-100) | Subtle background |
| `background.other.medium` | `#D5D7DB` (greyscale-300) | Medium background |
| `background.other.highlight` | `#FFF1CC` (yellow-150) | Highlighted content |

#### Text Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `text.strong` | `#222429` (greyscale-950) | Headings, emphasis |
| `text.default` | `#42474F` (greyscale-850) | Body text |
| `text.weak` | `#6C7380` (greyscale-650) | Secondary text |
| `text.extraWeak` | `#9BA0AA` (greyscale-550) | Placeholder, hint |
| `text.inverse` | `#FFFFFF` (greyscale-0) | Text on dark backgrounds |
| `text.primary.medium` | `#0069E2` (blue-600) | Link text |
| `text.primary.strong` | `#0054B4` (blue-800) | Link hover |

#### Stroke / Border Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `stroke.weak` | `#E8E9EB` (greyscale-200) | Subtle borders |
| `stroke.medium` | `#D5D7DB` (greyscale-300) | Default borders |
| `stroke.strong` | `#C7CAD0` (greyscale-400) | Prominent borders |
| `stroke.superStrong` | `#9BA0AA` (greyscale-550) | Hover borders |
| `stroke.focus` | `#0069E2` (blue-600) | Focus ring |
| `stroke.select` | `#B9DAFF` (blue-400) | Selected border |
| `stroke.halo` | `rgba(0,105,226,0.12)` | Focus halo |

#### Feedback Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `feedback.positive.extraWeak` | `#E4F5EF` (green-50) | Success background |
| `feedback.positive.medium` | `#17A673` (green-500) | Success icon/text |
| `feedback.positive.strong` | `#0E734F` (green-850) | Success emphasis |
| `feedback.negative.extraWeak` | `#FFEBEB` (red-50) | Error background |
| `feedback.negative.medium` | `#DA3939` (red-500) | Error icon/text |
| `feedback.negative.strong` | `#A62B2B` (red-850) | Error emphasis |
| `feedback.warning.extraWeak` | `#FFF6E0` (yellow-50) | Warning background |
| `feedback.warning.medium` | `#F9BF29` (yellow-500) | Warning icon/text |
| `feedback.warning.strong` | `#946300` (yellow-850) | Warning emphasis |

#### Disabled Colors

| Token Path | Value | Usage |
|------------|-------|-------|
| `disabled.background` | `#F7F8FA` (greyscale-50) | Disabled background |
| `disabled.middleground` | `#9BA0AA` (greyscale-550) | Disabled borders |
| `disabled.foreground` | `#9BA0AA` (greyscale-550) | Disabled text |

#### Miscellaneous Accent Colors

Each miscellaneous palette includes: `extraWeak`, `weak`, `semiWeak`, `medium`, `strong`, `extraStrong`.

| Palette | Medium Value | Usage |
|---------|-------------|-------|
| `misc.purple` | `#7969F0` | Purple accents |
| `misc.pink` | `#F85D86` | Pink accents |
| `misc.orange` | `#F5771D` | Orange accents |
| `misc.teal` | `#28BFC7` | Teal accents |

#### Greyscale Raw Palette

| Token | Value |
|-------|-------|
| `greyscale-0` | `#FFFFFF` |
| `greyscale-25` | `#FAFBFC` |
| `greyscale-50` | `#F7F8FA` |
| `greyscale-100` | `#F2F3F5` |
| `greyscale-150` | `#EDEEF0` |
| `greyscale-200` | `#E8E9EB` |
| `greyscale-250` | `#DEE0E3` |
| `greyscale-300` | `#D5D7DB` |
| `greyscale-400` | `#C7CAD0` |
| `greyscale-500` | `#B1B5BD` |
| `greyscale-550` | `#9BA0AA` |
| `greyscale-600` | `#8A8F9C` |
| `greyscale-650` | `#6C7380` |
| `greyscale-700` | `#5D636E` |
| `greyscale-800` | `#4F545D` |
| `greyscale-850` | `#42474F` |
| `greyscale-900` | `#35383D` |
| `greyscale-950` | `#222429` |
| `greyscale-1000` | `#15161A` |

---

### 4.2 Typography Tokens

```typescript
import { viaTextTokens } from '@via/react-design-system';
```

**Font Family:** `Inter, Open Sans, Arial, "sans-serif"`
**Monospace Font:** `Roboto Mono, monospace`

#### Type Scale

| Token | Font Size | Line Height | Font Weight | Usage |
|-------|-----------|-------------|-------------|-------|
| `title.oneStrong` | 20px | 24px | 700 (bold) | Page titles |
| `title.oneSemiStrong` | 20px | 24px | 600 (semi-bold) | Section titles |
| `title.oneRegular` | 20px | 24px | 400 (regular) | Light titles |
| `title.twoStrong` | 16px | 20px | 700 (bold) | Card/panel titles |
| `title.twoSemiStrong` | 16px | 20px | 600 (semi-bold) | Sub-section titles |
| `title.twoRegular` | 16px | 20px | 400 (regular) | Light sub-titles |
| `body.strong` | 14px | 20px | 700 (bold) | Emphasized body |
| `body.semiStrong` | 16px | 20px | 600 (semi-bold) | Semi-bold body |
| `body.regular` | 16px | 20px | 400 (regular) | Default body text |
| `body.link` | 16px | 20px | 400 (regular) | Links |
| `button.labelStrong` | 14px | 20px | 700 (bold) | Strong button labels |
| `button.labelRegular` | 14px | 20px | 600 (semi-bold) | Default button labels |
| `button.labelWeak` | 14px | 20px | 400 (regular) | Subtle button labels |
| `caption.strong` | 12px | 16px | 700 (bold) | Bold captions |
| `caption.regular` | 12px | 16px | 700 (bold) | Regular captions |
| `caption.link` | 12px | 16px | 700 (bold) | Caption links |
| `caption.weak` | 12px | 16px | 300 (light) | Weak captions |

---

### 4.3 Spacing Tokens

```typescript
import { viaSpacingTokens } from '@via/react-design-system';
```

Base unit: 4px grid. All values in pixels.

| Token | Value (px) | Usage |
|-------|-----------|-------|
| `none` | 0 | No spacing |
| `25` | 2 | Minimal gaps |
| `50` | 4 | Tight spacing |
| `75` | 6 | Three-quarter spacing |
| `100` | 8 | Base unit |
| `150` | 12 | 1.5x base |
| `200` | 16 | 2x base (common padding) |
| `300` | 24 | 3x base (section spacing) |
| `400` | 32 | 4x base |
| `500` | 40 | 5x base |
| `600` | 48 | 6x base |
| `700` | 56 | 7x base |
| `800` | 64 | 8x base |
| `900` | 72 | 9x base |
| `1000` | 80 | 10x base |

---

### 4.4 Corner Radius Tokens

```typescript
import { viaCornerRadiusTokens } from '@via/react-design-system';
```

| Token | Value (px) | Usage |
|-------|-----------|-------|
| `minimal` | 4 | Subtle rounding (badges, chips) |
| `minimalRounded` | 6 | Slightly more rounded |
| `semiRounded` | 8 | Default component rounding (inputs, cards) |
| `rounded` | 12 | Prominent rounding (dialogs, panels) |
| `full` | 360 | Circular (avatars, pills) |

---

### 4.5 Shadow Tokens

```typescript
import { shadowTokens } from '@via/react-design-system';
```

| Token | Value | Usage |
|-------|-------|-------|
| `light` | `0px 1px 2px rgba(21, 22, 26, 0.15)` | Subtle elevation (cards) |
| `medium` | `0px 2px 4px rgba(21, 22, 26, 0.15)` | Medium elevation |
| `heavy` | `0px 5px 10px rgba(21, 22, 26, 0.15)` | Prominent elevation |
| `popover` | `0px 8px 12px rgba(21, 22, 26, 0.15)` | Popovers, menus |
| `dialog` | `0px 20px 40px 1px rgba(21, 22, 26, 0.15)` | Dialogs, modals |

---

### 4.6 Transition Tokens

```typescript
import { viaTransitionTokens } from '@via/react-design-system';
```

**Durations:**

| Token | Value | Usage |
|-------|-------|-------|
| `duration.superQuick` | 0.15s | Micro-interactions |
| `duration.quick` | 0.3s | Standard transitions |
| `duration.regular` | 0.6s | Moderate transitions |
| `duration.long` | 0.8s | Slow transitions |
| `duration.superLong` | 1.0s | Extended animations |

**Delays:** `quick` (0.15s), `regular` (0.3s), `long` (0.6s)

**Easings:** `easeOut`, `easeIn`, `easeInOut`, `linear`, `ease`

All durations and delays respect `prefers-reduced-motion` and resolve to `0s` when the user prefers reduced motion.

---

## Part 5 — Component States Reference

### Universal State Tokens

| State | Description | Implementation |
|-------|-------------|----------------|
| **Default** | Idle, no interaction | Base component styling |
| **Hover** | Cursor over element | `&:hover` CSS pseudo-class |
| **Active** | Element being pressed/clicked | `&:active` CSS pseudo-class |
| **Focus** | Keyboard focus | `&:focus-visible` with `stroke.focus` ring + `stroke.halo` |
| **Disabled** | Cannot be interacted with | `disabled.background`, `disabled.foreground`; `cursor: not-allowed` |
| **Loading** | Processing | `ViaLoader` spinner; content may be replaced or overlaid |
| **Error** | Validation failed | `feedback.negative` tokens for border, text, background |
| **Selected** | Element is selected | `background.surface.select` tokens |

### Focus Ring Pattern (all components)

```typescript
'&:focus-visible': {
  outline: `1px solid ${viaColorTokens.stroke.focus}`,
  boxShadow: `0 0 0 3px ${viaColorTokens.stroke.halo}`,
}
```

### Disabled Pattern (all components)

```typescript
'&:disabled, &[aria-disabled="true"]': {
  backgroundColor: viaColorTokens.disabled.background,
  color: viaColorTokens.disabled.foreground,
  borderColor: viaColorTokens.disabled.middleground,
  cursor: 'not-allowed',
  pointerEvents: 'none', // or 'auto' for tooltip support
}
```

### Input Field State Tokens

All input components (ViaTextfield, ViaSelect, ViaCheckbox, ViaRadio, ViaSwitch) use consistent tokens from `viaInputTokens`:

| State | Border | Label | Text |
|-------|--------|-------|------|
| Default | `stroke.medium` | `text.default` | `text.default` |
| Hover | `stroke.superStrong` | `text.default` | `text.default` |
| Focus | `stroke.focus` + halo | `text.default` | `text.default` |
| Error | `feedback.negative.strong` | `feedback.negative.strong` | `text.default` |
| Disabled | `stroke.medium` | `disabled.foreground` | `disabled.foreground` |

---

## Part 6 — Components

### 6.1 Button — `ViaButton`

**Import:**
```tsx
import { ViaButton } from '@via/react-design-system';
import { ViaFilterIcon } from '@via/react-design-system/icons';
```

**Variants:**

| Variant | Description |
|---------|-------------|
| `filled` | Solid background (default) |
| `subtle` | Light background |
| `ghost` | Transparent background, visible on hover |
| `translucent` | Semi-transparent background |

**Colors:**

| Color | Description |
|-------|-------------|
| `primary` | Primary actions (default) |
| `secondary` | Secondary actions |
| `destructive` | Destructive/dangerous actions |
| `inverse` | For dark backgrounds |

**Sizes:**

| Size | Description |
|------|-------------|
| `extra-small` | Smallest |
| `small` | Small |
| `medium` | Medium |
| `large` | Large (default) |
| `extra-large` | Largest |

**States:** Default, Hover, Active, Focus, Disabled (`disabled`), Loading (`loading`), Timed (`isTimed`), Pressed (`ariaPressed`)

**Accessibility:**
- Uses native `<button>` — inherits keyboard support (Enter/Space)
- `ariaLabel` required for icon-only buttons
- `ariaLabelledBy` for alternative labeling
- `ariaPressed` for toggle buttons
- `disabledTooltip` for explaining disabled state
- `aria-hidden` on timed animation background

**Code Examples:**
```tsx
// Primary filled button
<ViaButton variant="filled" color="primary" onClick={() => alert('Click')}>
  Button
</ViaButton>

// With start icon
<ViaButton onClick={() => {}} startIcon={<ViaFilterIcon />}>
  Filter
</ViaButton>

// Icon-only (requires aria-label)
<ViaButton onClick={() => {}} startIcon={<ViaFilterIcon />} ariaLabel="Filter" />

// Split button with dropdown
<ViaButton
  onClick={() => alert('Primary')}
  splitButtonTooltip="More options"
  splitButtonOptions={[
    { label: 'Option One', onClick: () => alert('Option One') },
    { label: 'Option Two', onClick: () => alert('Option Two') },
    { label: 'Option Three', disabled: true },
  ]}
>
  Save
</ViaButton>

// Full width, loading
<ViaButton variant="filled" color="primary" width="fullWidth" loading>
  Saving...
</ViaButton>
```

**Use:** Primary/secondary actions in forms, dialogs, toolbars; destructive actions; icon-only with labels; split buttons.
**Do NOT use for:** Navigation links (use anchor/`ViaLink`), tab switching (use `ViaTabs`), toggle groups (use `ViaSegmentedControl`).

---

### 6.2 Text Input — `ViaTextfield`

**Import:**
```tsx
import { ViaTextfield } from '@via/react-design-system';
```

Built on Material-UI `TextField`. Supports single-line, multiline, numbers, time, adornments, validation, character counting.

**Variants:** Default (bordered), `unstyled`, `multiline`, with `startAdornment`/`endAdornment`

**Sizes:**

| Size | Min Height |
|------|-----------|
| `lg` (default) | 34px |
| `md` | 30px |
| `xs` | 22px |

**States:** Default, Hover, Focus, Error (`error`), Disabled (`disabled`), Read-only (`readOnly`), Blurred text (`blurredText`)

**Accessibility:**
- `ariaLabel` and `ariaLabelledBy`
- `label` with `htmlFor` linked to input `id`
- Required state indicated with `*` in label
- Info tooltip via `ViaTooltip` for `infoText` prop
- `:focus-visible` styles; RTL support

**Code Examples:**
```tsx
// Basic
<ViaTextfield label="Name" placeholder="Enter your name" type="text" dataTestId="name-input" />

// Multiline
<ViaTextfield label="Description" placeholder="Enter description" type="text" multiline visibleRows={3} />

// Number with min/max
<ViaTextfield label="Quantity" type="number" minValue={1} maxValue={100} />

// Error state
<ViaTextfield
  label="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={!isValid}
  helperText={!isValid ? 'Invalid email address' : ''}
/>

// With adornments
<ViaTextfield
  label="Search"
  startAdornment={<ViaSvgIcon icon={<ViaSearchIcon />} />}
  endAdornment={<ViaSvgIcon icon={<ViaClearIcon />} />}
/>
```

**Use:** Free-form text/number input, search UIs, multiline text areas.
**Do NOT use for:** Fixed option selection (use `ViaSelect`), autocomplete (use `ViaAutocomplete`), dedicated search UI (use `ViaSearch`), binary choices (use `ViaCheckbox`/`ViaSwitch`).

---

### 6.3 Card — `ViaCard`

**Import:**
```tsx
import { ViaCard, ViaTypography, ViaButton } from '@via/react-design-system';
```

Groups related content (title, subtitle, body, footer) for a single subject. Supports expansion, menus, selection, hover.

**Variants:**

| Prop | Values | Description |
|------|--------|-------------|
| `emphasis` | `'surface'` (default), `'border'` | Surface: background + shadow; Border: bordered style |
| `transparentBackground` | `boolean` | Inherits background, no border radius, bottom border only |

**States:** Default, Hoverable (`hoverable`), Selected (`selected`), Disabled (`disabled`), Expanded (`expanded` with `withExpansion`)

**Accessibility:**
- Expand/collapse icon has `ariaLabel`: "expand card" / "collapse card"
- Menu trigger has `ariaLabel`: "Open Menu"
- `:focus-visible` for keyboard focus

**Code Example:**
```tsx
<ViaCard
  title="Card Title"
  subtitle="Subtitle text"
  icon={<ViaSvgIcon icon={<ViaInfoIcon />} />}
  withExpansion
  menuOptions={[
    { label: 'Edit', onClick: () => alert('Edit') },
    { label: 'Delete', onClick: () => alert('Delete') },
  ]}
  footerContent={
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
      <ViaButton variant="ghost" onClick={() => alert('Action')}>Action</ViaButton>
    </div>
  }
>
  <ViaTypography variant="multiLine">Card body content goes here.</ViaTypography>
</ViaCard>
```

**Use:** Grouping related content; expandable/collapsible sections; grid/list items with actions.
**Do NOT use for:** Simple containers without card styling, modals (use `ViaDialog`), navigation items.

---

### 6.4 Modal / Dialog — `ViaDialog`

**Import:**
```tsx
import { ViaDialog } from '@via/react-design-system';
```

Built on MUI Dialog. Focused content with optional title, subtitle, actions, loading state, draggable support. Focus trapped while open.

**Variants:**

| Prop | Values | Description |
|------|--------|-------------|
| `noFrame` | `boolean` | Hides title, actions, close button, side frames |
| `scroll` | `'paper'` (default), `'body'` | Which element scrolls |
| `transparentBackdrop` | `boolean` | Transparent backdrop |
| `removeBackdrop` | `boolean` | No backdrop; uses ClickAwayListener |

**Sizing:**

| Prop | Values | Default |
|------|--------|---------|
| `width` | `number`, `'fullWidth'`, breakpoints | — |
| `maxWidth` | same | 424px |
| `height` | `number`, `'fullHeight'` | — |
| `maxHeight` | `number`, `'fullHeight'` | 76vh |

**States:** Open (`open`), Loading (`loading`) — content replaced by ViaLoader, Draggable (`draggable`)

**Accessibility:**
- `role="dialog"`, `aria-modal="true"` (from MUI Dialog)
- Automatic focus trapping
- Close button has `ariaLabel="Close Dialog"`
- Escape key closes (unless `disableEscapeKeyDown`)
- Backdrop click closes (unless `disableBackdropClick`)
- Action buttons include `ariaLabel`

**Code Example:**
```tsx
<ViaDialog
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  actions={[
    { title: 'Cancel', handler: () => setIsOpen(false), btnColor: 'secondary', btnVariant: 'ghost' },
    { title: 'Confirm', handler: handleConfirm, btnColor: 'primary', btnVariant: 'filled' },
  ]}
>
  Are you sure you want to proceed with this action?
</ViaDialog>
```

**Use:** Confirming/cancelling actions, focused blocking content, collecting form input in a modal, important acknowledgment alerts.
**Do NOT use for:** Non-blocking content (use `ViaPopover`/`ViaTooltip`), full-page flows, simple inline messages (use `ViaToast`/`ViaBanner`).

---

### 6.5 Dropdown / Select — `ViaSelect`

**Import:**
```tsx
import { ViaSelect } from '@via/react-design-system';
```

Built on Material-UI `Select`. Supports single/multiple, grouping, icons, chips, clear, custom rendering.

**Variants:** Single select, Multiple select, With chips (`showChips`), Grouped options (category `type: 'category'`), Custom rendering (`renderLabel`)

**Sizes:**

| Size | Height |
|------|--------|
| Default | 34px |
| `small` | 24px |

**States:** Default, Hover, Focus, Error (`error`), Disabled (`disabled`), Read-only (`readOnly`), option-level disabled

**Accessibility:** `ariaLabel`, `id` + `label`, keyboard navigation, `:focus-visible`

**Code Example:**
```tsx
<ViaSelect
  label="Country"
  placeholder="Choose from list..."
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'de', label: 'Germany' },
  ]}
  value={selectedCountry}
  onChange={(event) => setSelectedCountry(event.target.value)}
  onClear={() => setSelectedCountry('')}
  ariaLabel="Select country"
/>
```

**Use:** Choosing from a fixed list (single or multiple), form fields with predefined options, filters/settings.
**Do NOT use for:** Free-text search (use `ViaAutocomplete`/`ViaSearch`), binary on/off (use `ViaSwitch`), very few options 2–3 (consider `ViaRadio`).

---

### 6.6 Checkbox — `ViaCheckbox`

**Import:**
```tsx
import { ViaCheckbox } from '@via/react-design-system';
```

Binary or indeterminate selection. Custom icons for unchecked, checked, indeterminate.

**Variants:** Unchecked, Checked, Indeterminate (partial selection / "select all")

**States:** Default, Hover, Focus, Checked, Indeterminate, Error (`error`), Disabled (`disabled`)

**Accessibility:** `ariaLabel` (default: `"Checkbox"`), `ariaLabelledBy`, `aria-checked`, `id` + `label`, `:focus-visible`

**Code Example:**
```tsx
<ViaCheckbox
  label="I agree to the terms"
  checked={isChecked}
  onChange={(event) => setIsChecked(event.target.checked)}
  id="terms-checkbox"
  dataTestId="terms-checkbox"
/>
```

**Use:** Binary choices, multi-select lists, indeterminate "select all" patterns.
**Do NOT use for:** Single mutually exclusive choice (use `ViaRadio`), on/off toggle (use `ViaSwitch`).

---

### 6.7 Radio Button — `ViaRadio`

**Import:**
```tsx
import { ViaRadio } from '@via/react-design-system';
```

Single selection from mutually exclusive options. Built on MUI Radio.

**States:** Default, Focus, Hover, Checked, Error (`error`), Disabled (`disabled`)

**Accessibility:** `ariaLabel` (default: `"Radio Button"`), `ariaLabelledBy`, `aria-checked`, `id` + `label`, `:focus-visible`

**Code Example:**
```tsx
<div role="radiogroup" aria-label="Preferred contact method">
  <ViaRadio value="email" label="Email" id="radio-email" checked={selected === 'email'} onChange={() => setSelected('email')} />
  <ViaRadio value="phone" label="Phone" id="radio-phone" checked={selected === 'phone'} onChange={() => setSelected('phone')} />
  <ViaRadio value="sms" label="SMS" id="radio-sms" checked={selected === 'sms'} onChange={() => setSelected('sms')} />
</div>
```

**Use:** Exactly one choice from a small set (2–7 options), mutually exclusive form fields.
**Do NOT use for:** Multiple selections (use `ViaCheckbox`/`ViaSelect` multiple), many options 8+ (use `ViaSelect`), on/off toggle (use `ViaSwitch`).

---

### 6.8 Toggle / Switch — `ViaSwitch`

**Import:**
```tsx
import { ViaSwitch } from '@via/react-design-system';
```

On/off or enable/disable toggling. Built on MUI Switch. Changes take effect immediately.

**Variants:** Label end (`labelEnd`), Label start (`labelStart`), Both labels (`labelStart` + `labelEnd`)

**Sizes:**

| Size | Track Dimensions |
|------|-----------------|
| Default (large) | 40 x 22px |
| `small` | 28 x 16px |

**States:** Default (unchecked), Checked, Focus, Hover, Disabled, Disabled + checked

**Accessibility:** `ariaLabel` (default: `"Switch"`), `ariaLabelledBy`, `aria-checked`, auto-generated `id`, `:focus-visible`

**Code Examples:**
```tsx
// Basic switch
<ViaSwitch
  checked={isEnabled}
  onChange={(event) => setIsEnabled(event.target.checked)}
  id="notifications-switch"
/>

// With labels
<ViaSwitch
  labelStart="Off"
  labelEnd="On"
  checked={isEnabled}
  onChange={(event) => setIsEnabled(event.target.checked)}
/>
```

**Use:** On/off settings, immediate-effect toggles, binary toggles (dark mode, notifications).
**Do NOT use for:** Multiple options (use `ViaRadio`/`ViaSelect`), multi-select (use `ViaCheckbox`), settings requiring explicit submit (consider `ViaCheckbox`).

---

### 6.9 Table — `ViaTable`

**Import:**
```tsx
import { ViaTable } from '@via/react-design-system';
```

Structured data display. Supports sorting, filtering, row selection, nested/expandable rows, sticky headers/columns, pagination, custom cell content.

**Variants/Props:**

| Prop | Description |
|------|-------------|
| `fixedLayout` | Fixed column widths |
| `columnBorders` | Borders between columns |
| `borderless` | No outer borders |
| `dense` | Compact row height |
| `noHeaderRow` | Hide header row |

**States:** Loading (`loading`) — ViaLoader overlay, Empty (`noData`) — custom empty state, Row: default/hover/selected/highlighted, Header: normal/active/disabled

**Accessibility:**
- `aria-labelledby` and `aria-describedby` on the table
- `caption` for table description
- `ariaLabel` on interactive buttons (select all, expand/collapse, row menu, sort, filter)
- Semantic table structure (`<table>`, `<thead>`, `<tbody>`, `<caption>`)
- `:focus-visible` for keyboard focus

**Code Example:**
```tsx
<ViaTable
  columns={[
    { name: 'Name', align: 'left' },
    { name: 'Type', align: 'left' },
    { name: 'Calories', align: 'right' },
    { name: 'Fat', align: 'right' },
    { name: 'Protein', align: 'right' },
  ]}
  rows={[
    { Name: 'Frozen yoghurt', Type: 'Dessert', Calories: '159', Fat: '6.0', Protein: '4.0' },
    { Name: 'Ice cream sandwich', Type: 'Dessert', Calories: '237', Fat: '9.0', Protein: '4.3' },
    { Name: 'Eclair', Type: 'Dessert', Calories: '262', Fat: '16.0', Protein: '6.0' },
  ]}
/>
```

**Data table pattern with sorting, selection, pagination:**
```tsx
<ViaTable
  columns={columns}
  rows={data}
  sortable
  onSort={handleSort}
  withSelection
  onSelectionChange={handleSelection}
  pagination={{
    page: currentPage,
    rowsPerPage: 10,
    totalRows: totalCount,
    onPageChange: handlePageChange,
  }}
/>
```

**Use:** Structured data, tables with sorting/filtering/pagination/row selection, sticky headers, expandable rows.
**Do NOT use for:** Simple lists or card layouts (use `ViaGrid`), very small datasets where a list is clearer.

---

### 6.10 Tabs — `ViaTabs`

**Import:**
```tsx
import { ViaTabs } from '@via/react-design-system';
import { Tab as ViaTab } from '@material-ui/core';
```

Built on MUI Tabs. Navigation for switching between content panels.

**Variants:**

| Variant | Description |
|---------|-------------|
| `standard` | Default, fixed layout |
| `scrollable` | Scroll buttons when tabs overflow |
| `fullWidth` | Tabs fill container width |

**Orientation:** `horizontal` (default), `vertical`

**Sizes:**

| Size | Min Height |
|------|-----------|
| `large` (default) | 56px |
| `small` | 36px |

**States:** Default (unselected), Selected (`aria-selected="true"`), Hover, Focus (`:focus-visible`), Disabled (`disabled`) — `cursor: not-allowed`, muted color

**Accessibility:** MUI Tabs ARIA pattern (tablist/tab/tabpanel), `aria-selected`, `:focus-visible`, scroll buttons use `ViaIconButton`

**Code Example:**
```tsx
const [value, setValue] = useState('1');

<ViaTabs value={value} onChange={(_event, newValue) => setValue(newValue)}>
  <ViaTab disableRipple value="1" label="Overview" />
  <ViaTab disableRipple value="2" label="Details" />
  <ViaTab disableRipple value="3" label="Settings" />
  <ViaTab disableRipple value="4" label="Disabled" disabled />
</ViaTabs>
```

**Use:** Switching between related content panels, section navigation (settings, details), horizontal/vertical layouts.
**Do NOT use for:** Primary app navigation (use `ViaMenu`/`ViaBreadcrumbs`), more than ~15 tabs (consider scrollable or alternative).

---

### 6.11 Alerts — `ViaToast` and `ViaBanner`

#### ViaToast

**Import:**
```tsx
import { ViaToast } from '@via/react-design-system';
```

Snackbar-style notification for short, non-blocking feedback.

**Types:**

| Type | Description |
|------|-------------|
| `info` (default) | Informational message |
| `success` | Success confirmation |
| `warning` | Warning notice |
| `error` | Error notification |
| `loading` | Shows ViaLoader spinner |
| `custom` | Custom icon via `customIcon` |
| `custom-subtle` | Subtle styling with default text color |

**Accessibility:** `role="status"` for screen reader announcements, `ariaLabel`/`ariaLabelledBy`, close button with `aria-label="Close Toast"`

**Code Example:**
```tsx
<ViaToast open={isOpen} type="success" onClose={() => setIsOpen(false)}>
  Changes saved successfully
</ViaToast>
```

#### ViaBanner

**Import:**
```tsx
import { ViaBanner } from '@via/react-design-system';
```

Persistent inline alert with optional title, icon, actions, close button.

**Types:** `info`, `success`, `error`, `warning`, `neutral`, `stroke`
**Styles:** `filled` (default), `ghost`
**Sizes:** `small`, `medium`, `large` (default)
**Layouts:** `horizontal` (default), `vertical`

**Accessibility:** Close button with `aria-label="clear"`

**Code Example:**
```tsx
<ViaBanner
  open={true}
  type="warning"
  title="Update Required"
  onClose={() => setOpen(false)}
  actions={[
    { text: 'Update Now', onClick: handleUpdate },
    { text: 'Later', onClick: handleDismiss },
  ]}
>
  A new version is available. Please update to continue.
</ViaBanner>
```

**Use Toast for:** Short, transient feedback (save confirmations, background operations).
**Use Banner for:** Persistent, important alerts with actions (page-level warnings, system notices).
**Do NOT use either for:** Critical blocking content — use `ViaDialog` instead.

---

### 6.12 Badge — `ViaBadge`

**Import:**
```tsx
import { ViaBadge } from '@via/react-design-system';
```

Compact label for status, categories, or counts. Renders as non-interactive `span` or interactive `button`.

**Types:**

| Type | Description |
|------|-------------|
| `informative` | General info |
| `positive` | Success/active |
| `negative` | Error/critical |
| `warning` | Warning |
| `purple`, `pink`, `orange`, `teal` | Color accents |
| `neutral` | Neutral/default |
| `novalue` | Empty/placeholder |

**Styles:** `filled` (default), `outlined`, `ghost`
**Sizes:** `regular` (default), `small`, `extra-small`
**Contrast (filled only):** `mediumContrast`, `highContrast`

**Accessibility:** `ariaLabel` on action buttons, wrapped in `ViaTooltip` for optional tooltip, `:focus-visible`, disabled state styling

**Code Examples:**
```tsx
<ViaBadge type="positive" label="Active" style="filled" size="regular" />
<ViaBadge type="negative" label="Error" style="outlined" />
<ViaBadge type="informative" label="Tag" as="button" onClick={() => alert('Clicked')} />
```

**Use:** Status labels, categories/tags, counts/short metadata.
**Do NOT use for:** Long text (use `ViaTypography`), primary actions (use `ViaButton`), navigation (use `ViaTabs`/`ViaMenu`).

---

### 6.13 Avatar — `ViaAvatar`

**Import:**
```tsx
import { ViaAvatar } from '@via/react-design-system';
```

User/entity identity as image, icon, or initials.

**Variants:** Image (`imageSrc`), Icon (default when no image/text), Text/initials (`text`)

**Sizes (px):** `24`, `28`, `32`, `36`, `40`, `48`, `64`, `80`, `104`, `176`
**Legacy sizes:** `extra-small`, `small`, `small-medium`, `medium`, `large`

**Colors:** `teal`, `pink`, `orange`, `purple`, `neutral`, `yellow`, `blue`, `red`, `green`, `bubblegum`, `buttercream`, `pistachio`, `lime`, `auto`

When `auto` is used, the color is derived deterministically from the `text` or `autoColorSeed` prop.

**States:** Default, Loading (`loading`) — ViaLoader, Clickable (`onClick`) — edit overlay on hover/focus, Blurred (`blur`) — for privacy

**Accessibility:** `imageAlt` for image avatars, edit overlay with `:focus-visible`

**Code Examples:**
```tsx
// Text avatar
<ViaAvatar text="JD" color="teal" size={40} />

// Image avatar
<ViaAvatar imageSrc="/path/to/photo.jpg" imageAlt="Jane Doe" size={48} />

// Clickable with edit overlay
<ViaAvatar text="JD" color="purple" size={64} onClick={() => openEditor()} />
```

**Use:** User/entity identity in lists, headers, comments; placeholder when no image is available.
**Do NOT use for:** Logos/brand marks (use `ViaSvgIcon` or image), non-person entities without clear identity.

---

### 6.14 Tooltip — `ViaTooltip`

**Import:**
```tsx
import { ViaTooltip, ViaTypography } from '@via/react-design-system';
```

Contextual information on hover or focus. Built on MUI Tooltip.

**Variants:**

| Variant | Description |
|---------|-------------|
| `dark` (default) | Dark background tooltip |
| `light` | Light background tooltip |
| `unstyled` | No preset styling |

**Key Props:**
- `placement` — any MUI placement (top, bottom, left, right, etc.)
- `arrow` — show arrow (default: `true`)
- `interactive` — keep tooltip open when hovering over it
- `width`, `maxWidth` (default: 300px), `maxHeight`
- `open` — controlled open state

**Accessibility:** MUI Tooltip ARIA attributes, `id` for accessibility association, supports controlled focus/hover/touch listeners

**Code Example:**
```tsx
<ViaTooltip placement="top" title="Additional information about this element">
  <ViaTypography variant="buttonText">Hover me</ViaTypography>
</ViaTooltip>
```

**Use:** Extra context for icons, truncated text, abbreviated labels; hints for controls; overflow text.
**Do NOT use for:** Essential information (show in main UI), long/complex content (use `ViaPopover`/`ViaDialog`), mobile-only flows (tooltips rely on hover).

---

### 6.15 Icon — `ViaSvgIcon`

**Import:**
```tsx
import { ViaSvgIcon } from '@via/react-design-system';
import { ViaFilterIcon, ViaSearchIcon } from '@via/react-design-system/icons';
```

Wraps SVG icons with consistent sizing, coloring, and tree-shaking. 500+ icons organized by category.

**Sizes:**

| Size | Pixels | Usage |
|------|--------|-------|
| `extra-small` | 12px | Inline indicators |
| `small` | 16px | Compact UI elements |
| `medium` | 20px | Standard icons |
| `large` | 24px | Prominent icons |

**Icon Categories:**

| Category | Examples |
|----------|---------|
| **UI** | Arrows, chevrons, checkboxes, filters, settings, close, search |
| **Navigation** | Map, routes, POIs, buildings, schools, parking |
| **Communication** | Chat, notifications, social, inbox |
| **Finance** | Payments, cards, eligibility, refunds |
| **Via Core** | Transit (bus, van, train), riders, drivers, accessibility |
| **Alert** | Error, info, success, warning (flat and inverse) |
| **Editor** | Bold, italic, underline, lists, alignment, indent |

**Code Examples:**
```tsx
// Standard usage
<ViaSvgIcon icon={<ViaFilterIcon />} size="medium" />

// With custom color and aria-label
<ViaSvgIcon icon={<ViaSearchIcon />} htmlColor="#0069E2" ariaLabel="Search" />
```

**Note:** Icons must NOT include the `<svg>` tag — it is added by `<ViaSvgIcon />`.

**Adding new icons:**
1. Run `npm run create icon` and enter the icon name (e.g., `via-new-icon`)
2. Export the icon in `src/lib/assets/svg/index.ts`
3. Add to the correct group in `src/stories/foundations/icons/common/constants.ts`

---

## Part 7 — Composition Patterns

### Form Layout

```tsx
import { ViaTextfield, ViaSelect, ViaCheckbox, ViaButton } from '@via/react-design-system';

function ExampleForm() {
  return (
    <form>
      <ViaTextfield label="Full Name" placeholder="Enter name" required />
      <ViaTextfield label="Email" type="email" placeholder="Enter email" required />
      <ViaSelect
        label="Role"
        placeholder="Select role"
        options={[
          { value: 'admin', label: 'Admin' },
          { value: 'user', label: 'User' },
        ]}
      />
      <ViaCheckbox label="I agree to the terms" />
      <ViaButton variant="filled" color="primary" type="submit">
        Submit
      </ViaButton>
    </form>
  );
}
```

### Loading States

```tsx
// Spinner overlay (for content areas, tables, dialogs)
import { ViaLoader } from '@via/react-design-system';
<ViaLoader size="medium" label="Loading data..." />
// ViaLoader sizes: extra-small, small, medium, large

// Skeleton placeholder (for layout preservation)
import { ViaSkeleton } from '@via/react-design-system';
<ViaSkeleton variant="rect" width={200} height={20} />
<ViaSkeleton variant="circle" width={40} height={40} />
<ViaSkeleton variant="text" width="80%" />
// ViaSkeleton variants: circle, rect, text
```

### Navigation Patterns

| Pattern | Component |
|---------|-----------|
| Content panel switching | `ViaTabs` |
| Primary app navigation | `ViaMenu` |
| Hierarchical navigation trail | `ViaBreadcrumbs` |
| Multi-step workflows | `ViaStepper` |
| Paginating data sets | `ViaPagination` |

---

## Part 8 — Accessibility Requirements

### Keyboard Navigation

- All interactive elements reachable via Tab key
- Buttons activate with Enter or Space
- Dialogs trap focus within the modal
- Tabs support Arrow key navigation
- Escape closes modals, dropdowns, and popovers
- Custom keyboard shortcuts follow WAI-ARIA best practices

### Screen Reader Support

- Semantic HTML used wherever possible (`<button>`, `<table>`, `<input>`)
- ARIA roles applied when semantic HTML is insufficient (`role="dialog"`, `role="status"`)
- `aria-label`, `aria-labelledby`, `aria-describedby` for element identification
- `aria-expanded`, `aria-checked`, `aria-selected` for state communication
- `aria-hidden="true"` on decorative elements
- Live regions (`role="status"`) for toast notifications

### Color Contrast

- All text: WCAG AA minimum (4.5:1 normal text, 3:1 large text); AAA for core flows
- Interactive elements: 3:1 contrast against backgrounds
- Focus indicators clearly visible against all backgrounds
- Feedback colors (success, error, warning) not conveyed by color alone

### Touch Targets

- All interactive elements: minimum 24x24px touch target
- Buttons default to `large` size (meeting 44x44px recommended target)
- Spacing between interactive elements prevents accidental activation

### Motion

- All transition tokens respect `prefers-reduced-motion`
- Durations resolve to `0s` when reduced motion is preferred
- No essential information conveyed through animation alone

---

## Part 9 — Component Requirements (When Building New Components)

Every Via component must include:

- [ ] `dataTestId` prop for test automation
- [ ] `className` or `classes` prop for style overrides
- [ ] Accessibility props (`tabIndex`, `ariaLabel`, `ariaLabelledBy`)
- [ ] WCAG A & AA compliance
- [ ] Storybook stories covering all variants
- [ ] Unit tests with React Testing Library
- [ ] TypeScript types (no `any`)
- [ ] Uses design tokens only (no hardcoded colors, spacing, or typography)

**File structure:**
```
via-[component-name]/
├── index.ts
├── via-[component-name].tsx
├── via-[component-name].stories.tsx
├── via-[component-name].test.tsx
├── types.ts
├── components/
├── hooks/
└── shared/
```

**Proposing a new component:**
1. Confirm the gap — check that no existing component covers the use case
2. Open an issue with use case and requirements
3. Get approval from the Design System team
4. Build from VOC tokens; design to be contributed back to the system

---

*Last updated: March 16, 2026 — Maintained by Via Design System Team*
