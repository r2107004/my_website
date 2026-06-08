# TicketStream Design Brainstorm

## Chosen Design: Modern SaaS Minimalism with Depth

### Design Movement
**Minimalist Modernism** — Clean, purposeful interfaces inspired by contemporary SaaS platforms (Linear, Vercel, Notion). Emphasizes clarity, hierarchy, and functional elegance with subtle depth and refined interactions.

### Core Principles
1. **Clarity Over Decoration** — Every visual element serves a purpose; information hierarchy is immediately apparent
2. **Subtle Depth & Layering** — Use soft shadows, gentle gradients, and card-based layouts to create visual hierarchy without clutter
3. **Purposeful Motion** — Smooth transitions and micro-interactions that feel responsive and intentional
4. **Accessible Contrast** — High readability with semantic color usage (sky blue for primary actions, orange for urgency/alerts)

### Color Philosophy
- **Sky Blue** (#0EA5E9 / oklch(0.65 0.15 230°)) — Primary action, trust, calm; used for buttons, links, and key UI elements
- **White** (#FFFFFF) — Clean background, breathing room, clarity
- **Orange Accent** (#F97316 / oklch(0.68 0.21 45°)) — Urgency, high-priority tickets, warnings; draws attention without aggression
- **Neutral Grays** — Subtle borders, disabled states, secondary text (oklch-based for accessibility)
- **Soft Shadows** — Depth without drama; cards and modals float subtly above the surface

### Layout Paradigm
**Asymmetric Dashboard with Sidebar Navigation** — Left sidebar for persistent navigation (Dashboard, Tickets, Chat, Knowledge Base), main content area with flexible grid. Dashboard uses a card-based layout with varied card sizes (2-column grid on desktop, responsive on mobile). Ticket queue is a vertical list with inline actions. Conversation threads use a split-pane layout (thread list on left, conversation on right).

### Signature Elements
1. **Floating Cards with Soft Shadows** — All content blocks are cards with subtle `box-shadow: 0 1px 3px rgba(0,0,0,0.08)` and rounded corners (12px)
2. **Status Badges & Priority Tags** — Color-coded badges (orange for urgent, blue for normal, gray for resolved) with rounded pill shapes
3. **Smooth Transitions** — All interactive elements use 150-200ms ease-out transitions for hover states and state changes

### Interaction Philosophy
- **Hover States** — Subtle lift effect on cards (transform: translateY(-2px)), background color shift on buttons
- **Active States** — Filled backgrounds for selected items in lists; underline for active nav items
- **Loading States** — Skeleton loaders for async content; spinner icon for actions
- **Empty States** — Illustrated placeholders with helpful copy and call-to-action buttons

### Animation Guidelines
- Button press: 100-120ms scale(0.97) with ease-out
- Card hover: 150ms translateY(-2px) with ease-out
- Dropdown/modal entrance: 200ms scale(0.95 → 1) + opacity fade with ease-out
- List item stagger: 30-50ms delay per item on initial load
- Avoid animating width/height; use transform and opacity only

### Typography System
- **Display/Headings** — "Geist" or "Poppins" (bold, 600-700 weight) for page titles and section headers
- **Body Text** — "Inter" (400-500 weight) for body copy and descriptions
- **Monospace** — "JetBrains Mono" or "Fira Code" for ticket IDs, timestamps, code snippets
- **Hierarchy** — H1: 32px bold, H2: 24px semi-bold, H3: 18px semi-bold, Body: 14px regular, Small: 12px regular

---

## Design Rationale

This approach balances **professional SaaS aesthetics** with **functional clarity**. The sky blue + orange + white palette creates visual interest while maintaining accessibility. The sidebar navigation provides persistent context for support agents managing multiple tickets simultaneously. Card-based layouts create natural grouping and scanability. Subtle animations and depth effects prevent the interface from feeling flat or corporate, while maintaining focus on content and functionality.
