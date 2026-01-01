# 🎨 Amazon FBA Dashboard - UI/UX Specification

## Visual Design Overview

### Color Palette

| Element          | Color           | Hex Code          | Usage                           |
| ---------------- | --------------- | ----------------- | ------------------------------- |
| Primary          | Material Blue   | #1976d2           | App bar, buttons, active states |
| Background       | White           | #ffffff           | Page background                 |
| Text - Primary   | Dark Gray       | #333333           | Body text                       |
| Text - Secondary | Light Gray      | #666666           | Secondary text                  |
| Surface          | Light Gray      | #f8f9fa           | Sidebar background              |
| Border           | Very Light Gray | #e0e0e0           | Borders                         |
| Gradient 1       | Purple/Pink     | #667eea - #764ba2 | Total Products card             |
| Gradient 2       | Pink/Red        | #f093fb - #f5576c | Total Suppliers card            |
| Gradient 3       | Cyan/Teal       | #4facfe - #00f2fe | Avg Cost card                   |
| Gradient 4       | Green/Teal      | #43e97b - #38f9d7 | Total Investment card           |

### Typography

| Element       | Font        | Size | Weight | Usage            |
| ------------- | ----------- | ---- | ------ | ---------------- |
| App Title     | System Sans | 18px | 600    | Header           |
| Page Title    | System Sans | 32px | 600    | Main headings    |
| Section Title | System Sans | 20px | 600    | Section headings |
| Card Title    | System Sans | 16px | 600    | Card headers     |
| Body Text     | System Sans | 16px | 400    | Regular text     |
| Small Text    | System Sans | 14px | 400    | Secondary text   |
| Monospace     | Monospace   | 14px | 400    | IDs and codes    |

### Layout Dimensions

```
┌─────────────────────────────────────────────────────────────┐
│                    AppBar (64px height)                     │
├────────────────┬──────────────────────────────────────────┤
│                │                                          │
│   Sidebar      │          Main Content Area              │
│   (280px)      │          (Flexible width)               │
│                │                                          │
│  Fixed left    │  3-4rem padding                          │
│  drawer        │  Max-width: 1280px                       │
│                │                                          │
└────────────────┴──────────────────────────────────────────┘
```

### Sidebar Navigation

```
┌─────────────────┐
│ Dashboard      │  ← Active (Blue highlight + border)
├─────────────────┤
│ Supplier Mgmt   │
├─────────────────┤
│ Inventory       │
├─────────────────┤
│ Analytics       │
├─────────────────┤
│ Settings        │
└─────────────────┘

Selected item:
- Background: Light blue (#e3f2fd)
- Right border: 4px solid blue (#1976d2)
- Icon: Blue (#1976d2)
- Text: Bold, Blue (#1976d2)
```

### Metric Cards

```
┌──────────────────────┐
│ Total Products       │  Header text (small)
│ 25                   │  Large number (h4)
│ (Gradient BG)        │  Beautiful gradient background
└──────────────────────┘

Grid: 4 cards per row on desktop, 2 on tablet, 1 on mobile
Spacing: 24px gap between cards
Shadow: Subtle elevation
Border Radius: 8px
```

### Data Table

```
┌────────────────────────────────────────────────────────────┐
│ Product Name │ ID │ Supplier │ ID │ Cost │ Actions        │
├────────────────────────────────────────────────────────────┤
│ Headphones   │... │ Tech Inc │... │$25.5 │ Edit | Delete  │ ← Hover: Light bg
├────────────────────────────────────────────────────────────┤
│ USB Cable    │... │ Cable    │... │$2.30 │ Edit | Delete  │
└────────────────────────────────────────────────────────────┘

Header:
  - Background: #f5f5f5
  - Font Weight: 600
  - Font Size: 16px

Rows:
  - Hover: Light gray background (#f9f9f9)
  - Border-bottom: 1px solid #e0e0e0
  - Padding: 16px

Buttons:
  - Edit: Outlined style, blue text
  - Delete: Outlined style, red text
```

### Dialog/Modal

```
┌─────────────────────────────────────┐
│ Add New Product            [X]      │ ← Title, close button
├─────────────────────────────────────┤
│                                     │
│ Product Name [________________]     │ ← Text field
│                                     │
│ Product ID   [________________]     │
│                                     │
│ Supplier Name [________________]    │
│                                     │
│ Supplier ID  [________________]     │
│                                     │
│ Per Product Cost [________________] │
│                                     │
├─────────────────────────────────────┤
│                  [Cancel] [Save]    │
└─────────────────────────────────────┘

Backdrop: Semi-transparent dark
Max Width: 500px
Padding: 24px
Border Radius: 4px
Elevation: High shadow
```

### Buttons

**Primary Button (Save, Add)**

```
┌──────────────────┐
│ Add Product      │  Background: #1976d2
└──────────────────┘  Text: White, 500 weight
                      Hover: Darker (#1565c0)
                      Icon + Text: 8px gap
```

**Secondary Button (Edit)**

```
┌──────────────────┐
│ Edit             │  Border: 1px solid #1976d2
└──────────────────┘  Text: #1976d2, 500 weight
                      Background: Transparent
                      Hover: Light blue background
```

**Danger Button (Delete)**

```
┌──────────────────┐
│ Delete           │  Border: 1px solid red
└──────────────────┘  Text: Red, 500 weight
                      Background: Transparent
                      Hover: Light red background
```

### Icon Specifications

All icons from Material-UI Icons:

- Size: Varies (24px body, 32px header, 48px large displays)
- Color: Inherits from text color
- Margin: 8-16px from adjacent elements

**Menu Icons:**

- Dashboard → dashboard icon
- Warehouse → warehouse icon
- ShoppingCart → shopping cart icon
- TrendingUp → trending up icon
- Settings → settings icon

**Action Icons:**

- Add → add icon
- Edit → edit icon
- Delete → delete icon

### Responsive Breakpoints

```
Mobile (xs): 0px - 600px
  - Single column layout
  - Sidebar: Drawer (collapsible)
  - Metric cards: 1 per row
  - Table: Horizontal scroll

Tablet (sm): 600px - 960px
  - 2 column metric cards
  - Sidebar: Drawer visible
  - Table: Responsive columns

Desktop (md+): 960px+
  - Full layout with fixed sidebar
  - 4 column metric cards
  - Full table visible
  - Maximum content width: 1280px
```

### Spacing System

```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
xxl: 48px

Common spacing:
- Padding: 16-24px
- Margin between sections: 32px
- Gap between cards: 24px
- Padding inside cards: 16px
```

### Shadows

```
Elevation 1: 0px 2px 4px rgba(0,0,0,0.1)
Elevation 2: 0px 4px 8px rgba(0,0,0,0.1)
Elevation 3: 0px 8px 16px rgba(0,0,0,0.1)
Elevation 4: 0px 12px 24px rgba(0,0,0,0.15)

AppBar: Elevation 4
Drawer: Elevation 3
Cards: Elevation 2
Buttons (hover): Elevation 3
Dialog: Elevation 5 (backdrop)
```

### Border Radius

```
Buttons: 6px
Cards: 8px
Dialog: 8px (default Material-UI)
Table: 8px (corners only)
Inputs: 6px
```

### State Indicators

**Hover States:**

- Buttons: Darker shade
- Table rows: Light background (#f9f9f9)
- Menu items: Light background + border
- Cards: Subtle elevation increase

**Active States:**

- Menu item: Blue border + blue background
- Button (pressed): Darker blue
- Dialog: Visible overlay

**Focus States:**

- Outline: 4px solid #1976d2
- All interactive elements are keyboard accessible

### Animation/Transition

```
Duration: 300ms for most transitions
Easing: Default cubic-bezier (ease-out)

Specific animations:
- Hover state change: 300ms
- Dialog appearance: 225ms
- Menu selection: 300ms
- Card shadow on hover: 300ms
```

## Component Examples

### Dashboard Page

1. Page title + breadcrumb (if needed)
2. 4x Metric cards in grid
3. Quick actions section
4. (Optional) Recent activity section

### Supplier Management Page

1. Page title + "Add Product" button
2. Data table (full width)
3. Pagination (when data > 10 items)
4. Dialog modal for add/edit

### Empty States

When no products exist:

```
┌────────────────────────────────┐
│                                │
│     No Products Yet            │
│                                │
│   Click "Add Product" to       │
│   get started                  │
│                                │
│     [Add Product]              │
│                                │
└────────────────────────────────┘
```

---

**Design System Complete** ✨

This specification ensures visual consistency across the entire dashboard.
