# SURXTECH Landing Page Component

The main React + TypeScript + GSAP component powering **SURXTECH** (`https://www.surxtech.com`), located in Nilakottai, Dindigul, Tamil Nadu, India.

## Sections Included
- **Navigation Bar**: Sticky glassmorphism header linking to `#about`, `#service`, `#project`, `#internship`, `#contact`, with light/dark theme switcher and mobile menu drawer.
- **Hero**: Full-bleed backdrop framed with GSAP ScrollTrigger, word-by-word animated headline, and active-deployment metric card.
- **About SURXTECH & Dual Solutions**: Company overview card, Enterprise Business Solutions vs Student Projects & Guidance cards, and Vision & Mission pillars.
- **Services Showcase Carousel**: Interactive coverflow slider of core IT services (Web Development, App Development, Business Applications, E-Commerce, CRM/ERP, UI/UX, Cloud & DevOps, AI & ML).
- **Student Internship Program**: 4 structured 8–12 week engineering tracks with live capstone deliverables and direct WhatsApp inquiry buttons.
- **Business Applications, CRM & Mobile Solutions**: Detailed 2x2 production stack cards for Enterprise Suite, CRM/ERP, Mobile Apps, and E-Commerce platforms.
- **Capabilities Grid, Brand Manifesto & FAQ Accordion**: Categorized capability cards, core philosophy section, and schema-synced FAQs.
- **CTA, Footer & Direct WhatsApp Contact Modal**: Opens `ContactSheet` from every CTA button and dispatches validated inquiries to `+91 93425 53805` via WhatsApp (`https://wa.me/919342553805`).

## Usage

```tsx
import SurxtechLandingPage from "@/components/ui/surxtech-landing-page"

<SurxtechLandingPage
  brand="SURXTECH"
  tagline="Creative Design. Powerful Code. Smart Apps."
  palette={{ accent: "#7c3aed", soft: "#ede9fe", ink: "#0f172a" }}
/>
```

## Files in This Folder
- `surxtech-landing-page.tsx`: Main component mirrored from `src/components/ui/surxtech-landing-page.tsx`.
- `surxtech-demo.tsx`: Default SURXTECH preview component (`SurxtechDemo`).
- `ironleaf-lifters-demo.tsx`: Rebranded theme/props demo example (`IronleafLiftersDemo`).
