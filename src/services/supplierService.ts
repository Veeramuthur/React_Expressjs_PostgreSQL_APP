const API_BASE_URL = 'http://localhost:5000/api/suppliers'

export interface SupplierProduct {
    id: string | number
    productName: string
    productId: string
    supplierName: string
    supplierId: string
    perProductCost: number
    costCurrency: string
    moq: number
    websiteLink: string
    accountManager: string
    contactInfo: string
    physicalAddress: string
}

// Helper function to handle API errors
const handleApiError = (error: any) => {
    console.error('API Error:', error)
    throw new Error(error.response?.data?.error || error.message || 'An error occurred')
}

// Fetch all suppliers
export const fetchSuppliers = async (): Promise<SupplierProduct[]> => {
    try {
        const response = await fetch(API_BASE_URL)
        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }

        // Transform database response to match frontend interface
        return result.data.map((item: any) => ({
            id: item.id,
            productName: item.product_name,
            productId: item.product_id,
            supplierName: item.supplier_name,
            supplierId: item.supplier_id,
            perProductCost: item.per_product_cost,
            costCurrency: item.cost_currency || 'USD',
            moq: item.moq || 0,
            websiteLink: item.website_link || '',
            accountManager: item.account_manager || '',
            contactInfo: item.contact_info || '',
            physicalAddress: item.physical_address || '',
        }))
    } catch (error) {
        handleApiError(error)
    }
}

// Fetch supplier by ID
export const fetchSupplierById = async (id: string | number): Promise<SupplierProduct> => {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`)
        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }

        const item = result.data
        return {
            id: item.id,
            productName: item.product_name,
            productId: item.product_id,
            supplierName: item.supplier_name,
            supplierId: item.supplier_id,
            perProductCost: item.per_product_cost,
            costCurrency: item.cost_currency || 'USD',
            moq: item.moq || 0,
            websiteLink: item.website_link || '',
            accountManager: item.account_manager || '',
            contactInfo: item.contact_info || '',
            physicalAddress: item.physical_address || '',
        }
    } catch (error) {
        handleApiError(error)
    }
}

// Create supplier
export const createSupplier = async (supplier: Omit<SupplierProduct, 'id'>): Promise<SupplierProduct> => {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                productName: supplier.productName,
                productId: supplier.productId,
                supplierName: supplier.supplierName,
                supplierId: supplier.supplierId,
                perProductCost: supplier.perProductCost,
                costCurrency: supplier.costCurrency,
                moq: supplier.moq,
                websiteLink: supplier.websiteLink,
                accountManager: supplier.accountManager,
                contactInfo: supplier.contactInfo,
                physicalAddress: supplier.physicalAddress,
            }),
        })

        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }

        const item = result.data
        return {
            id: item.id,
            productName: item.product_name,
            productId: item.product_id,
            supplierName: item.supplier_name,
            supplierId: item.supplier_id,
            perProductCost: item.per_product_cost,
            costCurrency: item.cost_currency || 'USD',
            moq: item.moq || 0,
            websiteLink: item.website_link || '',
            accountManager: item.account_manager || '',
            contactInfo: item.contact_info || '',
            physicalAddress: item.physical_address || '',
        }
    } catch (error) {
        handleApiError(error)
    }
}

// Update supplier
export const updateSupplier = async (id: string | number, supplier: Omit<SupplierProduct, 'id'>): Promise<SupplierProduct> => {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                productName: supplier.productName,
                productId: supplier.productId,
                supplierName: supplier.supplierName,
                supplierId: supplier.supplierId,
                perProductCost: supplier.perProductCost,
                costCurrency: supplier.costCurrency,
                moq: supplier.moq,
                websiteLink: supplier.websiteLink,
                accountManager: supplier.accountManager,
                contactInfo: supplier.contactInfo,
                physicalAddress: supplier.physicalAddress,
            }),
        })

        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }

        const item = result.data
        return {
            id: item.id,
            productName: item.product_name,
            productId: item.product_id,
            supplierName: item.supplier_name,
            supplierId: item.supplier_id,
            perProductCost: item.per_product_cost,
            costCurrency: item.cost_currency || 'USD',
            moq: item.moq || 0,
            websiteLink: item.website_link || '',
            accountManager: item.account_manager || '',
            contactInfo: item.contact_info || '',
            physicalAddress: item.physical_address || '',
        }
    } catch (error) {
        handleApiError(error)
    }
}

// Delete supplier
export const deleteSupplier = async (id: string | number): Promise<void> => {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        })

        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }
    } catch (error) {
        handleApiError(error)
    }
}

// Search suppliers
export const searchSuppliers = async (query: string): Promise<SupplierProduct[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/search/query?query=${encodeURIComponent(query)}`)
        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }

        return result.data.map((item: any) => ({
            id: item.id,
            productName: item.product_name,
            productId: item.product_id,
            supplierName: item.supplier_name,
            supplierId: item.supplier_id,
            perProductCost: item.per_product_cost,
            costCurrency: item.cost_currency || 'USD',
            moq: item.moq || 0,
            websiteLink: item.website_link || '',
            accountManager: item.account_manager || '',
            contactInfo: item.contact_info || '',
            physicalAddress: item.physical_address || '',
        }))
    } catch (error) {
        handleApiError(error)
    }
}

// Filter suppliers
export const filterSuppliers = async (filters: {
    productName?: string
    supplierName?: string
    minCost?: number
    maxCost?: number
}): Promise<SupplierProduct[]> => {
    try {
        const queryParams = new URLSearchParams()
        if (filters.productName) queryParams.append('productName', filters.productName)
        if (filters.supplierName) queryParams.append('supplierName', filters.supplierName)
        if (filters.minCost !== undefined) queryParams.append('minCost', filters.minCost.toString())
        if (filters.maxCost !== undefined) queryParams.append('maxCost', filters.maxCost.toString())

        const response = await fetch(`${API_BASE_URL}/filter/advanced?${queryParams.toString()}`)
        const result = await response.json()

        if (!result.success) {
            throw new Error(result.error)
        }

        return result.data.map((item: any) => ({
            id: item.id,
            productName: item.product_name,
            productId: item.product_id,
            supplierName: item.supplier_name,
            supplierId: item.supplier_id,
            perProductCost: item.per_product_cost,
            costCurrency: item.cost_currency || 'USD',
            moq: item.moq || 0,
            websiteLink: item.website_link || '',
            accountManager: item.account_manager || '',
            contactInfo: item.contact_info || '',
            physicalAddress: item.physical_address || '',
        }))
    } catch (error) {
        handleApiError(error)
    }
}
