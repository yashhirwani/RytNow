# RytNow - Design Guidelines

## Design Approach: Reference-Based (Social/Real-Time Matching)

**Primary Influences:** Instagram (feed patterns), Tinder (quick interaction model), Meetup (activity cards), Twitter (real-time updates)

**Core Principle:** Create an energetic, spontaneous feeling that encourages immediate action. The design should feel alive, urgent, and social while maintaining clarity for quick decision-making.

---

## Color Palette

**Brand Identity - Vibrant & Energetic:**
- Primary: `280 85% 58%` (Electric Purple) - Represents spontaneity and energy
- Primary Variant: `280 90% 48%` (Deep Purple) - For hover states and emphasis
- Background Dark: `240 10% 8%` (Near Black)
- Background Light: `0 0% 100%` (Pure White)
- Surface Dark: `240 8% 12%` (Dark Gray)
- Surface Light: `240 5% 96%` (Light Gray)
- Accent Success: `142 76% 45%` (Green) - For "I'm in" actions
- Accent Warning: `30 100% 60%` (Energetic Orange) - For expiring soon
- Text Primary Dark: `0 0% 98%`
- Text Primary Light: `240 10% 12%`
- Text Secondary Dark: `240 5% 65%`
- Text Secondary Light: `240 4% 45%`

**Activity Category Colors (Light touch, used sparingly):**
- Sports: `210 100% 55%` (Blue)
- Study: `190 80% 50%` (Teal)
- Travel: `340 90% 55%` (Pink)
- Hangout: `45 95% 55%` (Gold)

---

## Typography

**Font Stack:**
- Primary: 'Inter' (via Google Fonts CDN) - Clean, modern, excellent readability
- Accent: 'DM Sans' (via Google Fonts CDN) - For headings and emphasis

**Scale:**
- Headings H1: text-3xl font-bold (DM Sans)
- Headings H2: text-2xl font-semibold (DM Sans)
- Body Large: text-base font-medium (Inter)
- Body Regular: text-sm font-normal (Inter)
- Caption: text-xs font-normal (Inter)
- Button Text: text-sm font-semibold uppercase tracking-wide (DM Sans)

---

## Layout System

**Spacing Units:** Use Tailwind spacing of **2, 3, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: my-8 to my-12
- Card gaps: gap-4
- Icon margins: mr-2 or mr-3

**Grid System:**
- Mobile: Single column, full-width cards with px-4 container
- Tablet: 2-column grid for intent cards
- Desktop: 3-column grid max, centered with max-w-6xl container

**Key Measurements:**
- Bottom Nav Height: h-16
- Intent Card Height: min-h-28
- Profile Avatar: w-12 h-12 (feed) / w-24 h-24 (profile page)
- FAB Size: w-14 h-14

---

## Component Library

### Navigation
**Bottom Navigation Bar:**
- Fixed position at bottom (fixed bottom-0)
- Three icons: Home, Create, Profile
- Active state: primary color with slight scale
- Background: blur backdrop with border-top
- Icons: Use Heroicons outline (24px)

**Floating Action Button (FAB):**
- Position: fixed bottom-20 right-4
- Size: w-14 h-14 rounded-full
- Primary gradient background
- Plus icon (Heroicons) centered
- Shadow: shadow-2xl
- Pulse animation on new intent available

### Intent Cards (Core Component)
**Structure:**
- Rounded-2xl with gradient border (2px)
- Background: surface color with subtle gradient overlay
- Padding: p-5
- Time badge: Absolute top-right, rounded-full pill
- Category icon: Top-left, colored based on activity type
- Title: Bold, text-lg, 2 line max with ellipsis
- Location: Small text with pin icon
- Time remaining: Visual progress bar at bottom
- "I'm in" button: Prominent, green accent
- User avatar cluster: Show 2-3 participants (if any)

**States:**
- Default: Subtle shadow
- Expiring (<15 min): Orange glow border, pulsing
- Joined: Green checkmark badge, reduced opacity

### Buttons & CTAs
**Primary Button:**
- bg-primary with hover:brightness-110
- Rounded-full for main actions
- px-8 py-3 for standard size
- Shadow-lg with hover:shadow-xl transition

**"I'm in" Button:**
- bg-green-500 text-white
- Rounded-full, font-semibold
- Icon: Heroicons check-circle
- Haptic feedback feel (quick scale animation)

**Outline Button (on images/dark backgrounds):**
- border-2 border-white/80
- Backdrop blur: backdrop-blur-md
- bg-white/10 
- No hover interactions (button handles it)

### Real-time Elements
**Live Indicator:**
- Pulsing red dot (w-2 h-2) next to "Live" text
- Animation: pulse infinite (Tailwind)
- Position: Top of feed, sticky

**New Intent Toast:**
- Slide in from top
- Blur background: backdrop-blur-lg
- Dismissible with X icon
- Auto-dismiss after 4 seconds

### Forms
**Create Intent Form:**
- Clean, stepped approach (multi-step feel)
- Large input fields with icons
- Location: Input with current location suggestion
- Time: Quick select buttons (15min, 30min, 1hr) + custom
- Category: Icon grid selection
- Bottom: Large "Broadcast Intent" button

**Auth Forms:**
- Centered card with max-w-md
- Social login prominent at top
- Divider: "or continue with email"
- Input fields: Large, rounded-lg, icon prefix
- Password: Toggle visibility icon

### Profile Components
**User Card:**
- Circular avatar with border-4 border-primary
- Name: text-xl font-bold
- Interests: Pill badges with category colors
- Stats row: Intents Created | Joined | Success Rate

**History List:**
- Timeline view with connector lines
- Past intents: Muted colors
- Active intents: Full color
- Expandable for details

---

## Images

**Hero Section (Landing/Login Page):**
- Large hero image showing diverse group of people engaged in spontaneous activities (playing sports, studying together, sharing a ride)
- Image treatment: Subtle purple overlay (mix-blend-multiply) at 40% opacity
- Positioning: Background cover, centered
- Text overlay: Large bold headline "Find Your Tribe, Right Now" with CTA buttons on blurred backdrop

**Intent Cards:**
- Small thumbnail icons for activity categories (sports, study, travel, hangout)
- User avatars: Circular, stacked overlap for multiple participants
- No large images in cards to maintain feed speed and clarity

**Profile:**
- User profile photo: Large circular avatar
- Background: Optional cover image with blur effect

---

## Animations & Interactions

**Micro-interactions (Use Sparingly):**
- Intent card entrance: Slide up with fade (duration-300)
- "I'm in" button: Scale pulse on tap (scale-95 active:scale-100)
- FAB: Gentle bounce on new intent (animate-bounce, once)
- Live indicator: Continuous subtle pulse
- Pull to refresh: Elastic bounce

**Transitions:**
- Page transitions: Slide left/right (mobile feel)
- Modal/overlay: Fade + scale from center
- All transitions: duration-200 to duration-300 (quick, snappy)

**NO Animations on:**
- Feed scrolling
- Text rendering
- Navigation switching

---

## Accessibility & Dark Mode

**Dark Mode (Default):**
- Deep background colors as specified
- Sufficient contrast ratios (4.5:1 minimum for text)
- Form inputs: bg-surface-dark with border highlight on focus
- Reduce bright whites to warm grays

**Light Mode:**
- Flip to light background colors
- Reduce primary saturation slightly
- Maintain category colors consistency

**Accessibility:**
- All interactive elements min 44px touch target
- Focus rings: 2px ring-offset-2 ring-primary
- Screen reader labels for icons
- Keyboard navigation support
- Color-blind friendly: Don't rely solely on color for status

---

## Responsive Behavior

**Mobile (< 768px):**
- Single column layout
- Full-width intent cards with px-4
- Bottom nav always visible
- FAB positioned bottom-20 right-4
- Larger touch targets

**Tablet (768px - 1024px):**
- 2-column intent grid
- Sidebar for filters
- FAB moves to bottom-24 right-8

**Desktop (> 1024px):**
- 3-column intent grid max
- Side panels for profile/filters
- Max container width: max-w-6xl
- FAB at bottom-24 right-12

---

## Key UX Patterns

1. **Speed is Priority:** Every interaction <300ms response time feel
2. **Glanceable Information:** Users decide in 2 seconds - make it count
3. **Urgency Indicators:** Visual cues for time-sensitivity
4. **Zero Friction Matching:** Tap "I'm in" = Done. No confirmations.
5. **Real-time Feedback:** Instant UI updates via Socket.IO
6. **Progressive Disclosure:** Show essential info first, details on tap
7. **Optimistic UI:** Show actions immediately, sync in background