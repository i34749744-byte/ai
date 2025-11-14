# Design Guidelines: Professional Recommendations Platform with Live Chat

## Design Approach
**Selected System**: Material Design with Linear-inspired minimalism
**Rationale**: Utility-focused application for industry professionals requiring efficient information discovery and real-time communication. Clean, professional aesthetic prioritizing usability over decorative elements.

## Core Design Elements

### A. Typography
- **Primary Font**: Inter (Google Fonts)
- **Headings**: 
  - H1: 2.5rem, font-weight 700 (page titles)
  - H2: 1.875rem, font-weight 600 (section headers)
  - H3: 1.25rem, font-weight 600 (card titles)
- **Body**: 1rem, font-weight 400, line-height 1.6
- **Small/Meta**: 0.875rem, font-weight 500 (labels, timestamps)

### B. Layout System
**Spacing Units**: Tailwind units 2, 4, 6, 8, 12, 16
- Component padding: p-6 to p-8
- Section margins: mb-8 to mb-12
- Card spacing: gap-6
- Container max-width: max-w-7xl

### C. Component Library

**Dashboard Layout**
- Sidebar navigation (w-64, fixed left)
- Main content area (ml-64, p-8)
- Top bar with user profile and quick actions (h-16, fixed top)

**Recommendation Cards**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Card structure: rounded-lg border with p-6
- Card elements: Icon/image top, title (h3), description text, metadata tags, action button bottom
- Hover state: subtle shadow elevation

**Live Chat Widget**
- Fixed position bottom-right (bottom-6 right-6)
- Collapsed state: Circular button (w-14 h-14) with message icon
- Expanded state: Card (w-96 h-[500px]) with rounded-2xl
- Chat structure: Header with close button, scrollable message area, input field at bottom
- Messages: Left-aligned (support), right-aligned (user)

**User Profile/Preferences**
- Two-column layout: Profile info left (w-1/3), preferences form right (w-2/3)
- Preference categories: Checkbox groups with category headers
- Industry selector: Dropdown or radio group
- Save button: Bottom-right, primary action style

**Navigation**
- Vertical sidebar: Logo top, nav items with icons and labels
- Active state: Background highlight, left border accent
- Items: Dashboard, Recommendations, Preferences, Support

**Forms & Inputs**
- Input fields: h-10 to h-12, rounded-md border
- Labels: Above input, font-weight 500, mb-2
- Buttons: h-10 to h-12, rounded-md, px-6
- Primary button: Solid fill, secondary: Outline

**Data Display**
- Tables: Simple borders, alternating row backgrounds
- Stat cards: 2x2 or 4-column grid, large number display with label below
- Tag/badge elements: Small rounded-full pills for categories

### D. Animations
**Minimal, purposeful only**:
- Chat widget: Slide up on open (duration-200)
- Card hover: Subtle shadow transition (duration-150)
- Button states: Quick opacity change (duration-100)
- NO page transitions, parallax, or decorative animations

## Images
**Hero Section**: None - this is a utility dashboard, not a marketing page
**Recommendation Cards**: Small thumbnail images (64x64 or 80x80) as visual identifiers
**User Profiles**: Avatar images (circular, 40x40 for nav, 96x96 for profile page)
**Empty States**: Simple iconography, no large illustrations

## Page-Specific Layouts

**Dashboard Page**
- Top stats row: 4 stat cards (grid-cols-4)
- Recent recommendations section: 2x3 card grid
- Activity feed sidebar (right column, w-80)

**Recommendations Page**
- Filter bar top: Industry dropdown, category checkboxes, search input
- Main grid: 3-column card layout, infinite scroll or pagination

**Preferences Page**
- Profile section top (card with avatar, name, email)
- Preferences form below: Multi-section with category groups
- Save button fixed bottom or at form end

**Live Chat Interface**
- Messages: Avatar + text bubbles with timestamps
- Input: Text field with send button, file upload icon
- Header: "Support Chat" title, minimize/close buttons

## Critical Constraints
- No decorative gradients or patterns
- Maintain consistent spacing throughout
- All interactive elements clearly identifiable
- Fast load times - minimal asset usage
- Mobile responsive: Stack columns, collapsible sidebar