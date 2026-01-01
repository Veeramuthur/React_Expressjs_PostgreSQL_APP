# Amazon FBA Lifecycle Manager Dashboard

A professional, fully-functional dashboard for managing the complete Amazon FBA (Fulfillment by Amazon) lifecycle. Built with React, TypeScript, and Material-UI.

## 🎯 Overview

This dashboard provides a centralized platform for managing supplier relationships, product inventory, and FBA operations. Features a clean white interface with rich UI components and professional design.

## ✨ Key Features

### 📊 Dashboard Home

- Real-time metric cards showing:
  - Total Products
  - Total Suppliers
  - Average Product Cost
  - Total Investment
- Quick action buttons for common tasks
- Beautiful gradient card backgrounds

### 🏭 Supplier Management (Fully Functional)

- **Add Products**: Create new supplier-product relationships
- **View Products**: Professional data table with all details
- **Edit Products**: Modify existing entries inline
- **Delete Products**: Remove entries instantly
- **Real-time Updates**: All metrics recalculate automatically

**Fields per Product:**

- Product Name
- Product ID
- Supplier Name
- Supplier ID
- Per Product Cost (USD format)

### 🎨 Professional UI

- Material-UI components throughout
- Icons for all menu items
- Responsive design (desktop, tablet, mobile)
- Smooth animations and transitions
- Accessibility-ready

## 🚀 Quick Start

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
cd ecom_mvcube
npm install
```

### Run the Dashboard

```bash
npm run dev
```

The dashboard will be available at: **http://localhost:5174**

## 📱 Menu Structure

The left sidebar contains 5 main menu items (with icons):

1. **Dashboard** (Dashboard icon) - Home with metrics
2. **Supplier Management** (Warehouse icon) - Fully implemented ⭐
3. **Inventory** (ShoppingCart icon) - Coming soon
4. **Analytics** (TrendingUp icon) - Coming soon
5. **Settings** (Settings icon) - Coming soon

## 💡 How to Use

### Add a Product

1. Navigate to "Supplier Management"
2. Click "Add Product" button
3. Fill in all fields:
   - Product Name
   - Product ID
   - Supplier Name
   - Supplier ID
   - Per Product Cost
4. Click "Save"

### Edit a Product

1. Find the product in the table
2. Click "Edit" button in the Actions column
3. Modify any fields
4. Click "Save"

### Delete a Product

1. Find the product in the table
2. Click "Delete" button in the Actions column
3. Product is removed instantly

## 📊 Sample Data

The dashboard includes 2 sample products:

- **Wireless Headphones** - $25.50 (Tech Suppliers Inc)
- **USB-C Cable** - $2.30 (Cable World Ltd)

Feel free to edit or delete these and add your own!

## 🛠 Technology Stack

- **React** 19.2.0 - UI Framework
- **TypeScript** 5.9.3 - Type Safety
- **Material-UI** v5 - Component Library
- **Material-UI Icons** - 20+ Professional Icons
- **Emotion** - CSS-in-JS Styling
- **Vite** 7.2.4 - Build Tool

## 📚 Documentation

- **QUICK_START.md** - User guide (start here!)
- **DASHBOARD_FEATURES.md** - Complete feature documentation
- **ARCHITECTURE.md** - Technical architecture
- **DESIGN_SPECIFICATION.md** - UI/UX design system
- **PROJECT_COMPLETE.md** - Project overview and checklist

## 🎨 Design Highlights

- **Color Scheme**: Professional blue (#1976d2) with white background
- **Typography**: Clear visual hierarchy
- **Layout**: Fixed header, persistent sidebar
- **Responsive**: Works on all screen sizes
- **Accessibility**: WCAG compliance ready

## 🚀 Build Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🔮 Future Enhancements

- [ ] Database integration
- [ ] User authentication
- [ ] Advanced analytics
- [ ] Inventory tracking
- [ ] Export to CSV/PDF
- [ ] API integration with Amazon SP-API
- [ ] Mobile app version

## 📝 Project Structure

```
src/
├── App.tsx              # Main dashboard component (450+ lines)
├── App.css             # App styling
├── index.css           # Global styling
└── assets/             # Static assets
```

## 💾 Data Handling

Currently, data is stored in React state:

- ✅ Updates in real-time
- ✅ Session-based storage
- 🔄 Ready for backend API integration

## 🎯 Features Checklist

- ✅ Clean white interface
- ✅ Professional icons
- ✅ Supplier Management menu
- ✅ Product Name field
- ✅ Product ID field
- ✅ Supplier Name field
- ✅ Supplier ID field
- ✅ Per Product Cost field
- ✅ Add functionality
- ✅ Edit functionality
- ✅ Delete functionality
- ✅ Real-time metrics
- ✅ Responsive design
- ✅ Sample data
- ✅ Complete documentation

## 🆘 Troubleshooting

**Dashboard not loading?**

- Check URL: `http://localhost:5174`
- Try refreshing the page
- Clear browser cache

**Changes not persisting?**

- Data is stored in session memory
- Refresh will clear data (add backend to persist)

**Performance issues?**

- Clear browser cache
- Try a different browser
- Restart the development server

## 📞 Support

Refer to the documentation files for detailed information:

- User questions → QUICK_START.md
- Technical questions → ARCHITECTURE.md
- Design questions → DESIGN_SPECIFICATION.md

## 📄 License

This project is part of the e-commerce MV Cube learning initiative.

---

## 🎉 Get Started Now!

```bash
npm run dev
```

Then open: **http://localhost:5174**

Enjoy managing your Amazon FBA operations! 🚀
