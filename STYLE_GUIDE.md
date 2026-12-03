# Community Support Tracker Style Guide

## 1. Purpose

This guide keeps our three pages looking and behaving like one product:

* Donation Tracker
* Volunteer Hours Tracker
* Event Signup

## 2. Design Principles

1. **Simple.** Each page has one clear main task.
2. **Fresh.** Use plenty of white space and few decorations.
3. **Calm and friendly.** Blue colors feel trustworthy, and wording stays community focused.
4. **Accessible.** Everyone can read and use the pages.

## 3. Color Palette

| Role | Variable | Hex | Use for |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `#1D5FA8` | Main buttons, links, active navigation |
| Primary dark | `--color-primary-dark` | `#154677` | Hover and pressed states |
| Accent | `--color-accent` | `#8ECDF2` | Highlights and badges (dark text only) |
| Background | `--color-bg` | `#F7FAFD` | Page background |
| Surface | `--color-surface` | `#FFFFFF` | Cards, forms, tables |
| Soft fill | `--color-soft` | `#E6F0FA` | Table headers, selected rows |
| Text | `--color-text` | `#1F2933` | Headings and body text |
| Muted text | `--color-text-muted` | `#52606D` | Hints and captions |
| Divider | `--color-divider` | `#DCE5EE` | Lines and card edges |
| Input border | `--color-input-border` | `#7B8794` | Form field borders |
| Success | `--color-success` | `#2E7D4F` | Success messages |
| Error | `--color-error` | `#B3261E` | Error messages |

Rules:

* Most of the page should be background and surface. Use primary and accent sparingly.
* Never use white text on the accent color. It is too hard to read.
* Never rely on color alone. Error and success messages also need words.

## 4. Typography

| Element | Font | Size | Weight |
| --- | --- | --- | --- |
| Page title (`h1`) | Nunito | 2rem | 700 |
| Section title (`h2`) | Nunito | 1.5rem | 700 |
| Card title (`h3`) | Nunito | 1.25rem | 600 |
| Body | Source Sans 3 | 1rem | 400 |
| Small text | Source Sans 3 | 0.875rem | 400 |

* Both fonts come from Google Fonts. Fallback: `sans-serif`.
* Line height: 1.5 for body text, 1.2 for headings.

## 5. Spacing and Layout

* Spacing scale: 4px, 8px, 16px, 24px, 32px, 48px.
* Maximum content width: 960px, centered.
* Corner radius: 8px for buttons, inputs and cards.
* Shadow: one light shadow for cards only.
* Page order: header with navigation, main content, footer.
* Below 600px width, use a single column.

## 6. Components

### Buttons

| Type | Style | Example |
| --- | --- | --- |
| Primary | Primary background, white text | "Submit Donation" |
| Secondary | White background, primary border and text | "Cancel" |

* One primary button per form.
* Minimum height: 44px.
* Button text starts with a verb.

### Forms

* Every field has a visible label above it. A placeholder is not a label.
* Mark required fields with the word "(required)".
* Show error messages below the field and say how to fix the problem.
* Keyboard focus: 3px outline in the primary color. Do not remove it.

### Tables

* Soft fill for the header row, dividers between rows.
* Align text left and numbers right.

### Cards

* Surface background, divider border, 24px padding.

### Navigation

* Same links in the same order on all three pages.
* The current page is underlined and uses the primary color.

## 7. Images and Icons

* Use one icon set only (suggestion: Lucide).
* Every meaningful image has `alt` text. Decorative images use `alt=""`.

## 8. Writing Style

* Friendly, short and clear. Example: "Thank you! Your hours were saved."
* Title Case for page titles and buttons, sentence case for everything else.
* Money: `$25.00` (CAD).
* Dates: `Dec 3, 2026`.
* Time and hours: `2:30 PM`, `3.5 hours`.

## 9. Accessibility Checklist

* [ ] Text contrast is at least 4.5:1
* [ ] The whole page works with a keyboard
* [ ] All inputs have labels
* [ ] All images have suitable `alt` text
* [ ] The page is readable on a phone

## 10. Code Conventions

* File and folder names: lowercase with hyphens, for example `donation-tracker.html`.
* CSS class names: lowercase with hyphens, for example `.form-field`.
* Use the variables below instead of typing hex codes again.

```css
:root {
  --color-primary: #1D5FA8;
  --color-primary-dark: #154677;
  --color-accent: #8ECDF2;
  --color-bg: #F7FAFD;
  --color-surface: #FFFFFF;
  --color-soft: #E6F0FA;
  --color-text: #1F2933;
  --color-text-muted: #52606D;
  --color-divider: #DCE5EE;
  --color-input-border: #7B8794;
  --color-success: #2E7D4F;
  --color-error: #B3261E;
 
  --font-heading: "Nunito", sans-serif;
  --font-body: "Source Sans 3", sans-serif;
 
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 48px;
 
  --radius: 8px;
}
```
