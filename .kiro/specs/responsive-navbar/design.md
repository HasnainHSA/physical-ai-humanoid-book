# Design Document: Responsive Navbar

## Overview

This design document outlines the implementation approach for creating a responsive navbar in the Docusaurus-based Physical AI Book project. The solution leverages Docusaurus's built-in theming system and CSS customizations to achieve the desired behavior: direct navigation links on desktop and a hamburger menu on mobile.

## Architecture

The implementation follows Docusaurus's swizzling pattern for theme customization:

```
┌─────────────────────────────────────────────────────────────┐
│                      Docusaurus Config                       │
│                    (docusaurus.config.ts)                    │
│  - Navbar items configuration                                │
│  - Theme configuration                                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Theme Components                         │
│                                                              │
│  ┌─────────────────┐    ┌─────────────────────────────────┐ │
│  │  Navbar (CSS)   │    │  Sidebar (existing sidebars.ts) │ │
│  │  - Desktop view │    │  - Chapter navigation           │ │
│  │  - Mobile view  │    │  - Collapsible categories       │ │
│  └─────────────────┘    └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Custom CSS Overrides                      │
│                    (src/css/custom.css)                      │
│  - Responsive breakpoint styles                              │
│  - Hamburger menu visibility                                 │
│  - Navigation link display rules                             │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### 1. Navbar Configuration (docusaurus.config.ts)

The navbar is configured with the following items structure:

```typescript
navbar: {
  title: 'Physical AI Book',
  logo: { ... },
  items: [
    // Left-positioned items (visible on desktop)
    { type: 'docSidebar', sidebarId: 'mainSidebar', position: 'left', label: 'Docs' },
    { to: '/blog', label: 'Blog', position: 'left' },
    
    // Right-positioned items
    { href: 'https://github.com/...', label: 'GitHub', position: 'right' },
  ],
}
```

### 2. CSS Responsive Rules

The responsive behavior is controlled through CSS media queries at the 996px breakpoint:

```
Desktop (> 996px):
┌──────────────────────────────────────────────────────────────┐
│ [Logo] Physical AI Book    [Docs] [Blog]         [GitHub] 🌙 │
└──────────────────────────────────────────────────────────────┘

Mobile (≤ 996px):
┌──────────────────────────────────────────────────────────────┐
│ [Logo] Physical AI Book                              [☰] 🌙  │
└──────────────────────────────────────────────────────────────┘
         │
         └──► Opens sidebar with: Docs, Blog, GitHub
```

### 3. Component Hierarchy

```mermaid
graph TD
    A[Navbar] --> B[NavbarContent]
    B --> C[NavbarLogo]
    B --> D[NavbarItems - Left]
    B --> E[NavbarItems - Right]
    B --> F[NavbarMobileSidebar]
    
    D --> G[DocSidebar Link]
    D --> H[Blog Link]
    
    E --> I[GitHub Link]
    E --> J[ColorModeToggle]
    E --> K[HamburgerMenu - Mobile Only]
    
    F --> L[Mobile Menu Items]
    F --> M[Close Button]
```

## Data Models

No additional data models are required. The implementation uses Docusaurus's existing navbar configuration schema.

## Implementation Strategy

### Phase 1: CSS-Only Approach (Recommended)

The current `custom.css` already contains most of the required styles. The implementation requires refinement of existing CSS rules:

1. **Desktop View (> 996px)**
   - Hide hamburger menu toggle: `.navbar__toggle { display: none !important; }`
   - Show all navbar items inline
   - Ensure proper spacing and alignment

2. **Mobile View (≤ 996px)**
   - Show hamburger menu toggle: `.navbar__toggle { display: flex !important; }`
   - Hide inline navigation links
   - Configure mobile sidebar panel

### Key CSS Selectors

| Selector | Purpose |
|----------|---------|
| `.navbar__toggle` | Hamburger menu button |
| `.navbar__items` | Container for nav links |
| `.navbar__link` | Individual nav link |
| `.navbar-sidebar` | Mobile slide-out panel |
| `.navbar-sidebar__backdrop` | Overlay behind mobile menu |

### Breakpoint Strategy

```css
/* Desktop: Show links, hide hamburger */
@media screen and (min-width: 997px) {
  .navbar__toggle { display: none !important; }
  .navbar__items .navbar__link { display: flex; }
}

/* Mobile: Hide links, show hamburger */
@media screen and (max-width: 996px) {
  .navbar__toggle { display: flex !important; }
  .navbar__items:not(.navbar__items--right) .navbar__link { display: none; }
}
```

## Error Handling

| Scenario | Handling |
|----------|----------|
| CSS not loading | Docusaurus falls back to default navbar behavior |
| JavaScript disabled | Hamburger menu won't function; links remain accessible via URL |
| Breakpoint edge cases | Use consistent 996px breakpoint matching Docusaurus defaults |

## Testing Strategy

### Manual Testing Checklist

1. **Desktop View (> 996px)**
   - [ ] All navigation links visible in navbar
   - [ ] No hamburger menu icon visible
   - [ ] Logo and title properly aligned
   - [ ] GitHub button styled correctly on right side
   - [ ] Color mode toggle functional

2. **Mobile View (≤ 996px)**
   - [ ] Hamburger menu icon visible
   - [ ] Inline navigation links hidden
   - [ ] Tapping hamburger opens sidebar
   - [ ] All links accessible in mobile sidebar
   - [ ] Close button/backdrop closes sidebar
   - [ ] Smooth animation on open/close

3. **Sidebar (Documentation Pages)**
   - [ ] Chapter navigation visible on desktop
   - [ ] Collapsible categories work correctly
   - [ ] Active section highlighted
   - [ ] Mobile sidebar toggle functional

4. **Visual Consistency**
   - [ ] Yellow-orange gradient theme maintained
   - [ ] Glassmorphism effects applied
   - [ ] Smooth transitions between states
   - [ ] No visual glitches during resize

### Browser Testing

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)
