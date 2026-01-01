# Cost Analysis Component Structure & Data Flow

## 🏗️ Component Hierarchy

```
App.tsx (Layout & Routing)
│
├── [Menu Item] "Cost Analysis" (CompareArrows icon)
│
└── CostAnalysisHome (Main Container)
    │
    ├── Tabs (Overview | Comparison Table)
    │   ├── Tab 0: Overview
    │   │   └── CostAnalysisDashboard
    │   │       ├── MetricCard "Avg India Cost"
    │   │       ├── MetricCard "Avg Intl. Cost"
    │   │       ├── MetricCard "Average Savings"
    │   │       ├── MetricCard "Monthly Potential"
    │   │       └── Sourcing Distribution & Insights
    │   │
    │   └── Tab 1: Comparison Table
    │       └── CostComparisonTable
    │           ├── DataTable (6 products)
    │           ├── DetailRow (expandable)
    │           └── Delete Confirmation Dialog
    │
    └── State & Handlers
        ├── costs: ProductCostAnalysis[]
        ├── handleAddCost()
        ├── handleUpdateCost()
        ├── handleDeleteCost()
        └── handleEditClick()
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────┐
│   sampleData.ts                 │
│   6 ProductCostAnalysis items   │
└────────────┬────────────────────┘
             │
             ↓ (imported into)
┌─────────────────────────────────┐
│   CostAnalysisHome              │
│   State: costs, activeTab        │
└────────────┬────────────────────┘
             │
      ┌──────┴──────┐
      ↓             ↓
   Tab 0         Tab 1
    │              │
    ├─ calculateMetrics(costs)  ├─ filterCosts(costs)
    │              │              │
    ↓              ↓              ↓
CostAnalysisDashboard    CostComparisonTable
    │                         │
    ├─ MetricCards        ├─ Table Rows
    ├─ Distribution       ├─ Expandable Details
    └─ Insights           └─ Actions (Edit/Delete)
```

---

## 🔄 Props & Data Flow

### **CostAnalysisHome → CostAnalysisDashboard**

```typescript
Props: {
  costs: ProductCostAnalysis[]
}

Internal Calculations:
  - metrics = calculateMetrics(costs)
  - avgINCost
  - avgCOMCost
  - avgSavingsPercent
  - totalMonthlyPotentialSavings
  - productsSourcedIN/COM
```

### **CostAnalysisHome → CostComparisonTable**

```typescript
Props: {
  costs: ProductCostAnalysis[]
  onEdit: (cost) => void
  onDelete: (id) => void
}

State: {
  expandedId: string | null
  deleteConfirmId: string | null
}

Callbacks:
  - onEdit(cost) → parent updates editingCost
  - onDelete(id) → parent filters costs array
```

---

## 💾 Sample Data Structure

```typescript
interface ProductCostAnalysis {
  // IDs
  id: "1";
  productId: "PROD001";
  productName: "Wireless Bluetooth Headphones";
  category: "Electronics";
  productWeight: 200;

  // India Sourcing
  inCostINR: 800;
  exchangeRate: 83.5;
  inCostUSD: 9.58;
  inShipping: 2.5;
  inTaxesDuties: 1.5;
  inTotalCost: 13.58;
  supplierIN: "Delhi Electronics Co.";
  supplierINId: "SUP_IN_001";
  minOrderQtyIN: 100;
  leadTimeIN: 21;

  // International Sourcing
  comCostUSD: 8.99;
  comShipping: 3.5;
  comCustoms: 1.8;
  comConversionFee: 0.5;
  comTotalCost: 14.79;
  supplierCOM: "Shenzhen Tech Ltd";
  supplierCOMId: "SUP_COM_001";
  minOrderQtyComm: 50;
  leadTimeComm: 14;

  // Analysis
  costDifference: -1.21;
  differencePercentage: -8.19;
  recommendedSource: "COM";
  potentialSavings: 60.5;
  sourcingStrategy: "Source from China for better price";
  marginIN: 6.42;
  marginCOM: 5.21;
  sellingPrice: 20;
  roi: 42.1;
  paybackPeriod: 5;

  // Tracking
  notes: "Good quality, proven supplier";
  lastReviewDate: Date;
  nextReviewDate: Date;
  createdDate: Date;
  lastUpdated: Date;
  createdBy: "John Seller";
  lastUpdatedBy: "John Seller";
  isActive: true;
}
```

---

## 🎨 UI Component Map

### **CostAnalysisDashboard Layout**

```
┌─────────────────────────────────────────────────┐
│ Cost Analysis Overview                          │
│ India vs International sourcing comparison      │
└─────────────────────────────────────────────────┘

┌─────────────┬─────────────┬─────────────┬──────────────┐
│ Avg India   │ Avg Intl.   │ Avg Savings │ Monthly      │
│ Cost        │ Cost        │             │ Potential    │
│ $12.16      │ $13.06      │ 7.8% /      │ $953.25      │
│             │             │ $0.90       │              │
└─────────────┴─────────────┴─────────────┴──────────────┘

┌────────────────────────┬────────────────────────┐
│ Sourcing Distribution  │ Key Insights           │
│                        │                        │
│ India (IN)             │ Total Products: 6      │
│ ████████░░ (4/6)       │ Monthly Savings:       │
│                        │ $953.25                │
│ International (COM)    │                        │
│ ██████░░░░ (2/6)       │ Best Value: India      │
└────────────────────────┴────────────────────────┘
```

### **CostComparisonTable Layout**

```
┌──┬────────────┬──────┬─────────┬─────────┬──────┬───────┬────────┬─────────┐
│▼ │ Product    │ Cat. │ India $ │ Intl. $ │ Diff │ Save% │ Source │ Actions │
├──┼────────────┼──────┼─────────┼─────────┼──────┼───────┼────────┼─────────┤
│▶ │ Headphone  │ Elec │ $13.58  │ $14.79  │ -1.2 │ -8.2% │ COM    │ ✏ 🗑   │
│▼ │            │      │         │         │      │       │        │        │
│  │ ┌─────────────────────────────────────────────────────────────────────┐ │
│  │ │ India Details: ₹800 (@83.5), Supplier: Delhi Electronics,         │ │
│  │ │ Min Order: 100, Lead: 21 days                                     │ │
│  │ │                                                                    │ │
│  │ │ Intl Details: $8.99, Supplier: Shenzhen Tech,                    │ │
│  │ │ Min Order: 50, Lead: 14 days                                     │ │
│  │ │                                                                    │ │
│  │ │ Analysis: Selling: $20, Margin IN: $6.42, Margin COM: $5.21,    │ │
│  │ │ ROI: 42.1%, Strategy: Source from China for better price         │ │
│  │ └─────────────────────────────────────────────────────────────────────┘ │
├──┼────────────┼──────┼─────────┼─────────┼──────┼───────┼────────┼─────────┤
│▶ │ USB Cable  │ Acc. │ $2.60   │ $3.35   │ 0.75 │ 22.4% │ IN     │ ✏ 🗑   │
└──┴────────────┴──────┴─────────┴─────────┴──────┴───────┴────────┴─────────┘
```

---

## 🧮 Utility Functions

### **calculateMetrics(costs)**

```typescript
Input: ProductCostAnalysis[]
Output: CostMetrics {
  avgINCost: number
  avgCOMCost: number
  avgSavings: number
  avgSavingsPercent: number
  totalProducts: number
  productsSourcedIN: number
  productsSourcedCOM: number
  totalMonthlyPotentialSavings: number
}
```

### **formatCurrency(value, prefix)**

```typescript
Input: 13.576, "$";
Output: "$13.58";
```

### **formatPercent(value)**

```typescript
Input: -8.19;
Output: "-8.2%";
```

### **getSavingsColor(percent)**

```typescript
>15% → Green (#4caf50)
5-15% → Orange (#ff9800)
<5% → Red (#f44336)
```

### **getRecommendedSource(inTotal, comTotal)**

```typescript
Input: 13.58, 14.79
Output: "COM" (International is cheaper)

Logic:
  diff = |13.58 - 14.79| = 1.21
  percentDiff = (1.21 / 14.79) * 100 = 8.18%

  if percentDiff < 3% → "MIXED"
  else if inTotal < comTotal → "IN"
  else → "COM"
```

---

## 🎯 State Management

### **CostAnalysisHome State**

```typescript
const [activeTab, setActiveTab] = useState(0);
// 0 = Overview, 1 = Comparison Table

const [costs, setCosts] = useState<ProductCostAnalysis[]>(SAMPLE_COST_DATA);
// Main data array with 6 initial products

const [editingCost, setEditingCost] = useState<ProductCostAnalysis | null>(
  null
);
// Selected cost for editing (future feature)
```

### **CostAnalysisDashboard State**

No state - purely presentational, receives costs via props

### **CostComparisonTable State**

```typescript
const [expandedId, setExpandedId] = useState<string | null>(null);
// Which row is expanded, null if none

const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
// Which product has delete confirmation open
```

---

## 🔗 Integration Points

### **In App.tsx**

1. **Import**: `import { CostAnalysisHome } from './components/CostAnalysis'`
2. **Menu**: Added menu item with CompareArrows icon
3. **Route**: Conditionally render CostAnalysisHome when `activeMenu === 'cost-analysis'`
4. **Icon**: Uses `CompareArrows` from @mui/icons-material

### **Type Safety**

- All components use TypeScript interfaces
- Props are strictly typed
- Return types are explicit
- No `any` types used

---

## 📈 Metrics Calculation Example

**For 6 products:**

```
Average India Cost = (13.58 + 2.6 + 2.04 + 1.8 + 19.57 + 9.69) / 6 = 8.21
Average Intl Cost = (14.79 + 3.35 + 2.42 + 1.88 + 20.74 + 10.1) / 6 = 8.88
Average Difference = 8.21 - 8.88 = -0.67
Average Savings % = (-0.67 / 8.88) * 100 = -7.55%

Products Sourced IN = 4 (Products 2, 3, 4, 6)
Products Sourced COM = 2 (Products 1, 5... wait, 5 is IN)

Actually: IN=5, COM=1 (only headphones)

Monthly Potential = 60.5 + 375 + 190 + 40 + 87.75 + 61.5 = 814.75
```

---

## 🚀 Ready for Enhancement

The component structure is designed for easy extension:

### **To Add New Features:**

1. **Edit Functionality**: Add form dialog in CostAnalysisHome
2. **Filters**: Add CostFilters.tsx component above table
3. **Charts**: Add CostComparisonChart.tsx as new tab
4. **Reports**: Add CostReportExport.tsx with export buttons
5. **API Integration**: Replace SAMPLE_COST_DATA with API calls

All without modifying existing component logic - just add new components!
