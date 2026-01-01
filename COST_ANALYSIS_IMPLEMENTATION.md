# Cost Analysis Page - Implementation Plan

## 📋 Overview

Implementation roadmap for the "Est.Product Cost & IN VS COM Comparison" page in the FBA Dashboard.

---

## 🏗️ Component Structure

```
src/components/
├── CostAnalysis/
│   ├── CostAnalysisHome.tsx           (Main container)
│   ├── CostComparisonTable.tsx        (IN vs COM table)
│   ├── CostAnalysisDashboard.tsx      (Metrics & cards)
│   ├── CostEntryForm.tsx              (Add/Edit form)
│   ├── CostComparisonChart.tsx        (Visualization)
│   ├── CostFilters.tsx                (Filtering component)
│   ├── CostReportExport.tsx           (Export functionality)
│   └── index.ts                       (Exports)
```

---

## 📊 Data Model

### **TypeScript Interface**

```typescript
interface ProductCostAnalysis {
  // Identifiers
  id: string;
  productId: string;
  productName: string;
  category: string;
  productWeight: number;

  // India (IN) Sourcing
  inCostINR: number; // Cost in Indian Rupees
  exchangeRate: number; // Current INR to USD rate
  inCostUSD: number; // Converted to USD
  inShipping: number; // Shipping cost from India
  inTaxesDuties: number; // Import taxes and duties
  inTotalCost: number; // Total landed cost
  supplierIN: string; // India supplier name
  supplierINId: string; // India supplier ID
  minOrderQtyIN: number; // Minimum order quantity
  leadTimeIN: number; // Days to receive

  // International (COM) Sourcing
  comCostUSD: number; // Direct product cost
  comShipping: number; // International shipping
  comCustoms: number; // Customs and duties
  comConversionFee: number; // Payment processing fee
  comTotalCost: number; // Total landed cost
  supplierCOM: string; // International supplier
  supplierCOMId: string; // Int'l supplier ID
  minOrderQtyComm: number; // Minimum order quantity
  leadTimeComm: number; // Days to receive

  // Analysis & Calculations
  costDifference: number; // IN Total - COM Total
  differencePercentage: number; // (Difference / COM Total) * 100
  recommendedSource: "IN" | "COM" | "MIXED";
  potentialSavings: number; // Monthly savings potential
  sourcingStrategy: string; // Sourcing recommendation
  marginIN: number; // Profit margin if sourced from IN
  marginCOM: number; // Profit margin if sourced from COM
  sellingPrice: number; // Expected selling price
  roi: number; // Return on investment %
  paybackPeriod: number; // Days to payback

  // Notes & Tracking
  notes: string;
  lastReviewDate: Date;
  nextReviewDate: Date;

  // Metadata
  createdDate: Date;
  lastUpdated: Date;
  createdBy: string;
  lastUpdatedBy: string;
  isActive: boolean;
}
```

---

## 📱 Page Components Detail

### **1. CostAnalysisHome.tsx** (Main Container)

**Purpose**: Main page container and layout

**Features**:

- Page header
- Navigation tabs (Overview, Detailed, Reports)
- Dynamic content rendering
- State management
- Menu integration

**Props**:

```typescript
interface CostAnalysisHomeProps {
  onNavigate?: (section: string) => void;
}
```

---

### **2. CostAnalysisDashboard.tsx** (Metrics Display)

**Purpose**: Show key metrics and overview cards

**Metric Cards**:

```
┌──────────────────────┐  ┌──────────────────────┐
│ Average IN Cost      │  │ Average COM Cost     │
│ $15.50               │  │ $12.80               │
└──────────────────────┘  └──────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│ Average Savings      │  │ Total Products       │
│ 17.4% / $2.70        │  │ 50                   │
└──────────────────────┘  └──────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│ Best Value Source    │  │ Potential Monthly    │
│ International (COM)  │  │ Savings: $1,350      │
└──────────────────────┘  └──────────────────────┘
```

**Code Structure**:

```typescript
export const CostAnalysisDashboard = ({ costs }: Props) => {
  // Calculate metrics
  const avgINCost = calculateAverage(costs.map((c) => c.inTotalCost));
  const avgCOMCost = calculateAverage(costs.map((c) => c.comTotalCost));
  const avgSavings = ((avgINCost - avgCOMCost) / avgCOMCost) * 100;

  return (
    <Box>
      <Grid container spacing={3}>
        <MetricCard title="Avg IN Cost" value={avgINCost} />
        <MetricCard title="Avg COM Cost" value={avgCOMCost} />
        <MetricCard title="Avg Savings" value={avgSavings} percentage />
        {/* More cards */}
      </Grid>
    </Box>
  );
};
```

---

### **3. CostComparisonTable.tsx** (Main Data Table)

**Purpose**: Display all products with cost comparison

**Columns**:
| Product | IN Cost | COM Cost | Diff | % Save | Source | Margin | Actions |
|---------|---------|----------|------|--------|--------|--------|---------|

**Features**:

- Sortable columns
- Color-coded savings (green/yellow/red)
- Inline cost editing
- Expand row for details
- Select multiple for bulk actions
- Export selected

---

### **4. CostEntryForm.tsx** (Add/Edit Form)

**Purpose**: Form for adding/editing product costs

**Form Sections**:

**Section 1: Product Info**

```
- Product ID (dropdown/search)
- Product Name (auto-fill)
- Category (auto-fill)
- Product Weight
```

**Section 2: India (IN) Sourcing**

```
- Cost in INR
- Exchange Rate (auto-fetch)
- Shipping Cost
- Taxes/Duties
- [Calculated] Total IN Cost
```

**Section 3: International (COM) Sourcing**

```
- Product Cost (USD)
- Shipping Cost
- Customs/Duties
- Conversion Fee
- [Calculated] Total COM Cost
```

**Section 4: Analysis**

```
- [Calculated] Cost Difference
- [Calculated] Difference %
- Recommended Source (auto-select)
- Profit Margin
- Selling Price
```

**Section 5: Supplier Info**

```
- Supplier IN (dropdown)
- Min Order Qty IN
- Lead Time IN (days)
- Supplier COM (dropdown)
- Min Order Qty COM
- Lead Time COM (days)
```

**Section 6: Notes**

```
- Additional notes
- Review dates
```

---

### **5. CostComparisonChart.tsx** (Visualizations)

**Purpose**: Charts and graphs for cost analysis

**Charts Available**:

```
1. Bar Chart: IN vs COM Cost Comparison
2. Pie Chart: Savings Distribution (IN/COM/Equal)
3. Line Chart: Cost Trend by Category
4. Scatter Plot: Cost vs Margin
5. Box Plot: Cost Range by Category
```

**Example Implementation**:

```typescript
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={chartData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="productName" />
    <YAxis />
    <Bar dataKey="inTotalCost" fill="#8884d8" name="IN Cost" />
    <Bar dataKey="comTotalCost" fill="#82ca9d" name="COM Cost" />
  </BarChart>
</ResponsiveContainer>
```

---

### **6. CostFilters.tsx** (Filtering Component)

**Purpose**: Filter and search products

**Filter Options**:

```
- By Product Name (search)
- By Category (dropdown)
- By Cost Range (min-max slider)
- By Savings % Range
- By Recommended Source (IN/COM/Mixed)
- By Supplier
- By Profit Margin Range
```

**Implementation**:

```typescript
interface FilterOptions {
  searchText: string;
  category: string[];
  costRange: [number, number];
  savingsRange: [number, number];
  recommendedSource: string[];
  supplier: string[];
}
```

---

### **7. CostReportExport.tsx** (Reports & Export)

**Purpose**: Generate reports and export data

**Reports**:

1. **Savings Report**

   - Products ranked by savings
   - Total potential savings
   - Monthly/Annual projections

2. **Supplier Comparison**

   - IN supplier performance
   - COM supplier performance
   - Average costs by supplier

3. **Category Analysis**

   - Cost breakdown by category
   - Best/worst categories
   - Recommendations

4. **Profitability Report**
   - Margin analysis
   - ROI calculation
   - Break-even analysis

**Export Formats**:

- CSV
- Excel (with formulas)
- PDF
- JSON

---

## 🔄 State Management Structure

### **Top-Level State** (in App.tsx or CostAnalysisHome.tsx)

```typescript
interface CostAnalysisState {
  // Data
  costs: ProductCostAnalysis[];

  // UI State
  loading: boolean;
  error: string | null;
  selectedView: "overview" | "detailed" | "reports";
  selectedCosts: string[]; // Selected product IDs

  // Filters
  filters: FilterOptions;
  sortBy: string;
  sortOrder: "asc" | "desc";

  // Dialog State
  openDialog: boolean;
  editingCostId: string | null;
  dialogMode: "add" | "edit";
}
```

---

## 🔄 CRUD Operations

### **Create**

```typescript
const handleAddCost = (newCost: ProductCostAnalysis) => {
  setCosts([...costs, { ...newCost, id: Date.now().toString() }]);
};
```

### **Read**

```typescript
const handleFetchCosts = async () => {
  setLoading(true);
  try {
    const data = await fetchFromAPI("/api/costs");
    setCosts(data);
  } catch (err) {
    setError(err.message);
  }
  setLoading(false);
};
```

### **Update**

```typescript
const handleUpdateCost = (id: string, updatedCost: ProductCostAnalysis) => {
  setCosts(costs.map((c) => (c.id === id ? updatedCost : c)));
};
```

### **Delete**

```typescript
const handleDeleteCost = (id: string) => {
  setCosts(costs.filter((c) => c.id !== id));
};
```

---

## 📐 Form Calculation Formulas

### **Automatic Calculations**

```typescript
// India Total Cost
inTotalCost = inCostINR / exchangeRate + inShipping + inTaxesDuties;

// International Total Cost
comTotalCost = comCostUSD + comShipping + comCustoms + comConversionFee;

// Cost Comparison
costDifference = inTotalCost - comTotalCost;
differencePercentage = (costDifference / comTotalCost) * 100;

// Margin Calculation
marginIN = sellingPrice - inTotalCost;
marginCOM = sellingPrice - comTotalCost;

// ROI Calculation
roi = (marginIN / inTotalCost) * 100; // For IN sourcing

// Payback Period
paybackPeriod = (inTotalCost - comTotalCost) / monthlyOrderQty;

// Recommended Source
recommendedSource = inTotalCost < comTotalCost ? "IN" : "COM";
```

---

## 🎨 Styling & Material-UI Components

### **Required MUI Components**

```typescript
// Cards & Layout
Card, CardContent, CardHeader, Box, Container, Grid, Paper;

// Tables
Table, TableBody, TableCell, TableContainer, TableHead, TableRow;
TablePagination, TableSortLabel;

// Forms
TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions;
FormControl, Select, MenuItem, FormHelperText, Slider;

// Data Display
Chip, Badge, Tooltip, Typography;

// Charts
ResponsiveContainer, BarChart, LineChart, PieChart, Bar, Line, Pie;

// Navigation
Tabs, Tab;

// Other
CircularProgress, Snackbar, Alert;
```

---

## 🚀 Implementation Phases

### **Phase 1: MVP (Week 1-2)**

- ✅ Basic data table (IN vs COM)
- ✅ Simple form for adding costs
- ✅ Basic calculations
- ✅ Dashboard metrics
- ✅ Export to CSV

### **Phase 2: Enhancement (Week 3-4)**

- ✅ Advanced filtering
- ✅ Charts and visualizations
- ✅ Bulk operations
- ✅ Advanced reports
- ✅ Inline editing

### **Phase 3: Integration (Week 5-6)**

- ✅ API integration
- ✅ Real-time exchange rates
- ✅ Shipping cost API
- ✅ Historical tracking
- ✅ Mobile optimization

### **Phase 4: Polish (Week 7-8)**

- ✅ Performance optimization
- ✅ Advanced analytics
- ✅ User preferences
- ✅ Testing & QA
- ✅ Documentation

---

## 📋 File Structure

```
src/
├── components/
│   ├── CostAnalysis/
│   │   ├── CostAnalysisHome.tsx
│   │   ├── CostAnalysisDashboard.tsx
│   │   ├── CostComparisonTable.tsx
│   │   ├── CostEntryForm.tsx
│   │   ├── CostComparisonChart.tsx
│   │   ├── CostFilters.tsx
│   │   ├── CostReportExport.tsx
│   │   ├── styles.ts (Material-UI sx styles)
│   │   ├── hooks.ts (custom hooks)
│   │   ├── utils.ts (calculations & helpers)
│   │   └── index.ts (exports)
│   │
│   └── ... (existing components)
│
├── types/
│   ├── cost-analysis.ts (TypeScript interfaces)
│   └── ... (existing types)
│
├── services/
│   ├── costAnalysisService.ts (API calls)
│   └── ... (existing services)
│
└── ... (existing structure)
```

---

## 🔗 Integration with App

### **Menu Item Addition**

```typescript
{
  id: 'cost-analysis',
  label: 'Cost Analysis',
  icon: TrendingUp,
  // or use CurrencyExchange icon
}
```

### **App.tsx Integration**

```typescript
import { CostAnalysisHome } from "./components/CostAnalysis";

// In the routing logic:
{
  activeMenu === "cost-analysis" && <CostAnalysisHome />;
}
```

---

## 🧪 Testing Checklist

- [ ] Form validation works
- [ ] Calculations are accurate
- [ ] Filters work correctly
- [ ] Export generates proper files
- [ ] Charts render correctly
- [ ] Mobile responsive
- [ ] Loading states display
- [ ] Error handling works
- [ ] Performance acceptable
- [ ] Accessibility compliant

---

## 📊 Success Metrics

✅ Users can compare IN vs COM costs in < 10 seconds
✅ Cost calculations are 100% accurate
✅ Savings recommendations are clear
✅ Mobile-friendly interface works smoothly
✅ Export functionality works reliably
✅ Page load time < 2 seconds
✅ No data validation errors reach database
✅ Users make faster sourcing decisions

---

## 🚀 Next Steps

1. **Approved Requirements** → Review COST_ANALYSIS_PAGE_REQUIREMENTS.md
2. **Design UI** → Create wireframes/mockups
3. **Develop Components** → Build components as per structure
4. **Integrate Data** → Connect with backend/API
5. **Testing** → Test all functionality
6. **Deploy** → Roll out to production

---

This implementation plan provides a complete roadmap for building the Cost Analysis page.
