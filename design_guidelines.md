# Commercial Truck Jobs - Design Guidelines

## Design Approach
**Selected Approach:** Reference-Based (Stripe/Linear/Modern SaaS inspiration)
**Rationale:** Professional service requiring high trust and credibility. Clean, modern aesthetic signals legitimacy and professionalism crucial for job seekers and employers.

## Core Design Principles
1. **Professional Trust:** Every element should reinforce legitimacy and credibility
2. **Scannable Information:** Job seekers need to quickly assess opportunities
3. **Clear Hierarchy:** Guide users effortlessly through job discovery to application
4. **Mobile Excellence:** Many truck drivers browse on mobile devices

## Color Palette

### Primary Colors
- **Primary Blue:** 217 91% 60% (Brand, CTAs, links)
- **Dark Slate:** 222 47% 11% (Text, headers)
- **Light Background:** 210 40% 98% (Page backgrounds)

### Supporting Colors
- **Gray 600:** 220 9% 46% (Secondary text)
- **Gray 200:** 214 32% 91% (Borders, dividers)
- **Success Green:** 142 71% 45% (Success states, badges)
- **Accent Orange:** 25 95% 53% (Urgent CTAs, featured badges)

### Semantic Colors
- Local Jobs: Blue-themed badges
- Regional Jobs: Green-themed badges  
- OTR Jobs: Orange-themed badges

## Typography

### Font Stack
Primary: Inter, system-ui, -apple-system, sans-serif

### Scale
- **Hero Headline:** text-5xl md:text-6xl font-bold (48px/60px desktop)
- **Page Titles:** text-4xl font-bold (36px)
- **Section Headers:** text-3xl font-semibold (30px)
- **Card Titles:** text-xl font-semibold (20px)
- **Body Text:** text-base (16px)
- **Small Text:** text-sm (14px)
- **Meta Info:** text-xs (12px)

### Weights
- Bold: 700 (headlines, CTAs)
- Semibold: 600 (subheadings)
- Medium: 500 (labels)
- Regular: 400 (body)

## Layout System

### Spacing Scale
**Core Units:** 4, 8, 12, 16, 24, 32, 48, 64px (p-1 through p-16)
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Generous whitespace between sections

### Container Widths
- **Max Content Width:** max-w-7xl (1280px)
- **Article/Form Width:** max-w-3xl (768px)
- **Job Cards Grid:** grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### Responsive Breakpoints
- Mobile: base (< 768px)
- Tablet: md: (768px)
- Desktop: lg: (1024px)
- Wide: xl: (1280px)

## Component Library

### Navigation
- Sticky header with backdrop-blur
- Logo left, navigation center, "Post a Job" CTA right
- Mobile: Hamburger menu with slide-in drawer
- White background with subtle shadow on scroll

### Hero Section
**Layout:** Full-width with background image (blurred truck/highway), dark overlay (bg-black/50)
- Centered content with max-w-4xl
- Large headline + supporting text
- Search bar: Dual input (Location dropdown + Job Type selector) with prominent "Search Jobs" button
- Stats bar below: 4-column grid showing job count, companies, average pay, etc.

### Job Cards
**Style:** White cards with rounded-lg, subtle shadow, hover lift effect
- Company logo placeholder (circle, 48px)
- Job title (text-xl font-semibold)
- Company name (text-gray-600)
- Location with pin icon
- Pay range (text-lg font-bold text-primary)
- Job type badge (colored, rounded-full px-3 py-1)
- Quick facts: Home time, Miles/week (icons + text)
- "View Details" link (text-primary hover:underline)

### Filters Sidebar
- White background with border-r
- Section headers (font-semibold mb-3)
- Checkbox groups with proper spacing
- Slider for pay range with visual feedback
- "Clear Filters" text link

### Forms
- Input fields: border-gray-300, focus:ring-2 focus:ring-primary, rounded-lg
- Labels: font-medium mb-2, text-gray-700
- Textareas: min-h-32
- Select dropdowns: Styled consistently with inputs
- Submit buttons: Full primary styling with loading states

### Buttons
- **Primary:** bg-primary text-white rounded-lg px-6 py-3 hover:bg-primary-dark
- **Secondary:** border-2 border-primary text-primary hover:bg-primary/5
- **On Images:** bg-white/20 backdrop-blur border-white/40 text-white (no custom hover states)

### Blog Articles
- Hero image: Full-width, aspect-video, object-cover
- Content: max-w-3xl mx-auto, prose styling
- Table of contents: Sticky sidebar on desktop
- Proper heading hierarchy with visual distinction
- Related articles: 3-column grid of cards

### Footer
- Dark background (bg-slate-900)
- 4-column grid: Company info, Job categories, Resources, Newsletter signup
- Social icons, copyright
- Back to top link

## Images

### Image Locations & Descriptions
1. **Homepage Hero:** Wide highway/truck scene at sunset/dawn, professional photography, conveys opportunity and freedom (aspect-video or taller)
2. **Featured Jobs:** Company logo placeholders (circular, 64px)
3. **Blog Articles:** Relevant stock photos - CDL training classroom, truck dashboard, driver in cab (aspect-video)
4. **About Page:** Team/office environment or professional truck fleet imagery

## Interactive Elements

### Hover States
- Cards: Subtle lift (transform translateY -2px) + shadow increase
- Links: Underline decoration with color change
- Buttons: Background darkens slightly (built-in states)

### Transitions
- All: transition-all duration-200 ease-in-out
- Keep subtle and professional - avoid flashy animations

### Loading States
- Skeleton screens for job cards (animate-pulse)
- Spinner for search/filter operations

## Unique Design Elements

### Trust Signals
- "Verified Employer" badges on select jobs
- Star ratings/reviews placeholder
- "Posted Today" / "Urgent" labels in accent orange
- Company size indicators

### SEO-Optimized Layout
- Semantic HTML5 structure throughout
- Clear visual hierarchy matching heading hierarchy
- Breadcrumbs on job detail pages
- Schema.org structured data reflected in visual priority

### 404 Page
- Centered content with illustration/icon
- Friendly message: "This route isn't on the map"
- Search bar + "Browse All Jobs" CTA

## Quality Standards
- Pixel-perfect alignment using Tailwind's spacing system
- Consistent border-radius (rounded-lg = 8px throughout)
- Shadow hierarchy: sm for cards, md for modals, lg for dropdowns
- Print-friendly job detail pages
- Accessible color contrast ratios (WCAG AA minimum)

This design creates a professional, trustworthy platform that positions Commercial Truck Jobs as a legitimate industry leader while maintaining excellent usability for job seekers and employers.