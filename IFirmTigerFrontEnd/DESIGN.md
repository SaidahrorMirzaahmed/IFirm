# Design System Documentation

## Overview

This document outlines the modern design system implemented in the IFirmTiger Orders Management application. The design focuses on creating a beautiful, professional, and user-friendly interface with attention to detail in typography, color, spacing, and animations.

## Design Principles

1. **Modern & Professional**: Clean aesthetics with contemporary design patterns
2. **User-Centric**: Intuitive interactions with clear visual feedback
3. **Accessible**: High contrast ratios and readable typography
4. **Responsive**: Seamless experience across all devices
5. **Performance**: Smooth animations without sacrificing speed

## Color System

### CSS Custom Properties

The design uses a comprehensive CSS variable system for consistent theming:

#### Primary Colors
- `--primary-color: #6366f1` - Indigo (Main brand color)
- `--primary-hover: #4f46e5` - Darker indigo (Hover states)
- `--primary-light: #818cf8` - Light indigo (Accents)
- `--secondary-color: #06b6d4` - Cyan (Secondary brand color)

#### Semantic Colors
- `--success-color: #10b981` - Green (Success states, completed orders)
- `--warning-color: #f59e0b` - Amber (Warnings, pending states)
- `--danger-color: #ef4444` - Red (Errors, cancelled orders)
- `--info-color: #3b82f6` - Blue (Information, processing states)

#### Background Colors
- `--bg-primary: #0f1419` - Main background (dark mode)
- `--bg-secondary: #1a1f2e` - Surface background
- `--bg-tertiary: #232936` - Elevated surfaces
- `--surface: rgba(255, 255, 255, 0.05)` - Translucent surfaces
- `--surface-hover: rgba(255, 255, 255, 0.08)` - Hover states

#### Text Colors
- `--text-primary: #e8eaed` - Main text
- `--text-secondary: #9ca3af` - Secondary text
- `--text-muted: #6b7280` - Muted text

### Dark Mode (Default)
- Deep blue/purple gradient background
- High contrast white text on dark surfaces
- Vibrant accent colors

### Light Mode
- Soft blue gradient background
- Dark text on white surfaces
- Maintained accent colors for consistency

## Typography

### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
```

### Font Weights
- **400** - Regular text
- **500** - Medium (stats, badges)
- **600** - Semi-bold (table headers, buttons)
- **700** - Bold (page titles)

### Text Hierarchy
- **H1**: 2.5em, 700 weight, gradient text
- **Body**: 0.95rem, 400 weight
- **Small**: 0.8-0.85rem, 500 weight
- **Headers**: 0.85rem, 600 weight, uppercase

## Layout & Spacing

### Container
- Max width: 1400px
- Centered with auto margins
- Padding: 2rem (desktop), 1rem (mobile)

### Component Spacing
- Header margin: 2.5rem bottom
- Table to pagination: 2rem gap
- Stats cards: 2rem gap (desktop), 0.75rem (mobile)

### Border Radius
- Large components: 16px
- Buttons: 10px
- Badges: 20px
- Stats cards: 8px

## Components

### Orders Header
- **Background**: Dark surface with border
- **Title**: Gradient text effect (indigo → cyan)
- **Stats**: Pill-shaped cards with icons
- **Shadow**: Large elevation shadow

### Table
- **Container**: Rounded corners, elevated shadow
- **Header**: Gradient background, sticky positioning
- **Rows**: Border-bottom separators, hover effects
- **Cells**: 1.25rem padding, nowrap text
- **Hover**: Slight scale transform, shadow increase

### Status Badges
Visual indicators for order status with color coding:

#### Pending/Awaiting
- Background: `rgba(245, 158, 11, 0.15)`
- Border & Text: Amber (`#f59e0b`)

#### Completed/Delivered/Shipped
- Background: `rgba(16, 185, 129, 0.15)`
- Border & Text: Green (`#10b981`)

#### Cancelled/Failed
- Background: `rgba(239, 68, 68, 0.15)`
- Border & Text: Red (`#ef4444`)

#### Processing/In Progress
- Background: `rgba(59, 130, 246, 0.15)`
- Border & Text: Blue (`#3b82f6`)

### Buttons
- **Base**: Gradient background (indigo)
- **Hover**: Reverse gradient, lift effect, enhanced shadow
- **Active**: Return to base position
- **Disabled**: Muted color, no pointer, opacity 0.4
- **Special Effect**: Shimmer animation on hover

### Pagination
- Contained design with rounded corners
- Arrow indicators (← →)
- Enhanced page info display
- Responsive stacking on mobile

### Loading Spinner
- 60px circular spinner
- Indigo color
- Smooth rotation animation
- Centered with message

### Error State
- Red border accent
- Large heading
- Retry button
- Centered layout

## Animations

### Keyframe Animations

#### fadeIn
```css
from: opacity 0, translateY(20px)
to: opacity 1, translateY(0)
duration: 0.6s
```

#### spin (loading)
```css
to: rotate(360deg)
duration: 1s, infinite
```

### Transitions
- **Buttons**: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- **Table rows**: `all 0.3s ease`
- **Shimmer effect**: `left 0.5s`

### Hover Effects
- Button lift: `translateY(-2px)`
- Row scale: `scale(1.001)`
- Shadow enhancement on hover

## Shadows

Multi-level shadow system:

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
--shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.4)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.5)
```

Light mode uses lighter shadows for subtle depth.

## Responsive Design

### Breakpoint: 768px

#### Mobile Adjustments
- Reduced padding
- Smaller heading (1.8em)
- Stacked layouts
- Full-width buttons
- Smaller table cells
- Vertical stats cards

#### Table Behavior
- Horizontal scroll
- Custom scrollbar
- Minimum width maintained
- Sticky header

## Custom Scrollbar

### Design
- Height: 8px
- Track: Translucent surface
- Thumb: Primary color
- Hover: Darker primary

## Accessibility

### Color Contrast
- Text colors meet WCAG AA standards
- Status badges have visible borders
- Disabled states clearly indicated

### Interactive Elements
- Clear focus states
- Hover feedback
- Disabled cursor changes
- Semantic HTML

## Performance Optimizations

### CSS
- Custom properties for theme switching
- Hardware-accelerated animations (transform, opacity)
- Backdrop-filter for glassmorphism

### Font Loading
- Preconnect to Google Fonts
- Font-display: swap
- Subset loading (400, 500, 600, 700)

## Future Enhancements

Potential design improvements:
1. **Dark mode toggle** - Manual theme switching
2. **Data visualization** - Charts for order statistics
3. **Advanced filters** - Search and filter UI
4. **Bulk actions** - Multi-select with action bar
5. **Export options** - Download data with styled button
6. **Notifications** - Toast messages for actions
7. **Skeleton loading** - Content placeholders
8. **Micro-interactions** - Additional subtle animations
9. **Custom icons** - Replace emojis with icon font
10. **Print styles** - Optimized printing layout

## Design Resources

- **Font**: [Inter by Rasmus Andersson](https://fonts.google.com/specimen/Inter)
- **Color inspiration**: Modern SaaS applications
- **Component patterns**: Material Design, Tailwind UI
- **Animations**: Smooth, natural easing functions

---

*Last updated: [Current Date]*
*Version: 1.0*

