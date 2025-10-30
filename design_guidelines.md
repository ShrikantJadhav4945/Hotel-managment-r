# StayEase Plus Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by Airbnb and Booking.com, adapted for multi-category booking platform (Hotels, Gyms, Cafes). This experience-focused platform prioritizes visual storytelling and seamless booking flows.

## Core Design Principles
1. **Visual-First Experience**: Hero imagery and listing photos drive engagement
2. **Category Clarity**: Clear visual distinction between Hotels, Gyms, and Cafes
3. **Trust Building**: Prominent reviews, ratings, and owner profiles
4. **Conversion-Optimized**: Frictionless booking flows with clear CTAs

---

## Typography System

**Font Stack**: 
- Primary: 'Inter' (Google Fonts) - Clean, modern sans-serif for UI
- Headings: 'Plus Jakarta Sans' (Google Fonts) - Slightly geometric for impact

**Hierarchy**:
- Hero Headlines: `text-5xl md:text-6xl font-bold` (Plus Jakarta Sans)
- Page Titles: `text-3xl md:text-4xl font-bold`
- Section Headers: `text-2xl md:text-3xl font-semibold`
- Card Titles: `text-xl font-semibold`
- Body Text: `text-base font-normal leading-relaxed`
- Captions/Meta: `text-sm font-medium`
- Micro-copy: `text-xs`

---

## Layout & Spacing System

**Spacing Units**: Tailwind units of **2, 4, 8, 12, 16, 20** (p-2, p-4, p-8, p-12, p-16, p-20, etc.)

**Container Strategy**:
- Max-width: `max-w-7xl mx-auto px-4 md:px-8`
- Section Padding: `py-12 md:py-20`
- Card Padding: `p-4 md:p-6`

**Grid Patterns**:
- Listing Cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`
- Category Sections: `grid grid-cols-1 lg:grid-cols-3 gap-8`
- Dashboard Layouts: `grid grid-cols-1 lg:grid-cols-4 gap-6` (sidebar + main content)

---

## Component Library

### Navigation
**Main Header**:
- Fixed top navigation: `sticky top-0 z-50`
- Height: `h-16 md:h-20`
- Logo (left), Search bar (center), User menu + "List Your Property" button (right)
- Mobile: Hamburger menu with slide-out drawer
- Include category pills below header: Hotels | Gyms | Cafes (horizontally scrollable on mobile)

### Hero Section
**Landing Page Hero**:
- Full-width with background image overlay: `h-[500px] md:h-[600px]`
- Centered content with search interface
- Hero headline + subtext + prominent search box
- Search box includes: Location input, Date pickers, Category selector, "Search" button with blur backdrop: `backdrop-blur-md bg-white/90`

### Listing Cards
**Card Structure** (Airbnb-inspired):
- Image carousel at top (aspect-ratio-4/3 with rounded-t-2xl)
- Image hover: Subtle scale transform
- Wishlist heart icon (top-right absolute positioned)
- Content padding: `p-4`
- Title (truncate after 2 lines), Location with pin icon, Rating with stars + review count, Price (bold, prominent) + "per night/session/hour"

### Category Sections
**Home Page Sections**:
- "Top Hotels", "Featured Gyms", "Popular Cafes" - each as dedicated section
- Section header with "View All" link
- Horizontal scroll on mobile, grid on desktop
- 8-12 cards per category on home page

### Booking Interface
**Booking Panel**:
- Sticky sidebar on desktop: `lg:sticky lg:top-24`
- Card with: Pricing summary, Date/time selector (calendar), Guest/slot picker, Total calculation, "Reserve" button (full-width, prominent)
- Mobile: Fixed bottom sheet with expand-collapse

### Dashboard Layouts

**User Dashboard**:
- Sidebar navigation: `w-64` with: My Bookings, Favorites, Reviews, Profile
- Main content area: Tab-based interface
- Booking cards with: Venue image thumbnail, Booking details, Status badge, Action buttons (View, Cancel, Review)

**Owner Dashboard**:
- Sidebar: My Listings, Add New, Bookings Received, Reviews, Analytics
- Listing management table with: Image thumbnail, Title, Category badge, Status toggle, Action buttons (Edit, Delete, View)
- "Add Listing" wizard: Multi-step form with progress indicator

### Forms & Inputs
**Form Elements** (shadcn-ui):
- Input fields: `h-12` with rounded corners, subtle borders
- Labels: Above inputs with `text-sm font-medium mb-2`
- Date pickers: Calendar dropdown
- Image upload: Drag-and-drop zone with preview thumbnails in grid
- Validation: Inline error messages below fields

### Review Components
**Review Cards**:
- User avatar (left), Name + date (top), Star rating, Review text (max 3 lines with "Read more"), Owner response section (if exists)
- Overall rating: Large number with star breakdown chart

### Filters & Search
**Filter Sidebar**:
- Collapsible sections: Price range (slider), Location (checkbox list), Amenities, Rating (star selector)
- "Apply Filters" sticky button at bottom
- Mobile: Full-screen overlay

---

## Page-Specific Layouts

### Home Page
1. Hero with search (600px height)
2. Category quick-access cards (Hotels, Gyms, Cafes) - 3 columns with icons
3. "Featured Hotels" section (horizontal scroll)
4. "Top-Rated Gyms" section (grid)
5. "Popular Cafes Near You" (grid)
6. Trust section: Stats (# of listings, happy customers, reviews) - 4 columns
7. "List Your Property" CTA banner with background image
8. Footer: Links, social, newsletter signup

### Listing Details Page
- Image gallery (large main image + thumbnail grid)
- Two-column layout: Left (details, amenities, description, map, reviews), Right (booking panel - sticky)
- Breadcrumb navigation at top

### Search Results Page
- Filter sidebar (left, collapsible on mobile)
- Results grid (right) with sort dropdown
- Map toggle button (show/hide map view)

---

## Icons & Assets
**Icon Library**: Heroicons (via CDN)
- Navigation: Magnifying glass (search), User circle, Bars-3 (menu), Heart (wishlist)
- Listings: Star (rating), Map pin (location), Calendar (dates), Users (capacity)
- Actions: Pencil (edit), Trash (delete), Eye (view), Plus (add)

**Images**:
- Hero: Large, high-quality lifestyle image showing people enjoying hotels/gyms/cafes (1920x600)
- Listing Cards: Professional photos of venues (800x600 recommended)
- Category Icons: Custom icons for Hotel (bed), Gym (dumbbell), Cafe (coffee cup)
- Trust Section: Small accent images showing happy customers

**Image Placement**:
- Landing hero: Full-width background with overlay
- All listing cards require primary image
- Listing detail pages: 5-8 images minimum
- Owner profile: Avatar/logo upload

---

## Interactions (Minimal)
- Card hover: Subtle shadow increase + slight image scale (1.05)
- Button hover: Managed by shadcn-ui components
- Image carousel: Smooth swipe/arrow navigation
- Filters: Instant results update (debounced)
- Form validation: Real-time feedback

---

## Responsive Strategy
**Breakpoints**: sm:640px, md:768px, lg:1024px, xl:1280px

**Mobile-First Adjustments**:
- Stack grids to single column
- Hide sidebar, show as slide-out menu
- Booking panel becomes bottom sheet
- Search bar condenses to icon, expands on tap
- Image carousels: Full-width swipe

This design creates a modern, trustworthy booking platform with clear visual hierarchy, intuitive navigation, and conversion-optimized user flows across all device sizes.