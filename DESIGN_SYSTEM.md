# KADR UI/UX Design System

## Design direction

A quiet, editorial interface that gives the miniature 3D environments visual priority. The interface should feel crafted and warm rather than like a generic game dashboard.

## Foundations

| Token | Value | Use |
|---|---|---|
| Warm cream | `#F4F0E6` | Main application background |
| Soft ivory | `#FAF8F2` | Cards, panels, dialogs |
| Deep teal | `#244B50` | Primary actions, active states |
| Sage | `#9BAF9A` | Secondary states and completion |
| Terracotta | `#C87957` | Small visual accents and focus |
| Warm sand | `#DCCCB4` | Supporting surfaces and scene details |
| Charcoal | `#292D2D` | Primary text |
| Muted text | `#666B64` | Secondary text |
| Soft gold | `#B68D3F` | Stars and achievement details |

Typography uses Manrope for display and interface headings, with DM Sans for body copy and controls. The system uses a small set of repeatable heading, label, and body sizes with responsive scaling.

## Layout and components

- Shared page containers and consistent horizontal gutters.
- Three-column world selection on wide screens, reducing to two columns and then one on narrow screens.
- Five-level grid adapts from five columns to three and two columns.
- Reusable button, card, progress, modal, and settings patterns.
- Consistent 8–20px corner-radius range and restrained borders/shadows.
- Clear visual priority: objective and puzzle first, supporting progress second.

## Interaction and accessibility

- Visible keyboard focus with a high-contrast terracotta outline.
- Minimum 42px general control height, with larger mobile targets where practical.
- Hover states are supplemental; essential actions remain available to touch and keyboard users.
- Progress exposes progressbar semantics and numeric values.
- Dialogs expose dialog roles, modal state, and accessible labels.
- Escape closes the global settings dialog.
- Reduced-motion preferences disable non-essential transitions and smooth scrolling.
- Mobile portrait, small-width, and short-landscape layouts receive dedicated breakpoints.

## Responsive behavior

The home screen becomes a single-column composition on tablet/mobile. World cards become a single column on compact phones. Level cards use a two-column grid on narrow screens. The game layout stacks its puzzle and support panels, and the sidebar becomes a compact two-column support area. At very narrow widths, the sidebar becomes one column.

## Quality boundaries

This refinement improves visual hierarchy, typography, spacing, responsive layout, component consistency, focus visibility, and selected semantics. It does not by itself certify WCAG 2.2 AA conformance. Screen-reader testing, contrast measurement, keyboard-only end-to-end testing, real-device testing, and browser QA remain required. Existing game limitations are listed in `TESTING.md`.
