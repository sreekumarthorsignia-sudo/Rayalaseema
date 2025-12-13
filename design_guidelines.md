# Design Guidelines for Rayalaseema.info

## Design Approach

**Reference-Based with Cultural Identity**: Drawing inspiration from modern cultural platforms like National Geographic, UNESCO World Heritage sites, and educational platforms like Khan Academy, while infusing regional Rayalaseema aesthetics. Avoiding bureaucratic government website patterns in favor of warm, approachable, culturally-proud design.

## Core Design Principles

1. **Cultural Warmth**: Use warm, earthy tones reflecting Rayalaseema's landscape (terracotta, sandstone, deep ochres, sunset oranges)
2. **Trust Through Clarity**: Clean layouts with generous whitespace, clear hierarchy, no clutter
3. **Regional Pride**: Incorporate subtle traditional patterns (kolam-inspired borders, temple architecture motifs) as accent elements
4. **Accessibility First**: High contrast ratios, readable fonts, mobile-optimized for rural connectivity

## Typography

**Primary Font**: Inter or Poppins (Google Fonts) - modern, highly legible, excellent multilingual support
- Hero Headlines: 48px-64px, font-weight: 700
- Section Titles: 32px-40px, font-weight: 600
- Body Text: 16px-18px, font-weight: 400, line-height: 1.6
- Captions: 14px, font-weight: 400

**Telugu Font**: Noto Sans Telugu (Google Fonts) for bilingual content
- Maintain same size hierarchy as English

## Layout System

**Spacing Units**: Consistently use Tailwind units of **4, 6, 8, 12, 16, 20, 24** (e.g., p-4, gap-8, mt-12, py-20)

**Container Strategy**:
- Full-width sections: w-full with inner max-w-7xl mx-auto px-6
- Content sections: max-w-6xl mx-auto
- Text content: max-w-3xl for optimal readability

**Grid Patterns**:
- District cards: 4 columns desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Tourism attractions: 3 columns (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Learning resources: 2 columns (grid-cols-1 lg:grid-cols-2)

## Component Library

### Navigation
- Sticky header with bilingual toggle (Telugu/English)
- Clean horizontal menu: Home | Districts | Tourism | Learn | Services | Contact
- Mobile: Hamburger menu with smooth slide-in drawer
- Language switcher: Subtle toggle in top-right

### Hero Section (Home Page)
- Large hero image: Landscape photograph of Rayalaseema region (Gandikota Fort, Horsley Hills, or Lepakshi Temple architecture) with 60vh height
- Overlay: Subtle dark gradient (opacity: 0.4) for text legibility
- Centered headline with mission statement
- CTA buttons with blurred background (backdrop-blur-md bg-white/20)
- Quick district navigation cards below hero

### District Cards
- Card-based design with district images
- Rounded corners (rounded-xl)
- Hover: Subtle lift effect (transform: translateY(-4px), shadow increase)
- Include district name, brief tagline, icon representing key attraction
- Click-through to district page

### Tourism Attraction Cards
- Image-first layout with 16:9 aspect ratio
- Category badge (Temples, Nature, Heritage) in top-left corner
- Title and brief description overlay on hover
- Organized by category sections with clear headings

### Learning Resource Cards
- Icon-led design (Font Awesome icons)
- Boxed layout with light background
- Title, description, "Start Learning" link
- No imagery needed - focus on clarity

### Services Section
- Professional, transparent layout
- Service cards with descriptive icons
- Clear "Request Quote" CTAs with distinct styling from free content
- Portfolio examples in grid layout

### Contact Form
- Simple, friendly form design
- Clear labels, adequate spacing (gap-6 between fields)
- Dropdown for inquiry type (Student Question, Tourism Info, Service Request)
- Submit button with regional accent color

### Footer
- Multi-column layout (4 columns desktop, stack on mobile)
- Quick links, district navigation, about mission, contact info
- Language toggle repeated
- Social media icons if applicable
- "No ads, always free" trust message

## District Sub-Pages Structure

### Hero Section
- District-specific landscape image (full-width, 50vh)
- District name as large overlay text
- Breadcrumb navigation

### Content Sections
1. **Overview**: Single column, max-w-3xl, introducing district
2. **Tourism Categories**: Tabbed or sectioned layout
   - Temples & Pilgrimage
   - Historic Sites & Forts
   - Nature & Adventure
3. **Attraction Grid**: 3-column cards with images, names, brief descriptions
4. **Local Culture**: Text with supporting images, festivals, traditions

## Images

**Hero Images** (Essential):
- Home: Panoramic Rayalaseema landscape or iconic temple architecture (Lepakshi or Tirumala)
- Each District Page: District-specific landmark (Anantapur: Lepakshi; Kurnool: Belum Caves; Kadapa: Gandikota Fort; Chittoor: Tirumala Temple)

**Supporting Images**:
- Tourism section: Attraction photographs (temples, forts, natural sites)
- District cards: Representative images for each district
- Services: Optional portfolio examples
- Avoid stock photos; use authentic regional imagery

**Image Treatment**:
- Rounded corners (rounded-lg) for cards
- Full-width for hero sections
- Lazy loading for performance
- Alt text describing cultural/historical significance

## Bilingual Implementation

- Language switcher in header (EN/తెలుగు toggle)
- Side-by-side text in critical sections (headings can show both)
- Telugu script size slightly larger for readability
- Maintain visual hierarchy across languages

## Trust & Transparency Indicators

- "100% Free Resources" badge in Learn section
- "Paid Services" clear label in Services section
- No intrusive ads, pop-ups, or affiliate links
- Mission statement in footer: "Community-driven, non-profit initiative"

## Animations

Minimal, purposeful animations only:
- Smooth page transitions
- Subtle hover states on cards (lift + shadow)
- Navigation menu slide-in
- NO: Parallax scrolling, auto-playing videos, distracting effects

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked navigation)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (full multi-column layouts)

## Accessibility Features

- Semantic HTML throughout
- ARIA labels for navigation and interactive elements
- Keyboard navigation support
- High contrast text (min 4.5:1 ratio)
- Alt text for all images with cultural context
- Focus indicators on interactive elements

This design creates a modern, culturally-proud digital platform that celebrates Rayalaseema's heritage while providing practical, trustworthy resources for students and tourists.