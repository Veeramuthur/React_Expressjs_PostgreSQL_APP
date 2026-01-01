# Product Cost Analysis & IN vs COM Comparison Page - Requirements

## 📋 Overview

This page manages and analyzes FBA product costs, comparing Domestic (IN - India) vs International (COM - Commerce/Global) pricing strategies to optimize profitability.

## 🎯 Page Purpose

Analyze and track estimated product costs across different sourcing regions (India vs International) to make informed decisions on:

- Product sourcing optimization
- Cost comparison between regions
- Margin calculation
- Profitability analysis
- Competitive pricing strategy

---

## 📊 Data Structure & Fields

### Main Fields Required

#### **1. Est.Product Cost (Estimated Product Cost)**

**Definition**: The estimated/approximate cost to source a product from supplier

**Field Details**:

```
Field Name: estimatedProductCost
Type: Number (Currency)
Format: USD ($)
Validation: Must be > 0
Decimal Places: 2
Range: $0.01 to $10,000
```

**Sub-fields**:

- **IN Cost**: Cost when sourcing from India

  - Currency: INR or USD
  - Typical range: Product cost in Indian market

- **COM Cost**: Cost when sourcing from International/Global suppliers
  - Currency: USD
  - Typical range: International/wholesale pricing

#### **2. IN vs COM Comparison Fields**

**Detailed Field Breakdown**:

```
┌─────────────────────────────────────────────────────┐
│ IN (India) Cost Section                             │
├─────────────────────────────────────────────────────┤
│ • INR Cost (Indian Rupees)                          │
│ • USD Equivalent (converted)                        │
│ • Shipping Cost (India to FBA)                      │
│ • Tax/Duties (if applicable)                        │
│ • Total IN Cost                                     │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ COM (International) Cost Section                    │
├─────────────────────────────────────────────────────┤
│ • Product Cost (USD)                                │
│ • Shipping Cost (Int'l to FBA)                      │
│ • Customs/Duties                                    │
│ • Conversion Fees (if applicable)                   │
│ • Total COM Cost                                    │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Comparison Metrics                                  │
├─────────────────────────────────────────────────────┤
│ • Cost Difference (IN vs COM)                       │
│ • Percentage Difference                             │
│ • Recommended Source                                │
│ • Savings Amount                                    │
└─────────────────────────────────────────────────────┘
```

---

## 📐 Complete Field List

| Field                   | Type       | Format       | Example             | Purpose                 |
| ----------------------- | ---------- | ------------ | ------------------- | ----------------------- |
| **Product ID**          | String     | PROD001      | PROD001             | Unique identifier       |
| **Product Name**        | String     | Text         | Wireless Headphones | Product description     |
| **Category**            | String     | Text         | Electronics         | Product category        |
| **Product Weight**      | Number     | kg           | 0.25                | For shipping calc       |
| **IN Cost (INR)**       | Currency   | ₹            | 1,200               | India wholesale price   |
| **INR to USD Rate**     | Number     | Rate         | 83.5                | Current exchange rate   |
| **IN Cost (USD)**       | Currency   | $            | 14.37               | Converted from INR      |
| **IN Shipping Cost**    | Currency   | $            | 2.50                | India to FBA cost       |
| **IN Taxes/Duties**     | Currency   | $            | 0.50                | Import taxes            |
| **IN Total Cost**       | Currency   | $            | 17.37               | Total landed cost       |
| **COM Cost (USD)**      | Currency   | $            | 10.50               | International wholesale |
| **COM Shipping Cost**   | Currency   | $            | 3.00                | International shipping  |
| **COM Customs**         | Currency   | $            | 1.00                | Customs/duties          |
| **COM Conversion Fee**  | Currency   | $            | 0.25                | Payment gateway fee     |
| **COM Total Cost**      | Currency   | $            | 14.75               | Total landed cost       |
| **Cost Difference**     | Currency   | $            | 2.62                | IN Total - COM Total    |
| **Difference %**        | Percentage | %            | 17.77               | (IN-COM)/COM \* 100     |
| **Recommended Source**  | String     | IN/COM       | IN                  | Better value option     |
| **Potential Savings**   | Currency   | $            | 2.62                | Monthly savings qty     |
| **Supplier IN**         | String     | Text         | Tech Suppliers Inc  | India supplier          |
| **Supplier COM**        | String     | Text         | Global Wholesale    | Int'l supplier          |
| **Sourcing Strategy**   | String     | Mixed/IN/COM | Mixed               | Recommended strategy    |
| **Min Order Qty IN**    | Number     | Units        | 50                  | Minimum order           |
| **Min Order Qty COM**   | Number     | Units        | 100                 | Minimum order           |
| **Lead Time IN**        | Number     | Days         | 14                  | Days to receive         |
| **Lead Time COM**       | Number     | Days         | 30                  | Days to receive         |
| **Profitability (IN)**  | Currency   | $            | 8.63                | Margin if sourced IN    |
| **Profitability (COM)** | Currency   | $            | 10.25               | Margin if sourced COM   |
| **Notes**               | Text       | Long text    | Details             | Additional info         |

---

## 🏗️ Page Layout Design

### **Dashboard/Overview Section**

```
┌──────────────────────────────────────────────────────┐
│ Product Cost Analysis Dashboard                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│  [Metric Cards - 4 cards]                           │
│  ┌──────────┬──────────┬──────────┬──────────┐     │
│  │ Avg IN   │ Avg COM  │ Avg      │ Total    │     │
│  │ Cost:    │ Cost:    │ Savings: │ Products │     │
│  │ $15.50   │ $12.80   │ 17.4%    │ 50       │     │
│  └──────────┴──────────┴──────────┴──────────┘     │
│                                                      │
└──────────────────────────────────────────────────────┘
```

### **Main Data Table**

```
Product | Cost IN | Cost COM | Savings | % Saving | Source | Margin
--------|---------|----------|---------|----------|--------|--------
Item 1  | $14.37  | $10.50   | $3.87   | 36.8%    | COM    | $10.50
Item 2  | $8.50   | $12.00   | -$3.50  | -29.2%   | IN     | $16.50
Item 3  | $25.50  | $28.00   | -$2.50  | -8.9%    | IN     | $9.50
```

### **Detailed View Section**

```
Product Details | IN Analysis | COM Analysis | Comparison | Actions
```

---

## 🔄 Filter & Sort Options

### **Filters**

- By Product Category
- By Estimated Cost Range (min-max)
- By Savings Amount
- By Recommended Source (IN/COM/Mixed)
- By Supplier
- By Profitability Range

### **Sort Options**

- Highest Savings
- Lowest Cost
- Highest Margin
- Lead Time
- Product Name
- Cost Difference %

---

## 📈 Key Metrics & KPIs

### **Display Metrics**

1. **Average IN Cost**: Mean of all India sourcing costs
2. **Average COM Cost**: Mean of all International sourcing costs
3. **Average Savings**: Mean cost difference across products
4. **Cost Savings %**: Average percentage savings
5. **Total Sourcing Advantage**: Cumulative savings potential
6. **Best Value Category**: Category with highest savings
7. **Mixed Source Products**: Count of items using both sources

---

## 💾 CRUD Operations

### **Create (Add New Product Cost Analysis)**

```
Add Product Cost Analysis
├─ Select Product (dropdown)
├─ Input IN Cost Details
│  ├─ INR Cost
│  ├─ Shipping
│  └─ Taxes
├─ Input COM Cost Details
│  ├─ USD Cost
│  ├─ Shipping
│  └─ Customs
├─ Select Recommended Source
└─ Save
```

### **Read (View)**

- List view: All products with cost comparison
- Detail view: Full cost breakdown for single product
- Comparison view: Side-by-side IN vs COM analysis
- Report view: Savings analysis and recommendations

### **Update (Edit)**

- Modify IN costs
- Modify COM costs
- Update exchange rates
- Change recommended source
- Update supplier information

### **Delete**

- Remove product cost analysis
- Archive instead of hard delete (optional)

---

## 📊 Report & Export Features

### **Reports Available**

1. **Cost Savings Report**

   - Products ranked by savings
   - Total potential savings
   - Recommended sourcing strategy

2. **Supplier Comparison Report**

   - IN supplier performance
   - COM supplier performance
   - Best value by supplier

3. **Category Analysis Report**

   - Cost by category
   - Savings by category
   - Margin by category

4. **Monthly Savings Report**
   - Based on order quantities
   - Projected annual savings
   - ROI on each product

### **Export Formats**

- CSV (for Excel)
- PDF (for sharing)
- Excel (with formulas)
- JSON (for API)

---

## 🎯 Features & Functionality

### **Automatic Calculations**

```
✅ IN Total Cost = INR Cost (USD) + Shipping + Taxes
✅ COM Total Cost = Product Cost + Shipping + Customs + Fees
✅ Cost Difference = IN Total - COM Total
✅ Savings % = (Cost Difference / COM Total) * 100
✅ Recommended Source = (IN Total < COM Total) ? "IN" : "COM"
✅ Margin = (Selling Price - Cost) for each source
✅ Payback Period = (Extra Investment) / (Monthly Savings)
```

### **Smart Recommendations**

- **Green**: Significant savings (>20%)
- **Yellow**: Moderate savings (5-20%)
- **Red**: Higher cost source (recommend alternative)
- **Mixed**: Use both sources based on quantity

---

## 🔐 Data Validation Rules

| Field                 | Validation | Error Message                  |
| --------------------- | ---------- | ------------------------------ |
| **Est. Product Cost** | > 0        | Cost must be greater than 0    |
| **IN Cost**           | > 0        | India cost is required         |
| **COM Cost**          | > 0        | International cost is required |
| **Exchange Rate**     | > 0        | Valid exchange rate required   |
| **Shipping Cost**     | >= 0       | Shipping cannot be negative    |
| **Tax/Duty**          | >= 0       | Tax/Duty cannot be negative    |
| **Product ID**        | Unique     | Product ID already exists      |
| **Supplier Name**     | Required   | Supplier name is required      |

---

## 🎨 UI/UX Components Required

### **Tables**

- Cost comparison table
- Product listing table
- Savings analysis table
- Supplier comparison table

### **Charts**

- Cost comparison bar chart (IN vs COM)
- Savings distribution pie chart
- Savings trend line chart
- Category-wise cost breakdown

### **Cards/Metrics**

- Total IN Cost card
- Total COM Cost card
- Total Savings card
- Best Value Product card

### **Forms**

- Cost entry form
- Cost update form
- Bulk import form
- Cost comparison form

### **Dialogs**

- Add product cost dialog
- Edit cost details dialog
- Delete confirmation dialog
- Savings calculation dialog

---

## 📱 Responsive Requirements

- **Desktop**: Full layout with all features
- **Tablet**: Stacked sections, scrollable tables
- **Mobile**: Swipeable cards, collapsed details

---

## 🔗 Integration Points

### **Integration with Existing Components**

1. **Supplier Management**: Link to supplier data
2. **Dashboard**: Show savings metrics
3. **Inventory**: Link to product quantities
4. **Analytics**: Feed cost data for reporting

### **External Integrations**

- Currency exchange rate API
- Shipping cost API
- Customs/tax calculation API

---

## 📋 Sample Data Structure

```typescript
interface ProductCostAnalysis {
  id: string;
  productId: string;
  productName: string;
  category: string;
  productWeight: number;

  // India (IN) Sourcing
  inCostINR: number;
  exchangeRate: number;
  inCostUSD: number;
  inShipping: number;
  inTaxesDuties: number;
  inTotalCost: number;
  supplierIN: string;
  minOrderQtyIN: number;
  leadTimeIN: number;

  // International (COM) Sourcing
  comCostUSD: number;
  comShipping: number;
  comCustoms: number;
  comConversionFee: number;
  comTotalCost: number;
  supplierCOM: string;
  minOrderQtyComm: number;
  leadTimeComm: number;

  // Analysis
  costDifference: number;
  differencePercentage: number;
  recommendedSource: "IN" | "COM" | "MIXED";
  potentialSavings: number;
  sourcingStrategy: string;
  marginIN: number;
  marginCOM: number;
  notes: string;

  // Metadata
  createdDate: Date;
  lastUpdated: Date;
  createdBy: string;
  lastUpdatedBy: string;
}
```

---

## ✨ Key Features Summary

✅ Dual-source cost comparison (India vs International)
✅ Automatic cost calculations and conversions
✅ Savings analysis and recommendations
✅ Supplier management integration
✅ Margin calculation and analysis
✅ Real-time cost comparison
✅ Export and reporting capabilities
✅ Mobile-responsive design
✅ Advanced filtering and sorting
✅ Historical cost tracking
✅ Bulk import/update capability
✅ Cost simulation for different quantities

---

## 🚀 Implementation Priority

### **Phase 1 (MVP)**

- Basic cost entry form
- Simple comparison table
- IN vs COM calculation
- Recommended source display

### **Phase 2**

- Advanced filtering
- Savings metrics cards
- Basic reports
- Bulk operations

### **Phase 3**

- Charts and visualizations
- Historical tracking
- API integrations
- Advanced analytics

---

## 📝 Success Criteria

✅ Users can easily compare IN vs COM costs
✅ Automatic calculations are accurate
✅ Savings recommendations are clear
✅ Mobile-friendly interface
✅ Export functionality works
✅ Performance: < 2s load time
✅ Data validation prevents errors
✅ User can make sourcing decisions quickly

---

This requirements document provides a comprehensive specification for the "Est.Product Cost" and "IN VS COM" comparison page for the FBA Dashboard.
