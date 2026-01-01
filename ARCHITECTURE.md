# FBA Dashboard - Component Architecture

## Project Structure

```
ecom_mvcube/
├── src/
│   ├── App.tsx                 # Main dashboard component (all-in-one)
│   ├── App.css                 # App styling
│   ├── index.css               # Global styling
│   ├── main.tsx               # Entry point
│   └── assets/                # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── eslint.config.js
```

## App Component Overview

### State Management

- `activeMenu`: Tracks which menu item is selected
- `openDialog`: Controls the add/edit product dialog visibility
- `suppliers`: Array of SupplierProduct objects
- `formData`: Form state for add/edit operations
- `editingId`: Tracks which product is being edited

### Data Structure

```typescript
interface SupplierProduct {
  id: string; // Unique identifier
  productName: string; // Name of the product
  productId: string; // Product SKU/ID
  supplierName: string; // Name of the supplier
  supplierId: string; // Supplier identifier
  perProductCost: number; // Cost per unit
}
```

### Key Functions

#### `handleAddClick()`

- Opens the dialog in "Add" mode
- Resets form data

#### `handleEditClick(supplier: SupplierProduct)`

- Opens the dialog in "Edit" mode
- Populates form with existing data

#### `handleDeleteClick(id: string)`

- Removes a product from the suppliers array

#### `handleSave()`

- Saves new products or updates existing ones
- Validates data and closes dialog

#### `handleInputChange(e: React.ChangeEvent<HTMLInputElement>)`

- Updates form data as user types
- Handles number conversion for cost field

#### `renderDashboard()`

- Renders home dashboard with metrics cards
- Shows total products, suppliers, average cost, total investment

#### `renderSupplierManagement()`

- Renders supplier management table
- Shows add/edit/delete options

## UI Components Used

### Material-UI Components

- **Layout**: Box, Container, Grid, Drawer, AppBar, Toolbar
- **Data Display**: Table, TableContainer, TableHead, TableBody, TableRow, TableCell, Card, CardContent, CardHeader
- **Input**: TextField
- **Dialogs**: Dialog, DialogTitle, DialogContent, DialogActions
- **Buttons**: Button
- **Navigation**: List, ListItem, ListItemIcon, ListItemText
- **Typography**: Typography
- **Theme**: CssBaseline, ThemeProvider (styling)

### Material-UI Icons

- Dashboard
- Warehouse
- ShoppingCart
- TrendingUp
- Settings
- Add
- Edit
- Delete

## Styling Approach

### Global Styles (index.css)

- Clean white background (#ffffff)
- Professional color scheme
- Material Design typography
- Responsive font sizes

### Component Styles (sx prop)

- Inline Material-UI styling using `sx` prop
- Gradient backgrounds for metric cards
- Hover effects and transitions
- Responsive breakpoints (xs, sm, md, lg)

### Color Palette

- Primary: #1976d2 (Material-UI Blue)
- Text: #333333
- Background: #ffffff
- Gradients for visual interest

## Features Breakdown

### Dashboard Section

1. **Metric Cards** (4 cards with gradients)

   - Total Products
   - Total Suppliers
   - Average Product Cost
   - Total Investment

2. **Quick Actions**
   - Manage Suppliers button
   - View Inventory button
   - View Analytics button

### Supplier Management Section

1. **Add Product Button** - Opens dialog
2. **Product Table** with columns:

   - Product Name
   - Product ID
   - Supplier Name
   - Supplier ID
   - Per Product Cost
   - Actions (Edit, Delete)

3. **Add/Edit Dialog**
   - Text fields for all product attributes
   - Save and Cancel buttons
   - Form validation

## Responsive Behavior

- **Desktop (md+)**: Full layout with sidebar and content
- **Tablet (sm-md)**: Sidebar drawer, responsive grid
- **Mobile (xs)**: Full-width, stacked layout

## Performance Considerations

- State updates are efficient (using map/filter)
- Dialog state separated from data state
- No unnecessary re-renders
- Material-UI components are optimized

## Accessibility Features

- Semantic HTML elements
- Proper heading hierarchy
- Icon labels with text
- Form labels for input fields
- Keyboard navigation support
- ARIA roles via Material-UI

## Future Enhancement Points

1. **Data Persistence**: Add localStorage or API backend
2. **Form Validation**: Add input validation
3. **Filtering/Sorting**: Add table controls
4. **Export**: CSV/Excel export functionality
5. **Pagination**: For large datasets
6. **Real-time Updates**: WebSocket integration
7. **Mobile App**: React Native version
8. **Authentication**: User login system

## Running the Dashboard

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Responsive to mobile browsers

---

**Note**: This is a single-file component dashboard. For scaling, consider breaking it into smaller components in a `components/` folder.
