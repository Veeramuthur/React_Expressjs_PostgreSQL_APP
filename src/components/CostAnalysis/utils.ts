/**
 * Cost Analysis Utility Functions
 * Calculations and helpers for cost analysis
 */

import type { ProductCostAnalysis, CostMetrics } from '../../types/cost-analysis'

/**
 * Calculate all metrics from cost data
 */
export const calculateMetrics = (costs: ProductCostAnalysis[]): CostMetrics => {
    if (costs.length === 0) {
        return {
            avgINCost: 0,
            avgCOMCost: 0,
            avgSavings: 0,
            avgSavingsPercent: 0,
            totalProducts: 0,
            productsSourcedIN: 0,
            productsSourcedCOM: 0,
            totalMonthlyPotentialSavings: 0,
        }
    }

    const avgINCost =
        costs.reduce((sum, c) => sum + c.inTotalCost, 0) / costs.length
    const avgCOMCost =
        costs.reduce((sum, c) => sum + c.comTotalCost, 0) / costs.length
    const avgSavings = avgINCost - avgCOMCost
    const avgSavingsPercent = (avgSavings / avgCOMCost) * 100
    const totalMonthlyPotentialSavings = costs.reduce(
        (sum, c) => sum + c.potentialSavings,
        0,
    )
    const productsSourcedIN = costs.filter(
        (c) => c.recommendedSource === 'IN',
    ).length
    const productsSourcedCOM = costs.filter(
        (c) => c.recommendedSource === 'COM',
    ).length

    return {
        avgINCost,
        avgCOMCost,
        avgSavings,
        avgSavingsPercent,
        totalProducts: costs.length,
        productsSourcedIN,
        productsSourcedCOM,
        totalMonthlyPotentialSavings,
    }
}

/**
 * Format currency values
 */
export const formatCurrency = (value: number, prefix = '$'): string => {
    return `${prefix}${value.toFixed(2)}`
}

/**
 * Format percentage values
 */
export const formatPercent = (value: number): string => {
    return `${value.toFixed(1)}%`
}

/**
 * Determine color based on savings percentage
 */
export const getSavingsColor = (percent: number): string => {
    if (percent > 15) return '#4caf50' // Green - significant savings
    if (percent > 5) return '#ff9800' // Orange - moderate savings
    return '#f44336' // Red - low savings
}

/**
 * Auto-calculate total costs based on components
 */
export const calculateINTotalCost = (
    costUSD: number,
    shipping: number,
    taxes: number,
): number => {
    return costUSD + shipping + taxes
}

export const calculateCOMTotalCost = (
    cost: number,
    shipping: number,
    customs: number,
    fee: number,
): number => {
    return cost + shipping + customs + fee
}

/**
 * Calculate margin given cost and selling price
 */
export const calculateMargin = (sellingPrice: number, cost: number): number => {
    return sellingPrice - cost
}

/**
 * Calculate ROI percentage
 */
export const calculateROI = (
    sellingPrice: number,
    cost: number,
): number => {
    if (cost === 0) return 0
    return ((sellingPrice - cost) / cost) * 100
}

/**
 * Determine recommended source
 */
export const getRecommendedSource = (
    inTotal: number,
    comTotal: number,
): 'IN' | 'COM' | 'MIXED' => {
    const diff = Math.abs(inTotal - comTotal)
    const maxCost = Math.max(inTotal, comTotal)
    const percentDiff = (diff / maxCost) * 100

    if (percentDiff < 3) {
        return 'MIXED' // Costs are very similar
    }
    return inTotal < comTotal ? 'IN' : 'COM'
}

/**
 * Get sourcing strategy text
 */
export const getSourcingStrategy = (
    recommendedSource: 'IN' | 'COM' | 'MIXED',
    inTotal: number,
    comTotal: number,
    leadTimeIN: number,
    leadTimeCOM: number,
): string => {
    const savingsPercent = ((inTotal - comTotal) / Math.max(inTotal, comTotal)) * 100

    if (recommendedSource === 'IN') {
        return `Source from India for ${Math.abs(savingsPercent).toFixed(1)}% cost savings and ${leadTimeIN} day lead time`
    } else if (recommendedSource === 'COM') {
        return `Source from International for ${Math.abs(savingsPercent).toFixed(1)}% better pricing (${leadTimeCOM} day lead time)`
    } else {
        return `Mixed sourcing strategy - costs are similar. Consider lead time preference (IN: ${leadTimeIN} days vs COM: ${leadTimeCOM} days)`
    }
}

/**
 * Filter costs based on filter options
 */
export const filterCosts = (
    costs: ProductCostAnalysis[],
    filters: {
        searchText: string
        category: string[]
        costRange: [number, number]
        savingsRange: [number, number]
        recommendedSource: string[]
    },
): ProductCostAnalysis[] => {
    return costs.filter((cost) => {
        // Search text filter
        if (
            filters.searchText &&
            !cost.productName
                .toLowerCase()
                .includes(filters.searchText.toLowerCase())
        ) {
            return false
        }

        // Category filter
        if (
            filters.category.length > 0 &&
            !filters.category.includes(cost.category)
        ) {
            return false
        }

        // Cost range filter
        if (
            cost.comTotalCost < filters.costRange[0] ||
            cost.comTotalCost > filters.costRange[1]
        ) {
            return false
        }

        // Savings range filter
        if (
            cost.differencePercentage < filters.savingsRange[0] ||
            cost.differencePercentage > filters.savingsRange[1]
        ) {
            return false
        }

        // Recommended source filter
        if (
            filters.recommendedSource.length > 0 &&
            !filters.recommendedSource.includes(cost.recommendedSource)
        ) {
            return false
        }

        return true
    })
}
