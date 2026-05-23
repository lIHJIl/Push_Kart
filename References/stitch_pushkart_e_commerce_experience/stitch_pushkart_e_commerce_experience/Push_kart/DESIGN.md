---
name: Kinetic Commerce
colors:
  surface: '#f8f9ff'
  surface-dim: '#d7dae2'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f4fb'
  surface-container: '#ebeef6'
  surface-container-high: '#e5e8f0'
  surface-container-highest: '#dfe2ea'
  on-surface: '#181c21'
  on-surface-variant: '#424752'
  inverse-surface: '#2c3137'
  inverse-on-surface: '#eef1f9'
  outline: '#737783'
  outline-variant: '#c2c6d3'
  surface-tint: '#235cb1'
  primary: '#235cb1'
  on-primary: '#ffffff'
  primary-container: '#6495ed'
  on-primary-container: '#002d63'
  inverse-primary: '#acc7ff'
  secondary: '#914b21'
  on-secondary: '#ffffff'
  secondary-container: '#fea371'
  on-secondary-container: '#77370d'
  tertiary: '#525d80'
  on-tertiary: '#ffffff'
  tertiary-container: '#8995bb'
  on-tertiary-container: '#212d4d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#acc7ff'
  on-primary-fixed: '#001a40'
  on-primary-fixed-variant: '#004492'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb68f'
  on-secondary-fixed: '#331100'
  on-secondary-fixed-variant: '#74350a'
  tertiary-fixed: '#dae2ff'
  tertiary-fixed-dim: '#bac5ee'
  on-tertiary-fixed: '#0d1a39'
  on-tertiary-fixed-variant: '#3a4667'
  background: '#f8f9ff'
  on-background: '#181c21'
  surface-variant: '#dfe2ea'
  nav-bg: '#6495ED'
  heading-navy: '#1E2A4A'
  urgency-amber: '#ED9564'
  surface-soft-blue: '#F4F7FF'
  accent-sky: '#C1E9FF'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

This design system is engineered for a high-velocity, customer-centric e-commerce experience. The brand personality is **energetic, friendly, and dependable**, bridging the gap between digital convenience and physical delivery. It targets a modern, time-sensitive demographic that values efficiency without sacrificing a human touch.

The visual style is **Modern Flat with Kinetic Accents**. It utilizes clean, vibrant surfaces punctuated by "motion motifs"—subtle speed lines and package textures that suggest movement. A flat cartoon mascot acts as the brand ambassador, providing a whimsical yet professional guide through the shopping journey. Visual interest is generated through interaction-driven depth (scaling and lifting) rather than heavy static shadows, maintaining a lightweight and performant feel.

## Colors

The palette is anchored by **Cornflower Blue**, used strategically for brand recognition in the navigation and primary action points. **Warm Amber** serves as the high-contrast "urgency" color, reserved exclusively for conversion-critical elements like "Add to Cart" buttons, limited-time offers, and notification badges.

The background uses a **Soft Blue-White** to reduce eye strain and provide a more premium feel than pure white, while **Dark Navy** provides the necessary typographic weight for legibility in headings and structural grounding in the footer. 

**Color Application:**
- **Primary:** Navigation bars, primary buttons, and mascot apparel.
- **Secondary:** Badges, high-priority CTAs, and sale highlights.
- **Surface:** Main application background.
- **Text:** Dark Navy for hierarchy; Slate for secondary metadata.

## Typography

The design system utilizes **Plus Jakarta Sans** (as a high-performance alternative to Poppins) to maintain a friendly, geometric, and modern aesthetic. 

**Hierarchy Rules:**
- **Headings:** Always use Bold (700+) weights in Dark Navy to ensure strong scannability.
- **Body Text:** Uses Regular (400) weight for long-form descriptions to ensure breathability.
- **Micro-copy:** Labels and badges use Semi-Bold (600) to maintain legibility at smaller scales.
- **Motion:** On interactive headers, a slight weight increase or color shift to Cornflower Blue can be used to signify active states.

## Layout & Spacing

The layout follows a **12-column fluid grid** for desktop and a **single-column fluid layout** for mobile. The system relies on a consistent 8px spatial rhythm.

**Breakpoints:**
- **Mobile (<768px):** 16px side margins, vertical stacking for product cards.
- **Tablet (768px - 1024px):** 24px margins, 2-column product grids.
- **Desktop (>1024px):** 40px margins, 4-column product grids with a max container width of 1280px.

**Rhythm:**
Use 16px (2 units) for internal component padding and 32px (4 units) for section vertical spacing to maintain an airy, approachable feel.

## Elevation & Depth

This system avoids heavy, realistic shadows in favor of **Tonal Elevation** and **Interaction-Driven Depth**. 

- **Resting State:** Elements are flat with a thin 0.5px border in a slightly darker shade of the surface color to define boundaries.
- **Hover State (Cards):** Cards utilize a `translateY(-5px)` lift and a soft, diffused Cornflower Blue shadow (`0px 10px 20px rgba(100, 149, 237, 0.15)`).
- **Active State (Buttons):** Buttons scale by `1.03x` on hover to provide tactile feedback and signal "energy."
- **Z-Index Layers:** Sticky navigation resides at the highest tier, followed by modals/toasts, and finally the content grid.

## Shapes

The shape language is defined by **exaggerated softness**. Consistent with the friendly brand personality, UI elements feature generous radii.

- **Standard Components:** Buttons, input fields, and small cards use a **14px** radius.
- **Large Containers:** Product hero sections and large promo cards use an **18px** radius.
- **Borders:** All bordered elements use a consistent **0.5px** width. This creates a "refined flat" look that feels precise rather than heavy.
- **Icons:** Should follow a rounded-corner style to match the container language.

## Components

### Buttons
- **Primary:** Cornflower Blue background, white text, 14px radius. Scale 1.03x on hover.
- **Urgency (CTA):** Warm Amber background, white text. Reserved for "Checkout" and "Buy Now."
- **Secondary:** Ghost style with a 0.5px Cornflower Blue border.

### Cards
- **Product Cards:** Soft Blue-White background. 18px radius. On hover, apply the 5px lift and soft blue shadow.
- **Image Treatment:** Product photos should have a subtle 0.5px border or be placed on a clean white background within the card.

### Input Fields
- **Search/Forms:** 14px radius, 0.5px border in #C1E9FF. On focus, border changes to Cornflower Blue with a subtle outer glow.

### Chips & Badges
- **Status Badges:** Pill-shaped (fully rounded). Use Warm Amber for "Low Stock" and Cornflower Blue for "New Arrival."

### Mascot & Motifs
- **Mascot Placement:** Position the delivery rider mascot near success messages or empty states (e.g., empty cart). 
- **Motion Lines:** Use subtle, light-blue diagonal strokes behind product images or as section dividers to imply speed and delivery efficiency.