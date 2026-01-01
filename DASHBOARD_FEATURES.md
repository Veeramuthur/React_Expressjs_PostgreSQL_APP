# Amazon FBA Lifecycle Manager Dashboard

A professional, clean, and feature-rich dashboard for managing the complete Amazon FBA lifecycle with a focus on supplier management and inventory tracking.

## 🎨 Features

### Dashboard Overview

- **Clean White Interface**: Professional and distraction-free UI design
- **Rich Visual Components**: Gradient cards with key metrics
- **Interactive Navigation**: Icon-based menu system for easy access

### Core Sections

#### 1. **Dashboard (Home)**

- Quick overview of key metrics:
  - Total Products count
  - Total Suppliers count
  - Average Product Cost
  - Total Investment
- Quick action buttons for common tasks
- Visual analytics cards with gradient backgrounds

#### 2. **Supplier Management** (Fully Implemented)

- **Add Products**: Create new supplier-product relationships
- **View All Products**: Comprehensive table view with:
  - Product Name
  - Product ID
  - Supplier Name
  - Supplier ID
  - Per Product Cost (formatted as currency)
- **Edit**: Modify existing product details
- **Delete**: Remove products from the system
- **Form Dialog**: Clean modal interface for data entry

#### 3. **Inventory Management** (Coming Soon)

- Track FBA inventory levels
- Monitor stock movements
- Set reorder points

#### 4. **Analytics** (Coming Soon)

- Sales trends and insights
- Supplier performance metrics
- Cost analysis and optimization

#### 5. **Settings** (Coming Soon)

- User preferences
- System configuration
- Integration settings

## 🛠 Technology Stack

- **Frontend**: React 19.2.0 with TypeScript
- **UI Framework**: Material-UI (MUI) v5
- **Icons**: Material-UI Icons
- **Build Tool**: Vite 7.2.4
- **Styling**: Emotion (CSS-in-JS)

## 📦 Installation

1. Clone or extract the project
2. Install dependencies:

   ```bash
   npm install
   ```

3. Material-UI components are already installed:
   ```bash
   npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
   ```

## 🚀 Running the Dashboard

Start the development server:

```bash
npm run dev
```

The dashboard will be available at `http://localhost:5173` (or the next available port)

## 📋 Usage

### Adding a Product

1. Click **"Add Product"** button in Supplier Management
2. Fill in the form:
   - Product Name
   - Product ID
   - Supplier Name
   - Supplier ID
   - Per Product Cost
3. Click **"Save"**

### Editing a Product

1. Click the **"Edit"** button in the product row
2. Modify the desired fields
3. Click **"Save"**

### Deleting a Product

1. Click the **"Delete"** button in the product row
2. The product will be removed immediately

## 📊 Dashboard Metrics

The dashboard automatically calculates:

- **Total Products**: Number of product-supplier entries
- **Total Suppliers**: Unique supplier count
- **Average Product Cost**: Mean cost across all products
- **Total Investment**: Sum of all product costs

## 🎯 Menu Items

| Menu Item           | Icon         | Status         | Description                        |
| ------------------- | ------------ | -------------- | ---------------------------------- |
| Dashboard           | Dashboard    | ✅ Active      | Home overview and metrics          |
| Supplier Management | Warehouse    | ✅ Active      | Full supplier & product management |
| Inventory           | ShoppingCart | 🔄 Coming Soon | Inventory tracking                 |
| Analytics           | TrendingUp   | 🔄 Coming Soon | Performance analytics              |
| Settings            | Settings     | 🔄 Coming Soon | System configuration               |

## 🎨 Design Highlights

- **Color Scheme**: Professional blue (#1976d2) with white background
- **Responsive Layout**: Works on desktop and tablet devices
- **Gradient Cards**: Modern gradient backgrounds for metric cards
- **Smooth Transitions**: Hover effects and animations
- **Material Design**: Follows Material Design principles
- **Accessibility**: Proper contrast ratios and semantic HTML

## 📝 Sample Data

The dashboard comes with sample data:

- **Product 1**: Wireless Headphones by Tech Suppliers Inc
- **Product 2**: USB-C Cable by Cable World Ltd

You can add, edit, or delete these entries.

## 🔮 Future Enhancements

- Real-time data synchronization
- Export to CSV/Excel
- Advanced filtering and sorting
- Dashboard customization
- User authentication
- Multi-warehouse support
- API integration with Amazon SP-API
- Mobile app version

## 📄 License

This project is part of the e-commerce MV Cube learning initiative.

---

**Dashboard URL**: http://localhost:5173 (or next available port)
