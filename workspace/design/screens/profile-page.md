# Design Spec: Agent Profile Link Tree (Mobile-First)

## Overview
A high-converting, premium landing page for real estate agents. Designed to be the "Linktree of Real Estate," focusing on listings and booking. The visual direction reflects "White-Glove Service" through minimalism and luxury color palettes.

## Visual System
- **Background:** Navy (`#001A33`) - Projects stability and trust.
- **Accents:** Gold (`#C8A663`) - Evokes high value and exclusivity.
- **Typography:** 
  - `Cormorant Garamond`: Used for the Agent Name and Section Headers (Heritage/Elegance).
  - `Outfit`: Used for UI and secondary info (Modern/Clean).

## Layout Structure (375px)

### 1. Hero Section (Immersive)
- **Top Margin:** 40px.
- **Headshot:** 96x96px circle, centered. Border: 2px solid `#C8A663`.
- **Name:** `h1` (32px), Cormorant, White, centered.
- **Tagline:** "Luxury Residential Specialist", `body` (16px), Outfit, Gold, centered, uppercase, tracking 0.15em.
- **Whitespace:** Ample breathing room around the headshot to feel "Editorial".

### 2. Primary CTA (Conversion)
- **Button:** "Book a Private Showing" (or "Request Consultation").
- **Style:** Large Gold Button (Full width).
- **Interaction:** Subtle haptic-style scale (0.98) on press.
- **Placement:** High visibility, below the hero.

### 3. Featured Listings (Modular)
- **Section Heading:** "Featured Properties", `h2` (24px), Cormorant, White.
- **List Item:**
  - **Style:** Minimalist "Bento" style cards or clean list links.
  - **Background:** `rgba(255, 255, 255, 0.05)`.
  - **Content:** Property Title + Price (Outfit).
  - **Affordance:** Gold chevron/arrow to indicate "View Details".

### 4. Sticky Contact Bar (Luxury Pattern)
- **Implementation:** A minimalist, fixed footer bar (blur effect) containing quick-action icons: WhatsApp, Email, Call.
- **Benefit:** Ensures the agent is reachable at any point during the scroll without hunting for a contact button.

### 5. Footer
- "Powered by Parcel" -> Muted, 12px, Outfit.

## CSS Implementation Guidelines for Bolt

### Tokens
```css
:root {
  --navy: #001A33;
  --gold: #C8A663;
  --gold-hover: #B69554;
  --white: #FFFFFF;
  --surface: rgba(255, 255, 255, 0.05);
  --border: rgba(200, 166, 99, 0.2);
}
```

### Components
```css
/* Sticky Contact Bar */
.sticky-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 26, 51, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--border);
  padding: 12px 20px;
  display: flex;
  justify-content: space-around;
  z-index: 100;
}

/* Luxury Card Effect */
.listing-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 16px;
  transition: background 0.3s ease;
}
.listing-card:hover {
  background: rgba(255, 255, 255, 0.08);
}
```
