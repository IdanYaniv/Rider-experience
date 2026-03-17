# Via Design System

## Overview

Via Design System is a comprehensive design language and component library that powers Via's suite of transportation management products. It provides a unified visual language, interaction patterns, and code components to ensure consistency across all Via products.

**Purpose:** Enable product teams to build intuitive, accessible, and consistent user experiences faster.

**Maintained by:** Design System Team @ Via

**Repository:** [via-react-design-system](https://git.ridewithvia.dev/clex/vocx/via-react-design-system)

**Storybook:** [Latest Documentation](https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/)

---

## Getting Started

### Installation
```bash
npm install @via/react-design-system
```

### Peer Dependencies
- `react` >= 16 <= 18
- `react-dom` >= 16 <= 18

### Basic Usage
```jsx
import { ViaButton } from '@via/react-design-system';

function App() {
  return (
    <ViaButton variant="filled" color="primary" onClick={() => {}}>
      Click me
    </ViaButton>
  );
}
```

---

## Design Tokens

Design tokens are the foundational visual design atoms of the system. They define colors, typography, spacing, and other visual properties that create consistency across products.

### Colors

The color system is organized into semantic tokens via `viaColorTokens`. Import from:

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

#### Miscellaneous Colors

Each miscellaneous palette includes: `extraWeak`, `weak`, `semiWeak`, `medium`, `strong`, `extraStrong`.

| Palette | Medium Value | Usage |
|---------|-------------|-------|
| `misc.purple` | `#7969F0` | Purple accents |
| `misc.pink` | `#F85D86` | Pink accents |
| `misc.orange` | `#F5771D` | Orange accents |
| `misc.teal` | `#28BFC7` | Teal accents |

#### Greyscale (Raw Palette)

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

### Typography

Import typography tokens from:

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

### Spacing

Import spacing tokens from:

```typescript
import { viaSpacingTokens } from '@via/react-design-system';
```

The spacing system uses a base unit progression. Values are in pixels.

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

### Radius

Import corner radius tokens from:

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

### Shadows

Import shadow tokens from:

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

### Transitions

Import transition tokens from:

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

## Components

### Button

**Description:** ViaButton is the primary action component for triggering events, submitting forms, and performing operations. It supports multiple visual variants, colors, sizes, icons, loading states, split actions, and timed behavior.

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

**States:**
- Default, Hover, Active, Focus
- Disabled (`disabled`) -- grayed out, no interaction
- Loading (`loading`) -- spinner replaces content, button disabled
- Timed (`isTimed`) -- auto-triggers after a duration (seconds)
- Pressed (`ariaPressed`) -- toggle state for screen readers

**Accessibility:**
- Uses native `<button>` element -- inherits keyboard support (Enter/Space)
- `ariaLabel` for icon-only buttons (required when no text children)
- `ariaLabelledBy` for alternative labeling
- `ariaPressed` for toggle buttons
- `disabledTooltip` for explaining disabled state
- `aria-hidden` on timed animation background

**Code Example:**
```tsx
import { ViaButton } from '@via/react-design-system';
import { ViaFilterIcon } from '@via/react-design-system/icons';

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

**When to use:**
- Primary and secondary actions in forms, dialogs, and toolbars
- Destructive actions that need visual emphasis
- Icon-only buttons with accessible labels
- Split buttons for primary + secondary action groups

**When NOT to use:**
- Navigation links -- use anchor elements or `ViaLink`
- Tab switching -- use `ViaTabs`
- Toggle groups -- use `ViaSegmentedControl`

---

### Input / Text Field

**Description:** ViaTextfield is a text input for free-form data entry. It supports single-line, multiline, numbers, time, adornments, validation states, and character counting. Built on Material-UI `TextField`.

**Variants:**

| Variant | Description |
|---------|-------------|
| Default | Standard bordered input |
| `unstyled` | No border, hover, focus, or disabled styles |
| `multiline` | Textarea-style input |
| With adornments | `startAdornment` / `endAdornment` for icons or text |

**Sizes:**

| Size | Min Height | Description |
|------|-----------|-------------|
| `lg` (default) | 34px | Standard size |
| `md` | 30px | Medium |
| `xs` | 22px | Compact |

**States:**
- Default, Hover, Focus
- Error (`error`) -- error-colored border, optional error helper text
- Disabled (`disabled`) -- grayed out, not editable
- Read-only (`readOnly`) -- editable styling removed, text selectable
- Blurred text (`blurredText`) -- text visually blurred for privacy

**Accessibility:**
- `ariaLabel` and `ariaLabelledBy` for labeling
- `label` with `htmlFor` linked to input `id`
- Required state indicated with `*` in label
- Info tooltip via `ViaTooltip` for `infoText` prop
- `:focus-visible` styles for keyboard navigation
- RTL support

**Code Example:**
```tsx
import { ViaTextfield } from '@via/react-design-system';

// Basic text input
<ViaTextfield
  label="Name"
  placeholder="Enter your name"
  type="text"
  dataTestId="name-input"
/>

// Multiline
<ViaTextfield
  label="Description"
  placeholder="Enter description"
  type="text"
  multiline
  visibleRows={3}
/>

// Number with min/max
<ViaTextfield
  label="Quantity"
  type="number"
  minValue={1}
  maxValue={100}
/>

// With error state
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

**When to use:**
- Free-form text input (names, descriptions, comments)
- Number inputs with optional min/max constraints
- Search/filter UIs with icon adornments
- Multiline text areas

**When NOT to use:**
- Fixed option selection -- use `ViaSelect`
- Autocomplete/suggestions -- use `ViaAutocomplete`
- Dedicated search UI -- use `ViaSearch`
- Binary choices -- use `ViaCheckbox` or `ViaSwitch`

---

### Card

**Description:** ViaCard is a layout component that groups related content (title, subtitle, body, footer) for a single subject. It supports expansion, menus, selection, and hover states.

**Variants:**

| Prop | Values | Description |
|------|--------|-------------|
| `emphasis` | `'surface'` (default), `'border'` | Surface: background + shadow; Border: bordered style |
| `transparentBackground` | `boolean` | Inherits background, no border radius, bottom border only |

**States:**
- Default
- Hoverable (`hoverable`) -- hover background/shadow change
- Selected (`selected`) -- selected background or border
- Disabled (`disabled`) -- muted colors, no interaction
- Expanded (`expanded`) -- content visible when `withExpansion` is used

**Accessibility:**
- Expand/collapse icon has `ariaLabel`: "expand card" / "collapse card"
- Menu trigger has `ariaLabel`: "Open Menu"
- `:focus-visible` for keyboard focus on interactive elements

**Code Example:**
```tsx
import { ViaCard, ViaTypography, ViaButton } from '@via/react-design-system';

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
      <ViaButton variant="ghost" onClick={() => alert('Action')}>
        Action
      </ViaButton>
    </div>
  }
>
  <ViaTypography variant="multiLine">
    Card body content goes here.
  </ViaTypography>
</ViaCard>
```

**When to use:**
- Grouping related content (title, subtitle, body, footer)
- Expandable/collapsible content sections
- Items in grids or lists with actions via header menu

**When NOT to use:**
- Simple containers without card styling
- Modals or overlays -- use `ViaDialog`
- Navigation items -- use navigation components

---

### Modal / Dialog

**Description:** ViaDialog is a modal dialog built on MUI Dialog. It shows focused content with optional title, subtitle, actions, loading state, and draggable support. Focus is trapped within the dialog while open.

**Variants:**

| Prop | Values | Description |
|------|--------|-------------|
| `noFrame` | `boolean` | Hides title, actions, close button, side frames |
| `scroll` | `'paper'` (default), `'body'` | Which element scrolls |
| `transparentBackdrop` | `boolean` | Transparent backdrop |
| `removeBackdrop` | `boolean` | No backdrop; uses ClickAwayListener |

**Sizes:**

| Prop | Values | Description |
|------|--------|-------------|
| `width` | `number`, `'fullWidth'`, breakpoints | Fixed or responsive width |
| `maxWidth` | Same as `width` | Default: 424px |
| `height` | `number`, `'fullHeight'` | Fixed height |
| `maxHeight` | `number`, `'fullHeight'` | Default: 76vh |

**States:**
- Open (`open`)
- Loading (`loading`) -- content replaced by ViaLoader
- Draggable (`draggable`) -- dialog can be repositioned

**Accessibility:**
- `role="dialog"`, `aria-modal="true"` (from MUI Dialog)
- Automatic focus trapping within dialog
- Close button has `ariaLabel="Close Dialog"`
- Escape key closes dialog (unless `disableEscapeKeyDown`)
- Backdrop click closes dialog (unless `disableBackdropClick`)
- Action buttons include `ariaLabel`

**Code Example:**
```tsx
import { ViaDialog } from '@via/react-design-system';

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

**When to use:**
- Confirming or cancelling actions
- Focused content that blocks the page
- Collecting form input in a modal
- Important alerts requiring user acknowledgment

**When NOT to use:**
- Non-blocking content -- use `ViaPopover` or `ViaTooltip`
- Full-page flows -- use a separate route/page
- Simple inline messages -- use `ViaToast` or `ViaBanner`

---

### Dropdown / Select

**Description:** ViaSelect is a dropdown for choosing one or more options from a list. Built on Material-UI `Select`, with support for grouping, icons, chips, clear, and custom rendering.

**Variants:**
- Single select -- one option at a time
- Multiple select -- multiple options with optional checkboxes
- With chips -- selected values displayed as `ViaChip` (`showChips`)
- Grouped options -- categories with `type: 'category'`
- Custom rendering -- `renderLabel` for custom option display

**Sizes:**

| Size | Height | Description |
|------|--------|-------------|
| Default | 34px | Standard |
| `small` | 24px | Compact |

**States:**
- Default, Hover, Focus (outline)
- Error (`error`) -- red border
- Disabled (`disabled`) -- grayed out
- Read-only (`readOnly`) -- darker than disabled, text selectable
- Option-level disabled

**Accessibility:**
- `ariaLabel` for screen reader labeling
- `id` + `label` for label association
- Keyboard navigation within menu
- `:focus-visible` styles

**Code Example:**
```tsx
import { ViaSelect } from '@via/react-design-system';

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

**When to use:**
- Choosing from a fixed list (single or multiple)
- Form fields with predefined options
- Filters or settings with known values

**When NOT to use:**
- Free-text search -- use `ViaAutocomplete` or `ViaSearch`
- Binary on/off -- use `ViaSwitch`
- Very few options (2-3) -- consider `ViaRadio`

---

### Checkbox

**Description:** ViaCheckbox provides binary or indeterminate selection using custom icons for unchecked, checked, and indeterminate states.

**Variants:**
- Unchecked
- Checked
- Indeterminate -- partial selection (e.g., "select all")

**States:**
- Default, Hover, Focus (outline)
- Checked, Indeterminate
- Error (`error`) -- red styling
- Disabled (`disabled`)

**Accessibility:**
- `ariaLabel` (default: `"Checkbox"`)
- `ariaLabelledBy` for alternative labeling
- `aria-checked` reflects state
- `id` + `label` for label association
- `:focus-visible` outline

**Code Example:**
```tsx
import { ViaCheckbox } from '@via/react-design-system';

<ViaCheckbox
  label="I agree to the terms"
  checked={isChecked}
  onChange={(event) => setIsChecked(event.target.checked)}
  id="terms-checkbox"
  dataTestId="terms-checkbox"
/>
```

**When to use:**
- Binary choices (agree, opt-in, etc.)
- Multi-select lists
- Indeterminate "select all" patterns

**When NOT to use:**
- Single choice among mutually exclusive options -- use `ViaRadio`
- On/off toggle -- use `ViaSwitch`

---

### Radio Button

**Description:** ViaRadio provides single selection from a group of mutually exclusive options. Built on Material-UI Radio with Via styling.

**States:**
- Default, Focus (outline), Hover
- Checked
- Error (`error`) -- red styling
- Disabled (`disabled`)

**Accessibility:**
- `ariaLabel` (default: `"Radio Button"`)
- `ariaLabelledBy` for alternative labeling
- `aria-checked` reflects state
- `id` + `label` for label association
- `:focus-visible` outline

**Code Example:**
```tsx
import { ViaRadio } from '@via/react-design-system';

<div role="radiogroup" aria-label="Preferred contact method">
  <ViaRadio
    value="email"
    label="Email"
    id="radio-email"
    checked={selected === 'email'}
    onChange={() => setSelected('email')}
  />
  <ViaRadio
    value="phone"
    label="Phone"
    id="radio-phone"
    checked={selected === 'phone'}
    onChange={() => setSelected('phone')}
  />
  <ViaRadio
    value="sms"
    label="SMS"
    id="radio-sms"
    checked={selected === 'sms'}
    onChange={() => setSelected('sms')}
  />
</div>
```

**When to use:**
- Exactly one choice from a small set (2-7 options)
- Form fields with mutually exclusive options

**When NOT to use:**
- Multiple selections -- use `ViaCheckbox` or `ViaSelect` (multiple)
- Many options (8+) -- use `ViaSelect`
- On/off toggle -- use `ViaSwitch`

---

### Toggle / Switch

**Description:** ViaSwitch provides on/off or enable/disable toggling. Built on Material-UI Switch with Via styling. Changes take effect immediately.

**Variants:**

| Variant | Description |
|---------|-------------|
| Label end | Label on the right (`labelEnd`) |
| Label start | Label on the left (`labelStart`) |
| Both labels | e.g., "Off" / "On" (`labelStart` + `labelEnd`) |

**Sizes:**

| Size | Track Dimensions | Description |
|------|-----------------|-------------|
| Default (large) | 40 x 22px | Standard |
| `small` | 28 x 16px | Compact |

**States:**
- Default (unchecked), Checked
- Focus (outline), Hover
- Disabled, Disabled + checked

**Accessibility:**
- `ariaLabel` (default: `"Switch"`)
- `ariaLabelledBy` for alternative labeling
- `aria-checked` reflects state
- Auto-generated `id` when not provided
- `:focus-visible` outline

**Code Example:**
```tsx
import { ViaSwitch } from '@via/react-design-system';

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

**When to use:**
- On/off or enable/disable settings
- Settings that take effect immediately
- Binary toggles (dark mode, notifications)

**When NOT to use:**
- Choosing among multiple options -- use `ViaRadio` or `ViaSelect`
- Multi-select -- use `ViaCheckbox`
- Form submission requiring explicit submit -- consider `ViaCheckbox`

---

### Table

**Description:** ViaTable displays data in a tabular format. It supports sorting, filtering, row selection, nested rows, expandable rows, sticky headers/columns, pagination, and custom cell content.

**Variants:**

| Prop | Description |
|------|-------------|
| `fixedLayout` | Fixed column widths |
| `columnBorders` | Borders between columns |
| `borderless` | No outer borders |
| `dense` | Compact row height |
| `noHeaderRow` | Hide header row |

**States:**
- Loading (`loading`) -- shows ViaLoader overlay
- Empty (`noData`) -- custom empty state
- Row states: default, hover, selected, highlighted
- Header states: normal, active, disabled

**Accessibility:**
- `aria-labelledby` and `aria-describedby` on the table
- `caption` for table description
- `ariaLabel` on buttons (select all, expand/collapse, row menu, sort, filter)
- Semantic table structure (`<table>`, `<thead>`, `<tbody>`, `<caption>`)
- `:focus-visible` styles for keyboard focus

**Code Example:**
```tsx
import { ViaTable } from '@via/react-design-system';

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

**When to use:**
- Displaying structured data in rows and columns
- Tables with sorting, filtering, or pagination
- Tables with row selection or expandable rows
- Data that needs sticky headers for scrolling

**When NOT to use:**
- Simple lists or card layouts
- Layout-only grids -- use `ViaGrid`
- Very small datasets where a list is clearer

---

### Tabs

**Description:** ViaTabs is a navigation component for switching between content panels. Built on Material-UI Tabs with Via design tokens and scroll button support.

**Variants:**

| Variant | Description |
|---------|-------------|
| `standard` | Default, fixed layout |
| `scrollable` | Scroll buttons when tabs overflow |
| `fullWidth` | Tabs fill container width |

**Orientation:** `horizontal` (default), `vertical`

**Sizes:**

| Size | Min Height | Description |
|------|-----------|-------------|
| `large` (default) | 56px | Standard tabs |
| `small` | 36px | Compact tabs |

**States:**
- Default (unselected), Selected (`aria-selected="true"`)
- Hover (color change)
- Focus (`:focus-visible` styles)
- Disabled (`disabled`) -- `cursor: not-allowed`, muted color

**Accessibility:**
- Uses MUI Tabs ARIA pattern (tablist/tab/tabpanel)
- `aria-selected` on active tab
- `:focus-visible` styles for keyboard focus
- Scroll buttons use `ViaIconButton` with accessible semantics

**Code Example:**
```tsx
import { ViaTabs } from '@via/react-design-system';
import { Tab as ViaTab } from '@material-ui/core';

const [value, setValue] = useState('1');

<ViaTabs value={value} onChange={(_event, newValue) => setValue(newValue)}>
  <ViaTab disableRipple value="1" label="Overview" />
  <ViaTab disableRipple value="2" label="Details" />
  <ViaTab disableRipple value="3" label="Settings" />
  <ViaTab disableRipple value="4" label="Disabled" disabled />
</ViaTabs>
```

**When to use:**
- Switching between related content panels
- Navigation within a section (settings, details)
- Horizontal or vertical tab layouts

**When NOT to use:**
- Primary app navigation -- use `ViaMenu`, `ViaBreadcrumbs`
- More than ~15 tabs -- consider scrollable variant or alternative navigation

---

### Alert / Notification

The Via Design System provides two alert components: **ViaToast** for transient notifications and **ViaBanner** for persistent inline alerts.

#### ViaToast

**Description:** Snackbar-style notification for short, non-blocking feedback messages.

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

**Accessibility:**
- `role="status"` for screen reader announcements
- `ariaLabel` / `ariaLabelledBy`
- Close button with `aria-label="Close Toast"`

**Code Example:**
```tsx
import { ViaToast } from '@via/react-design-system';

<ViaToast
  open={isOpen}
  type="success"
  onClose={() => setIsOpen(false)}
>
  Changes saved successfully
</ViaToast>
```

#### ViaBanner

**Description:** Persistent inline alert for important messages with optional title, icon, actions, and close button.

**Types:** `info`, `success`, `error`, `warning`, `neutral`, `stroke`

**Styles:** `filled` (default), `ghost`

**Sizes:** `small`, `medium`, `large` (default)

**Layouts:** `horizontal` (default), `vertical`

**Accessibility:**
- Close button with `aria-label="clear"`

**Code Example:**
```tsx
import { ViaBanner } from '@via/react-design-system';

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

**When to use Toast:** Short, transient feedback (save confirmations, background operations)

**When to use Banner:** Persistent, important alerts with actions (page-level warnings, system notices)

**When NOT to use:** Critical blocking content -- use `ViaDialog` instead.

---

### Badge

**Description:** ViaBadge is a compact label for status, categories, or counts. It can render as a non-interactive `span` or an interactive `button`, with optional icons and status indicators.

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

**Accessibility:**
- `ariaLabel` on action buttons
- Wrapped in `ViaTooltip` for optional tooltip
- `:focus-visible` outline
- Disabled state styling

**Code Example:**
```tsx
import { ViaBadge } from '@via/react-design-system';

<ViaBadge type="positive" label="Active" style="filled" size="regular" />

<ViaBadge type="negative" label="Error" style="outlined" />

<ViaBadge
  type="informative"
  label="Tag"
  as="button"
  onClick={() => alert('Clicked')}
/>
```

**When to use:**
- Status labels (active, success, error)
- Categories or tags
- Counts or short metadata

**When NOT to use:**
- Long text -- use `ViaTypography`
- Primary actions -- use `ViaButton`
- Navigation -- use `ViaTabs` or `ViaMenu`

---

### Avatar

**Description:** ViaAvatar shows a user or entity identity as an image, icon, or initials. It supports multiple sizes, colors, and an optional edit overlay.

**Variants:**
- Image -- `imageSrc` provided
- Icon -- default when no image/text
- Text/initials -- initials from `text`

**Sizes (px):** `24`, `28`, `32`, `36`, `40`, `48`, `64`, `80`, `104`, `176`

**Legacy sizes:** `extra-small`, `small`, `small-medium`, `medium`, `large`

**Colors:** `teal`, `pink`, `orange`, `purple`, `neutral`, `yellow`, `blue`, `red`, `green`, `bubblegum`, `buttercream`, `pistachio`, `lime`, `auto`

When `auto` is used, the color is derived deterministically from the `text` or `autoColorSeed` prop.

**States:**
- Default
- Loading (`loading`) -- shows ViaLoader
- Clickable (`onClick`) -- shows edit overlay on hover/focus
- Blurred (`blur`) -- for privacy

**Accessibility:**
- `imageAlt` for image avatars
- Edit overlay with `:focus-visible` styles

**Code Example:**
```tsx
import { ViaAvatar } from '@via/react-design-system';

// Text avatar
<ViaAvatar text="JD" color="teal" size={40} />

// Image avatar
<ViaAvatar imageSrc="/path/to/photo.jpg" imageAlt="Jane Doe" size={48} />

// Clickable with edit overlay
<ViaAvatar text="JD" color="purple" size={64} onClick={() => openEditor()} />
```

**When to use:**
- User or entity identity in lists, headers, comments
- Placeholder when no image is available

**When NOT to use:**
- Logos or brand marks -- use `ViaSvgIcon` or image
- Non-person entities without clear identity

---

### Tooltip

**Description:** ViaTooltip shows contextual information on hover or focus. Built on Material-UI Tooltip.

**Variants:**

| Variant | Description |
|---------|-------------|
| `dark` (default) | Dark background tooltip |
| `light` | Light background tooltip |
| `unstyled` | No preset styling |

**Props:**
- `placement` -- any MUI placement (top, bottom, left, right, etc.)
- `arrow` -- show arrow (default: `true`)
- `interactive` -- keep tooltip open when hovering over it
- `width`, `maxWidth` (default: 300px), `maxHeight`
- `open` -- controlled open state

**Accessibility:**
- Uses MUI Tooltip ARIA attributes
- `id` for accessibility association
- Supports controlled focus/hover/touch listeners

**Code Example:**
```tsx
import { ViaTooltip, ViaTypography } from '@via/react-design-system';

<ViaTooltip
  placement="top"
  title="Additional information about this element"
>
  <ViaTypography variant="buttonText">Hover me</ViaTypography>
</ViaTooltip>
```

**When to use:**
- Extra context for icons, truncated text, or abbreviated labels
- Hints for interactive controls
- Overflow text display

**When NOT to use:**
- Essential information -- show in main UI
- Long or complex content -- use `ViaPopover` or `ViaDialog`
- Mobile-only flows -- tooltips rely on hover

---

### Icon

**Description:** ViaSvgIcon wraps SVG icons with consistent sizing, coloring, and tree-shaking support. The library contains 500+ icons organized by category.

**Sizes:**

| Size | Pixels | Description |
|------|--------|-------------|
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

**Code Example:**
```tsx
import { ViaSvgIcon } from '@via/react-design-system';
import { ViaFilterIcon, ViaSearchIcon } from '@via/react-design-system/icons';

// Using imported icon component
<ViaSvgIcon icon={<ViaFilterIcon />} size="medium" />

// With custom color
<ViaSvgIcon icon={<ViaSearchIcon />} htmlColor="#0069E2" ariaLabel="Search" />
```

**Adding new icons:**
1. Run `npm run create icon` and enter the icon name (e.g., `via-new-icon`)
2. Export the icon in `src/lib/assets/svg/index.ts`
3. Add to the correct group in `src/stories/foundations/icons/common/constants.ts`

Icons should **not** include the `<svg>` tag -- it is added by the `<ViaSvgIcon />` component.

---

## Component States

All interactive components in the Via Design System support a consistent set of states:

### Visual States

| State | Description | Implementation |
|-------|-------------|----------------|
| **Default** | Idle state, no user interaction | Base component styling |
| **Hover** | Mouse cursor over the element | `&:hover` CSS pseudo-class, color/background changes |
| **Active** | Element being pressed/clicked | `&:active` CSS pseudo-class |
| **Focus** | Element has keyboard focus | `&:focus-visible` with `stroke.focus` ring and `stroke.halo` |
| **Disabled** | Element cannot be interacted with | `disabled.background`, `disabled.foreground` tokens; `cursor: not-allowed` |
| **Loading** | Element is processing | `ViaLoader` spinner; content may be replaced or overlaid |
| **Error** | Validation failed | `feedback.negative` tokens for border, text, and background |
| **Selected** | Element is selected (checkbox, row, tab) | `action.select` or `background.surface.select` tokens |

### Focus Management

```typescript
// Standard focus ring pattern across all components
'&:focus-visible': {
  outline: `1px solid ${viaColorTokens.stroke.focus}`,
  boxShadow: `0 0 0 3px ${viaColorTokens.stroke.halo}`,
}
```

### Disabled Pattern

```typescript
// Standard disabled pattern
'&:disabled, &[aria-disabled="true"]': {
  backgroundColor: viaColorTokens.disabled.background,
  color: viaColorTokens.disabled.foreground,
  borderColor: viaColorTokens.disabled.middleground,
  cursor: 'not-allowed',
  pointerEvents: 'none', // or 'auto' for tooltip support
}
```

### Input Field States

All input components (ViaTextfield, ViaSelect, ViaCheckbox, ViaRadio, ViaSwitch) use consistent tokens from `viaInputTokens`:

| State | Border | Label | Text |
|-------|--------|-------|------|
| Default | `stroke.medium` | `text.default` | `text.default` |
| Hover | `stroke.superStrong` | `text.default` | `text.default` |
| Focus | `stroke.focus` + halo | `text.default` | `text.default` |
| Error | `feedback.negative.strong` | `feedback.negative.strong` | `text.default` |
| Disabled | `stroke.medium` | `disabled.foreground` | `disabled.foreground` |

---

## Patterns

Common UI patterns and compositions used across Via products.

### Form Layouts

Via components work together to create consistent form experiences:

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

### Data Tables

ViaTable supports sorting, filtering, pagination, and row actions:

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

### Navigation Patterns

- **ViaTabs** for switching between content panels within a section
- **ViaMenu** for primary application navigation
- **ViaBreadcrumbs** for hierarchical navigation trails
- **ViaStepper** for multi-step workflows
- **ViaPagination** for paginating through data sets

### Loading States

Two approaches for loading feedback:

```tsx
// Spinner overlay (for content areas, tables, dialogs)
import { ViaLoader } from '@via/react-design-system';
<ViaLoader size="medium" label="Loading data..." />

// Skeleton placeholder (for layout preservation)
import { ViaSkeleton } from '@via/react-design-system';
<ViaSkeleton variant="rect" width={200} height={20} />
<ViaSkeleton variant="circle" width={40} height={40} />
<ViaSkeleton variant="text" width="80%" />
```

**ViaLoader sizes:** `extra-small`, `small`, `medium`, `large`

**ViaSkeleton variants:** `circle`, `rect`, `text`

---

## Accessibility

Via Design System is built with accessibility as a core principle. All components meet WCAG 2.1 AA standards.

### Keyboard Navigation

- All interactive elements are reachable via Tab key
- Buttons activate with Enter or Space
- Dialogs trap focus within the modal
- Tabs support Arrow key navigation
- Escape closes modals, dropdowns, and popovers
- Custom keyboard shortcuts follow WAI-ARIA best practices

### Screen Reader Support

- Semantic HTML elements used wherever possible (`<button>`, `<table>`, `<input>`)
- ARIA roles applied when semantic HTML is insufficient (`role="dialog"`, `role="status"`)
- `aria-label`, `aria-labelledby`, `aria-describedby` for element identification
- `aria-expanded`, `aria-checked`, `aria-selected` for state communication
- `aria-hidden="true"` on decorative elements
- Live regions (`role="status"`) for toast notifications

### Color Contrast

- All text meets WCAG AA contrast ratio (4.5:1 for normal text, 3:1 for large text)
- Interactive elements meet 3:1 contrast against backgrounds
- Focus indicators are clearly visible against all backgrounds
- Feedback colors (success, error, warning) are not conveyed by color alone

### Focus Management

- Consistent `:focus-visible` styling across all components using `stroke.focus` and `stroke.halo` tokens
- Focus is never lost when elements are added/removed from the DOM
- Dialog components implement focus trapping
- Focus returns to trigger element when dialogs/popovers close

### Touch Targets

- All interactive elements meet minimum 24x24px touch target size
- Buttons default to `large` size (meeting 44x44px recommended target)
- Spacing between interactive elements prevents accidental activation

### Motion and Reduced Motion

- All transition tokens respect `prefers-reduced-motion` media query
- Durations resolve to `0s` when reduced motion is preferred
- No essential information is conveyed through animation alone

---

## Design Principles

Via Design System is guided by the following principles:

- **Consistency:** Uniform experience across all products -- same components, same tokens, same interactions
- **Accessibility:** Inclusive design for all users, meeting WCAG 2.1 AA as a minimum standard
- **Efficiency:** Enable teams to build faster by providing ready-to-use, tested components
- **Scalability:** Components are designed as system primitives, not one-off solutions
- **Design-Code Alignment:** Figma is the source of truth; code reflects design decisions precisely

---

## Contributing

### Development Setup

1. Clone the repository
2. Run `npm install`
3. Run `npm start` for local Storybook development

### Environment Requirements

- npm 7+
- Node.js 18.19+ or 20+
- Gemfury access for private packages
- Run `npm run loki` before committing (visual regression tests)

### Commit Message Format

```
#<TaskId> | [feat/fix/dev] <component> <changes>
```

### Component Requirements

Every Via component must include:

- [ ] `dataTestId` prop for test automation
- [ ] `className` or `classes` prop for style overrides
- [ ] Accessibility props (`tabIndex`, `ariaLabel`, `ariaLabelledBy`)
- [ ] WCAG A & AA compliance
- [ ] Storybook stories covering all variants
- [ ] Unit tests with React Testing Library
- [ ] TypeScript types (no `any`)
- [ ] Uses design tokens (no hardcoded colors, spacing, or typography)

### Proposing New Components

1. Check if a similar component already exists
2. Open an issue in the repository with use case and requirements
3. Get approval from the Design System team
4. Create the component following established patterns
5. Add comprehensive Storybook documentation
6. Submit a pull request

### File Structure

```
via-[component-name]/
├── index.ts                          # Public exports
├── via-[component-name].tsx          # Main component
├── via-[component-name].stories.tsx  # Storybook stories
├── via-[component-name].test.tsx     # Unit tests
├── types.ts                          # Types (when needed)
├── components/                       # Sub-components (if any)
├── hooks/                            # Component hooks (if any)
└── shared/                           # Shared logic (if any)
```

### Adding Icons

1. Run `npm run create icon` and enter the icon name (e.g., `via-new-icon`)
2. Export the icon in `src/lib/assets/svg/index.ts`
3. Add to the correct group in `src/stories/foundations/icons/common/constants.ts`
4. Icons must not include the `<svg>` tag -- it is added by `<ViaSvgIcon />`

---

## Pre-Handoff Checklist

Before handing off designs to engineering, ensure:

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

## Resources

- **Storybook:** [Latest Documentation](https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/)
- **Figma:** VOC Components & VOC Foundations
- **Repository:** [via-react-design-system](https://git.ridewithvia.dev/clex/vocx/via-react-design-system)
- **Support:** #design-system Slack channel

---

## Version History

**Current version:** `0.69.2`

**Package:** `via-react-design-system`

**Peer dependencies:**
- `react` >= 16 <= 18
- `react-dom` >= 16 <= 18

---

**Last updated:** March 16, 2026
**Maintained by:** Via Design System Team
