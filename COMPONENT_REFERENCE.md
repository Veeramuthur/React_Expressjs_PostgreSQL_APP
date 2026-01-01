# Component Reference Guide

## Quick Component Overview

### 📁 Component Tree

```
src/
├── App.tsx (191 lines)
│   ├── AppBar
│   │   └── Dashboard Icon
│   ├── Drawer (Sidebar)
│   │   ├── Dashboard Menu Item
│   │   ├── Supplier Management Menu Item
│   │   ├── Inventory Menu Item (stub)
│   │   ├── Analytics Menu Item (stub)
│   │   └── Settings Menu Item (stub)
│   └── Main Content Area
│       ├── DashboardHome Component
│       │   ├── Metric Card 1 (Total Products)
│       │   ├── Metric Card 2 (Total Suppliers)
│       │   ├── Metric Card 3 (Average Cost)
│       │   ├── Metric Card 4 (Total Investment)
│       │   └── Quick Actions Section
│       │       ├── Manage Suppliers Button
│       │       ├── View Inventory Button
│       │       └── View Analytics Button
│       │
│       └── SupplierManagement Component
│           ├── Header with "Add Product" Button
│           ├── Products Data Table
│           │   ├── Column: Product Name
│           │   ├── Column: Product ID
│           │   ├── Column: Supplier Name
│           │   ├── Column: Supplier ID
│           │   ├── Column: Per Product Cost
│           │   └── Column: Actions (Edit, Delete)
│           └── Add/Edit Dialog
│               ├── Product Name Field
│               ├── Product ID Field
│               ├── Supplier Name Field
│               ├── Supplier ID Field
│               ├── Per Product Cost Field
│               ├── Cancel Button
│               └── Save Button

components/
├── DashboardHome.tsx (90 lines)
├── SupplierManagement.tsx (170 lines)
└── index.ts (6 lines)
```

## Component Listing

### 1. App.tsx

**Type**: Container/Layout Component
**Size**: 191 lines
**Imports**: Material-UI, React, components
**Exports**: App (default)

**Key Features**:

- Fixed AppBar with dashboard icon
- Permanent sidebar drawer
- Menu item navigation
- State management for suppliers
- CRUD handlers

**Props**: None (root component)

**State**:

```typescript
activeMenu: string            // Current menu selection
suppliers: SupplierProduct[]  // Supplier data
```

**Handlers**:

```typescript
handleAddSupplier(supplier);
handleUpdateSupplier(id, supplier);
handleDeleteSupplier(id);
```

---

### 2. DashboardHome.tsx

**Type**: Presentation Component
**Size**: 90 lines
**Location**: `src/components/DashboardHome.tsx`
**Imports**: Material-UI, React Icons, types
**Exports**: DashboardHome (named export)

**Key Features**:

- 4 metric cards with gradients
- Real-time calculations
- Quick action buttons

**Props**:

```typescript
suppliers: SupplierProduct[]
onNavigate: (menu: string) => void
```

**Renders**:

- Total Products card
- Total Suppliers card
- Average Product Cost card
- Total Investment card
- Manage Suppliers button
- View Inventory button
- View Analytics button

**Calculations**:

```typescript
totalProducts = suppliers.length
totalSuppliers = unique supplier count
averageCost = sum of costs / count
totalInvestment = sum of all costs
```

---

### 3. SupplierManagement.tsx

**Type**: Container Component with Internal State
**Size**: 170 lines
**Location**: `src/components/SupplierManagement.tsx`
**Imports**: Material-UI, React, React Icons
**Exports**: SupplierManagement (named), SupplierProduct (type)

**Key Features**:

- Product data table (6 columns)
- Add product functionality
- Edit product functionality
- Delete product functionality
- Form dialog for entry/editing

**Props**:

```typescript
suppliers: SupplierProduct[]
onAddSupplier: (supplier: SupplierProduct) => void
onUpdateSupplier: (id: string, supplier: SupplierProduct) => void
onDeleteSupplier: (id: string) => void
```

**Internal State**:

```typescript
openDialog: boolean;
editingId: string | null;
formData: SupplierProduct;
```

**Internal Methods**:

```typescript
handleAddClick();
handleEditClick(supplier);
handleDeleteClick(id);
handleCloseDialog();
handleSave();
handleInputChange(e);
```

**Data Model**:

```typescript
interface SupplierProduct {
  id: string;
  productName: string;
  productId: string;
  supplierName: string;
  supplierId: string;
  perProductCost: number;
}
```

**Renders**:

- Header with Add Product button
- Data table with 6 columns
- Edit/Delete buttons per row
- Add/Edit dialog
- Form fields

---

### 4. components/index.ts

**Type**: Export Index
**Size**: 6 lines
**Location**: `src/components/index.ts`

**Exports**:

```typescript
export { SupplierManagement } from "./SupplierManagement";
export type { SupplierProduct } from "./SupplierManagement";
export { DashboardHome } from "./DashboardHome";
```

**Purpose**: Centralize component exports for cleaner imports

---

## Component Relationships

### Data Flow

```
App.tsx (Parent)
  ├─ State: suppliers
  ├─ Handlers: handleAdd/Update/Delete
  │
  ├─ DashboardHome (Child)
  │   └─ Props: suppliers, onNavigate
  │   └─ Displays: Metrics & quick actions
  │
  └─ SupplierManagement (Child)
      └─ Props: suppliers, onAdd/Update/Delete
      └─ Features: Table, add, edit, delete
```

### Prop Passing

```
App
  ↓ (suppliers, onNavigate)
DashboardHome
  ↓ (user clicks "Manage Suppliers")
  ↓ (calls onNavigate('supplier'))
App updates menu state
  ↓ (suppliers, onAdd/Update/Delete)
SupplierManagement renders
```

## Export/Import Examples

### From components/index.ts

```typescript
export { SupplierManagement } from "./SupplierManagement";
export type { SupplierProduct } from "./SupplierManagement";
export { DashboardHome } from "./DashboardHome";
```

### Recommended Import

```typescript
import { SupplierManagement, DashboardHome } from "./components";
import type { SupplierProduct } from "./components";
```

### Alternative Direct Import

```typescript
import { SupplierManagement } from "./components/SupplierManagement";
import { DashboardHome } from "./components/DashboardHome";
import type { SupplierProduct } from "./components/SupplierManagement";
```

## Component Sizes

| Component              | Lines   | Responsibility            |
| ---------------------- | ------- | ------------------------- |
| App.tsx                | 191     | Layout, navigation, state |
| DashboardHome.tsx      | 90      | Metrics display           |
| SupplierManagement.tsx | 170     | CRUD operations           |
| components/index.ts    | 6       | Exports                   |
| **Total**              | **457** | -                         |

## Component Features Matrix

| Feature          | App | Dashboard | Supplier |
| ---------------- | --- | --------- | -------- |
| Layout           | ✅  | -         | -        |
| Navigation       | ✅  | -         | -        |
| State Management | ✅  | -         | -        |
| Metrics Display  | -   | ✅        | -        |
| Quick Actions    | -   | ✅        | -        |
| Product Table    | -   | -         | ✅       |
| Add Product      | -   | -         | ✅       |
| Edit Product     | -   | -         | ✅       |
| Delete Product   | -   | -         | ✅       |

## Dependencies

### App.tsx Dependencies

- React (useState hook)
- Material-UI (Box, AppBar, Toolbar, Drawer, List, etc.)
- Material-UI Icons (Dashboard, Warehouse, etc.)
- Local styles (App.css)
- Components (DashboardHome, SupplierManagement)

### DashboardHome.tsx Dependencies

- React (none, functional component)
- Material-UI (Box, Button, Card, Grid, Paper, Typography)
- Material-UI Icons (Warehouse, ShoppingCart, TrendingUp)
- Types (SupplierProduct)

### SupplierManagement.tsx Dependencies

- React (useState hook)
- Material-UI (Box, Button, Dialog, Table, TextField, etc.)
- Material-UI Icons (Add, Edit, Delete)
- Types (SupplierProduct)

## Usage Examples

### Basic Import

```typescript
import App from "./App";
```

### Component Import

```typescript
import { SupplierManagement, DashboardHome } from "./components";
import type { SupplierProduct } from "./components";
```

### Creating Component Props

```typescript
const supplierManagementProps = {
  suppliers: [...],
  onAddSupplier: (s) => { /* handle add */ },
  onUpdateSupplier: (id, s) => { /* handle update */ },
  onDeleteSupplier: (id) => { /* handle delete */ }
}

<SupplierManagement {...supplierManagementProps} />
```

## Future Components

Planned components to create:

- `InventoryManagement.tsx` - Inventory tracking
- `Analytics.tsx` - Analytics dashboard
- `Settings.tsx` - System settings
- `MetricCard.tsx` - Reusable metric card
- `ConfirmDialog.tsx` - Delete confirmation
- `SupplierForm.tsx` - Extracted form logic

## Component Checklist

- ✅ App.tsx - Main layout
- ✅ DashboardHome.tsx - Dashboard metrics
- ✅ SupplierManagement.tsx - Supplier CRUD
- ✅ components/index.ts - Centralized exports
- 🔄 InventoryManagement.tsx - Coming soon
- 🔄 Analytics.tsx - Coming soon
- 🔄 Settings.tsx - Coming soon

## Quick Reference

| Need       | Component          | File                                  |
| ---------- | ------------------ | ------------------------------------- |
| App layout | App.tsx            | src/App.tsx                           |
| Dashboard  | DashboardHome      | src/components/DashboardHome.tsx      |
| Suppliers  | SupplierManagement | src/components/SupplierManagement.tsx |
| Types      | SupplierProduct    | src/components/SupplierManagement.tsx |
| Exports    | -                  | src/components/index.ts               |

---

**Component Architecture Complete ✨**

All components are properly structured, typed, and documented.
