# Portfolio Website Design Guidelines

## Design Approach
**Reference-Based Strategy**: Drawing inspiration from modern developer portfolios (Linear's typography precision, Vercel's clean aesthetics, Dribbble's project showcase patterns) while creating a distinctive personal brand.

## Core Design Elements

### Typography System
- **Primary Font**: Inter or Space Grotesk (via Google Fonts CDN) for headings - bold, confident
- **Body Font**: Inter for all body text - highly readable
- **Hierarchy**:
  - Hero headline: text-5xl md:text-7xl, font-bold, tracking-tight
  - Section titles: text-3xl md:text-4xl, font-semibold
  - Project titles: text-xl md:text-2xl, font-medium
  - Body text: text-base md:text-lg, leading-relaxed
  - Captions/labels: text-sm, uppercase, tracking-wide

### Layout & Spacing System
**Tailwind Units**: Standardize on 4, 6, 8, 12, 16, 20, 24 for consistency
- Section padding: py-16 md:py-24 lg:py-32
- Container: max-w-7xl mx-auto px-6 md:px-8
- Component spacing: gap-8 md:gap-12 for grids
- Card padding: p-6 md:p-8

### Component Library

**Navigation**
- Fixed header with backdrop blur (backdrop-blur-lg bg-white/80 dark:bg-gray-900/80)
- Logo/name on left, nav links center, dark mode toggle + "Hire Me" CTA on right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16 md:h-20

**Hero Section (Home)**
- Full viewport height with centered content (min-h-screen flex items-center)
- Large professional headshot (rounded-full w-32 h-32 md:w-40 md:h-40) positioned above headline
- Animated gradient background or subtle geometric pattern
- Headline + tagline stacked with generous spacing (space-y-6)
- Primary CTA: Large button with shadow-lg and ring effect on focus
- Scroll indicator at bottom (animated bounce)

**About Page Layout**
- Two-column split (lg:grid-cols-2): Profile photo + bio on left, skills grid on right
- Skills: Pill-style badges in flex-wrap (px-4 py-2 rounded-full)
- Education/certifications: Timeline-style with connector lines
- Tools section: Icon grid with tool logos (grid-cols-4 md:grid-cols-6)
- Download Resume: Prominent secondary button with download icon

**Projects Grid**
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Card design: Image preview on top, content below, hover lift effect (hover:shadow-2xl hover:-translate-y-1 transition)
- Each card: Project thumbnail, title, 2-3 line description, tech stack pills, dual CTAs (Live Demo + GitHub)
- Aspect ratio: aspect-video for project thumbnails
- Rounded corners: rounded-xl on all cards

**Contact Form**
- Centered, max-w-2xl container
- Floating label inputs with focus states
- Input styling: rounded-lg border-2 focus:ring-4 focus:border-primary
- Social links: Large icon buttons in a row (w-12 h-12 rounded-full) below form
- Success/error states with animated feedback

**Footer**
- Simple, centered layout
- Quick links + copyright
- Social icons repeated
- py-12 with subtle top border

### Dark/Light Mode Strategy
- Toggle button: Sun/moon icon in header (w-10 h-10 rounded-lg)
- Smooth transitions on all elements (transition-colors duration-200)
- Light mode: bg-white, text-gray-900, soft shadows
- Dark mode: bg-gray-900, text-gray-100, deeper shadows with subtle borders
- Persist preference in localStorage

### Interactions & Animations
**Keep Minimal**:
- Page load: Subtle fade-in-up for main content (opacity + translateY)
- Scroll: Intersection observer for staggered reveals on projects
- Buttons: Scale on hover (hover:scale-105), slight brightness shift
- Cards: Lift effect with shadow expansion
- NO complex scroll animations or parallax effects

### Images Strategy

**Hero Section**
- Professional headshot: High-quality portrait, warm expression, neutral background
- Alternative: Abstract tech-themed background pattern (geometric shapes, code snippets overlay)

**About Page**
- Larger professional photo or candid workspace shot
- Tools section: Use actual tool/tech logos (React, Tailwind, Figma, etc.)

**Projects Page**
- Each project needs a screenshot/mockup (16:9 aspect ratio)
- High-quality, showing key interface elements
- Consider device frames (browser window or mobile frame)

**Placement**: All images should use object-cover with proper aspect ratios, lazy loading (loading="lazy")

### Mobile Responsiveness
- Single column below md: breakpoint
- Larger touch targets (min-h-12) for all interactive elements
- Reduced font sizes and spacing on mobile
- Hamburger navigation below md:
- Project grid: 1 column mobile, 2 tablet, 3 desktop

### Visual Polish
- Shadows: Use shadow-md, shadow-lg, shadow-xl purposefully (NOT shadow on everything)
- Rounded corners: Consistent rounded-xl for cards, rounded-lg for inputs
- Borders: Subtle (border-gray-200 dark:border-gray-800)
- Focus states: Always include ring-4 with theme color for accessibility
- Smooth transitions: transition-all duration-300 on interactive elements

This design creates a polished, professional portfolio that showcases your skills while maintaining excellent usability and visual hierarchy.