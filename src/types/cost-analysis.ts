/**
 * Cost Analysis Types and Interfaces
 * TypeScript definitions for India vs International sourcing cost comparison
 */

export interface ProductCostAnalysis {
    // Identifiers
    id: string
    productId: string
    productName: string
    category: string
    productWeight: number // in grams

    // India (IN) Sourcing
    inCostINR: number // Cost in Indian Rupees
    exchangeRate: number // Current INR to USD rate
    inCostUSD: number // Converted to USD
    inShipping: number // Shipping cost from India
    inTaxesDuties: number // Import taxes and duties
    inTotalCost: number // Total landed cost
    supplierIN: string // India supplier name
    supplierINId: string // India supplier ID
    minOrderQtyIN: number // Minimum order quantity
    leadTimeIN: number // Days to receive

    // International (COM) Sourcing
    comCostUSD: number // Direct product cost
    comShipping: number // International shipping
    comCustoms: number // Customs and duties
    comConversionFee: number // Payment processing fee
    comTotalCost: number // Total landed cost
    supplierCOM: string // International supplier
    supplierCOMId: string // Int'l supplier ID
    minOrderQtyComm: number // Minimum order quantity
    leadTimeComm: number // Days to receive

    // Analysis & Calculations
    costDifference: number // IN Total - COM Total
    differencePercentage: number // (Difference / COM Total) * 100
    recommendedSource: 'IN' | 'COM' | 'MIXED'
    potentialSavings: number // Monthly savings potential
    sourcingStrategy: string // Sourcing recommendation
    marginIN: number // Profit margin if sourced from IN
    marginCOM: number // Profit margin if sourced from COM
    sellingPrice: number // Expected selling price
    roi: number // Return on investment %
    paybackPeriod: number // Days to payback

    // Notes & Tracking
    notes: string
    lastReviewDate: Date
    nextReviewDate: Date

    // Metadata
    createdDate: Date
    lastUpdated: Date
    createdBy: string
    lastUpdatedBy: string
    isActive: boolean
}

export interface FilterOptions {
    searchText: string
    category: string[]
    costRange: [number, number]
    savingsRange: [number, number]
    recommendedSource: string[]
    supplier: string[]
}

export interface CostMetrics {
    avgINCost: number
    avgCOMCost: number
    avgSavings: number
    avgSavingsPercent: number
    totalProducts: number
    productsSourcedIN: number
    productsSourcedCOM: number
    totalMonthlyPotentialSavings: number
}
