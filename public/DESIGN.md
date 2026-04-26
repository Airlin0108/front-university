---
name: Academic Precision
colors:
  surface: '#fbf8ff'
  surface-dim: '#dbd9e2'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2fc'
  surface-container: '#efedf6'
  surface-container-high: '#e9e7f0'
  surface-container-highest: '#e3e1ea'
  on-surface: '#1a1b22'
  on-surface-variant: '#454652'
  inverse-surface: '#2f3037'
  inverse-on-surface: '#f2eff9'
  outline: '#757684'
  outline-variant: '#c5c5d4'
  surface-tint: '#4355b9'
  primary: '#24389c'
  on-primary: '#ffffff'
  primary-container: '#3f51b5'
  on-primary-container: '#cacfff'
  inverse-primary: '#bac3ff'
  secondary: '#785900'
  on-secondary: '#ffffff'
  secondary-container: '#fdc003'
  on-secondary-container: '#6c5000'
  tertiary: '#6c3400'
  on-tertiary: '#ffffff'
  tertiary-container: '#8f4700'
  on-tertiary-container: '#ffc7a2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dee0ff'
  primary-fixed-dim: '#bac3ff'
  on-primary-fixed: '#00105c'
  on-primary-fixed-variant: '#293ca0'
  secondary-fixed: '#ffdf9e'
  secondary-fixed-dim: '#fabd00'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5b4300'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb784'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#fbf8ff'
  on-background: '#1a1b22'
  surface-variant: '#e3e1ea'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-tabular:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-page: 40px
  section-gap: 48px
---

## Brand & Style

This design system centers on a **Corporate / Modern** aesthetic tailored specifically for educational administration. The brand personality is authoritative yet accessible, evoking a sense of stability and institutional trust. It prioritizes clarity over decoration, ensuring that complex data sets remain legible and actionable for administrators. 

The emotional response should be one of "calm control"—reducing the cognitive load of high-stakes educational management through structured layouts and a disciplined visual hierarchy. High-quality whitespace and a strictly functional use of color distinguish this system from more playful student-facing applications.

## Colors

The palette is anchored by **Deep Indigo**, used strategically for navigation, primary actions, and brand identification to signal professionalism. **Soft Amber** serves as a high-visibility accent color, reserved exclusively for secondary actions, highlight states, or "attention-required" status indicators without being alarming.

The background uses a series of cool-toned neutrals to separate functional areas. Text is rendered in a deeply desaturated indigo rather than pure black to maintain a sophisticated, cohesive feel while ensuring WCAG AA compliance for data readability.

## Typography

This design system utilizes **Inter** for its exceptional legibility and comprehensive font features, particularly its tabular figures which are essential for administrative data grids. 

Headlines use a tighter letter-spacing and heavier weights to provide clear section anchoring. Body text is optimized for long-form reading of student records and reports, while labels utilize a slightly increased letter-spacing and uppercase styling to differentiate metadata from content.

## Layout & Spacing

The system employs a **Fixed Grid** model for large screens, centering content within a 1440px container to prevent eye strain on ultra-wide monitors. A standard 12-column structure is used, with 24px gutters providing ample breathing room between data widgets.

Navigation is handled via a persistent left-hand sidebar for administrators, allowing for a deep hierarchy of tools. Spacing follows a strict 8px linear scale to ensure rhythmic consistency across complex forms and dashboards.

## Elevation & Depth

Visual hierarchy is established through **Ambient Shadows** and tonal layering. The primary canvas is the lowest layer (`#F8F9FA`). Individual modules and data cards sit on the middle layer, using white backgrounds and a "soft-depth" shadow: `0px 2px 4px rgba(63, 81, 181, 0.05), 0px 10px 20px rgba(63, 81, 181, 0.04)`.

The use of a subtle indigo tint in the shadows keeps the elevation feeling integrated with the brand color. Overlays and dropdown menus use a more pronounced elevation to signal immediate priority and physical proximity to the user.

## Shapes

The shape language is **Soft** and disciplined. A 0.25rem (4px) base radius is applied to standard inputs and small buttons, while cards and larger containers use a 0.5rem (8px) radius. This approach balances the efficiency of a grid-based administrative tool with a modern, approachable feel. Extreme roundedness is avoided to maintain a professional, institutional character.

## Components

### Buttons
Primary buttons use the Deep Indigo background with white text. Secondary buttons utilize a ghost style with an Indigo border or the Soft Amber background for high-priority secondary tasks like "Export" or "Edit."

### Cards
Cards are the primary container for data. They must feature a subtle 1px border (`#E0E4F5`) in addition to the ambient shadow to ensure edges are defined even on high-brightness monitors.

### Input Fields
Standardized with a 1px border. On focus, the border transitions to Deep Indigo with a soft 2px outer glow in the same hue. Labels are always positioned above the field for maximum scanability.

### Data Tables
Tables are high-density but use alternating row stripes in a very faint indigo tint. Column headers use the `label-sm` typography style to remain distinct from the data rows.

### Status Chips
Used to indicate student or system status. These use a desaturated background color with high-contrast text (e.g., a soft green background with dark green text for "Active").

### Admin-Specific Components
- **Global Search Bar:** Persistent in the top navigation for quick access to student or staff records.
- **Progress Indicators:** Linear bars using the primary indigo for multi-step administrative workflows.
- **Filter Drawers:** Slide-out panels for refining large datasets without losing page context.