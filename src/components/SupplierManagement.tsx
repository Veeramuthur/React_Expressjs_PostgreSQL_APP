import { useState, useEffect } from 'react'
import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    CircularProgress,
    Alert,
    InputAdornment,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from '@mui/material'
import { Add, Edit, Delete, Search as SearchIcon } from '@mui/icons-material'
import {
    fetchSuppliers,
    createSupplier,
    updateSupplier,
    deleteSupplier,
    searchSuppliers,
    filterSuppliers,
    type SupplierProduct,
} from '../services/supplierService'

interface SupplierManagementProps {
    suppliers?: SupplierProduct[]
    onAddSupplier?: (supplier: SupplierProduct) => void
    onUpdateSupplier?: (id: string, supplier: SupplierProduct) => void
    onDeleteSupplier?: (id: string) => void
}

export const SupplierManagement = ({
    suppliers: initialSuppliers = [],
    onAddSupplier,
    onUpdateSupplier,
    onDeleteSupplier,
}: SupplierManagementProps) => {
    const [suppliers, setSuppliers] = useState<SupplierProduct[]>(initialSuppliers)
    const [openDialog, setOpenDialog] = useState(false)
    const [editingId, setEditingId] = useState<string | number | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [filterMode, setFilterMode] = useState<'none' | 'search' | 'filter'>('none')
    const [minCost, setMinCost] = useState<number | ''>('')
    const [maxCost, setMaxCost] = useState<number | ''>('')
    const [formData, setFormData] = useState<Omit<SupplierProduct, 'id'>>({
        productName: '',
        productId: '',
        supplierName: '',
        supplierId: '',
        perProductCost: 0,
        costCurrency: 'USD',
        moq: 0,
        websiteLink: '',
        accountManager: '',
        contactInfo: '',
        physicalAddress: '',
    })

    // Fetch suppliers on component mount
    useEffect(() => {
        loadSuppliers()
    }, [])

    // Clear messages after 5 seconds
    useEffect(() => {
        if (successMessage) {
            const timer = setTimeout(() => setSuccessMessage(null), 5000)
            return () => clearTimeout(timer)
        }
    }, [successMessage])

    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => setError(null), 5000)
            return () => clearTimeout(timer)
        }
    }, [error])

    const loadSuppliers = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await fetchSuppliers()
            setSuppliers(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load suppliers')
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value
        setSearchQuery(query)

        if (query.trim()) {
            try {
                setLoading(true)
                const data = await searchSuppliers(query)
                setSuppliers(data)
                setFilterMode('search')
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Search failed')
            } finally {
                setLoading(false)
            }
        } else {
            setFilterMode('none')
            loadSuppliers()
        }
    }

    const handleFilter = async () => {
        if (minCost === '' && maxCost === '' && !formData.productName && !formData.supplierName) {
            setFilterMode('none')
            loadSuppliers()
            return
        }

        try {
            setLoading(true)
            const data = await filterSuppliers({
                productName: formData.productName,
                supplierName: formData.supplierName,
                minCost: minCost !== '' ? Number(minCost) : undefined,
                maxCost: maxCost !== '' ? Number(maxCost) : undefined,
            })
            setSuppliers(data)
            setFilterMode('filter')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Filter failed')
        } finally {
            setLoading(false)
        }
    }

    const handleClearFilters = () => {
        setSearchQuery('')
        setMinCost('')
        setMaxCost('')
        setFormData({
            productName: '',
            productId: '',
            supplierName: '',
            supplierId: '',
            perProductCost: 0,
            costCurrency: 'USD',
            moq: 0,
            websiteLink: '',
            accountManager: '',
            contactInfo: '',
            physicalAddress: '',
        })
        setFilterMode('none')
        loadSuppliers()
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
        const target = e.target as HTMLInputElement
        const { name, value } = target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'perProductCost' ? parseFloat(value as string) || 0 : value,
        }))
    }

    const handleAddClick = () => {
        setEditingId(null)
        setFormData({
            productName: '',
            productId: '',
            supplierName: '',
            supplierId: '',
            perProductCost: 0,
            costCurrency: 'USD',
            moq: 0,
            websiteLink: '',
            accountManager: '',
            contactInfo: '',
            physicalAddress: '',
        })
        setOpenDialog(true)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setEditingId(null)
        setFormData({
            productName: '',
            productId: '',
            supplierName: '',
            supplierId: '',
            perProductCost: 0,
            costCurrency: 'USD',
            moq: 0,
            websiteLink: '',
            accountManager: '',
            contactInfo: '',
            physicalAddress: '',
        })
    }

    const handleSave = async () => {
        // Validation
        if (!formData.productName.trim() || !formData.productId.trim() ||
            !formData.supplierName.trim() || !formData.supplierId.trim() ||
            formData.perProductCost <= 0) {
            setError('Please fill in all fields with valid values')
            return
        }

        try {
            setLoading(true)
            setError(null)

            const newSupplier = await createSupplier(formData)

            // Update the suppliers list
            setSuppliers(prev => [newSupplier, ...prev])

            // Show success message
            setSuccessMessage('Product added successfully!')

            // Close dialog
            handleCloseDialog()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add product')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Box sx={{ width: '100%' }}>
            {/* Success and Error Messages */}
            {successMessage && (
                <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage(null)}>
                    {successMessage}
                </Alert>
            )}
            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 3,
                    flexWrap: { xs: 'wrap', sm: 'nowrap' },
                    gap: 2,
                }}
            >
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                    Supplier Management
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleAddClick}
                    disabled={loading}
                    sx={{ textTransform: 'none', fontSize: '1rem', whiteSpace: 'nowrap' }}
                >
                    Add Product
                </Button>
            </Box>

            {/* Search Bar */}
            <Box sx={{ mb: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search by product name, product ID, supplier name, or supplier ID..."
                    value={searchQuery}
                    onChange={handleSearch}
                    disabled={loading}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ mb: 2 }}
                />

                {/* Advanced Filter */}
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                    <TextField
                        label="Min Cost"
                        type="number"
                        value={minCost}
                        onChange={(e) => setMinCost(e.target.value ? parseFloat(e.target.value) : '')}
                        disabled={loading}
                        sx={{ minWidth: '150px' }}
                        inputProps={{ step: '0.01' }}
                    />
                    <TextField
                        label="Max Cost"
                        type="number"
                        value={maxCost}
                        onChange={(e) => setMaxCost(e.target.value ? parseFloat(e.target.value) : '')}
                        disabled={loading}
                        sx={{ minWidth: '150px' }}
                        inputProps={{ step: '0.01' }}
                    />
                    <Button
                        variant="outlined"
                        onClick={handleFilter}
                        disabled={loading}
                        sx={{ textTransform: 'none' }}
                    >
                        Apply Filter
                    </Button>
                    {filterMode !== 'none' && (
                        <Button
                            variant="text"
                            onClick={handleClearFilters}
                            disabled={loading}
                            sx={{ textTransform: 'none' }}
                        >
                            Clear Filters
                        </Button>
                    )}
                </Box>
            </Box>

            {/* Loading Indicator */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
                    <CircularProgress />
                </Box>
            )}

            {/* Table */}
            <TableContainer component={Paper} sx={{ borderRadius: 2, width: '100%', overflowX: 'auto' }}>
                <Table sx={{ minWidth: '1200px' }}>
                    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 150 }}>
                                Product Name
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 120 }}>
                                Product ID
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 140 }}>
                                Supplier Name
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 110 }}>
                                Supplier ID
                            </TableCell>
                            <TableCell
                                align="right"
                                sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 130 }}
                            >
                                Per Product Cost
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 100 }}>
                                Currency
                            </TableCell>
                            <TableCell
                                align="right"
                                sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 80 }}
                            >
                                MOQ
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 100 }}>
                                Website
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 130 }}>
                                Account Manager
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 140 }}>
                                Contact Info
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 140 }}>
                                Address
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{ fontWeight: 600, fontSize: { xs: '0.9rem', sm: '1rem' }, minWidth: 140 }}
                            >
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {suppliers.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={12} align="center" sx={{ py: 3 }}>
                                    <Typography color="textSecondary">
                                        {loading ? 'Loading...' : 'No suppliers found'}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            suppliers.map(supplier => (
                                <TableRow
                                    key={supplier.id}
                                    sx={{
                                        '&:hover': {
                                            backgroundColor: '#f9f9f9',
                                        },
                                    }}
                                >
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 150 }}>
                                        {supplier.productName}
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            fontSize: { xs: '0.85rem', sm: '0.95rem' },
                                            fontFamily: 'monospace',
                                            minWidth: 120,
                                        }}
                                    >
                                        {supplier.productId}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 140 }}>
                                        {supplier.supplierName}
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            fontSize: { xs: '0.85rem', sm: '0.95rem' },
                                            fontFamily: 'monospace',
                                            minWidth: 110,
                                        }}
                                    >
                                        {supplier.supplierId}
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{
                                            fontSize: { xs: '0.85rem', sm: '0.95rem' },
                                            fontWeight: 500,
                                            minWidth: 130,
                                        }}
                                    >
                                        ${Number(supplier.perProductCost).toFixed(2)}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 100 }}>
                                        {supplier.costCurrency}
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 80 }}
                                    >
                                        {supplier.moq}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 100, maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {supplier.websiteLink ? (
                                            <a href={supplier.websiteLink} target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2', textDecoration: 'none' }}>
                                                Link
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 130, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {supplier.accountManager}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 140, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {supplier.contactInfo}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' }, minWidth: 140, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {supplier.physicalAddress}
                                    </TableCell>
                                    <TableCell align="center" sx={{ minWidth: 140 }}>
                                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                                            <Button
                                                size="small"
                                                startIcon={<Edit />}
                                                // onClick={() => handleEditClick(supplier)}
                                                disabled={loading}
                                                sx={{ textTransform: 'none', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                size="small"
                                                startIcon={<Delete />}
                                                color="error"
                                                // onClick={() => handleDeleteClick(supplier.id)}
                                                disabled={loading}
                                                sx={{ textTransform: 'none', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                                            >
                                                Delete
                                            </Button>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Add/Edit Dialog */}
            <Dialog open={openDialog}
                onClose={handleCloseDialog}
                maxWidth="sm" fullWidth>
                <DialogTitle sx={{ fontWeight: 600, color: '#1976d2' }}>
                    {editingId ? 'Edit Product' : 'Add New Product'}
                </DialogTitle>
                <DialogContent sx={{ pt: 2 }}>
                    <TextField
                        fullWidth
                        label="Product Name"
                        name="productName"
                        value={formData.productName}
                        onChange={handleInputChange}
                        margin="normal"
                        required
                    />
                    <TextField
                        fullWidth
                        label="Product ID"
                        name="productId"
                        value={formData.productId}
                        onChange={handleInputChange}
                        margin="normal"
                        required
                    />
                    <TextField
                        fullWidth
                        label="Supplier Name"
                        name="supplierName"
                        value={formData.supplierName}
                        onChange={handleInputChange}
                        margin="normal"
                        required
                    />
                    <TextField
                        fullWidth
                        label="Supplier ID"
                        name="supplierId"
                        value={formData.supplierId}
                        onChange={handleInputChange}
                        margin="normal"
                        required
                    />
                    <TextField
                        fullWidth
                        label="Per Product Cost"
                        name="perProductCost"
                        type="number"
                        value={formData.perProductCost}
                        onChange={handleInputChange}
                        margin="normal"
                        inputProps={{ step: '0.01' }}
                        required
                    />
                    <TextField
                        fullWidth
                        label="Cost Currency"
                        name="costCurrency"
                        value={formData.costCurrency}
                        onChange={handleInputChange}
                        margin="normal"
                        placeholder="e.g., USD, EUR, GBP"
                    />
                    <TextField
                        fullWidth
                        label="Minimum Order Quantity (MOQ)"
                        name="moq"
                        type="number"
                        value={formData.moq}
                        onChange={handleInputChange}
                        margin="normal"
                        inputProps={{ step: '1' }}
                    />
                    <TextField
                        fullWidth
                        label="Website Link"
                        name="websiteLink"
                        value={formData.websiteLink}
                        onChange={handleInputChange}
                        margin="normal"
                        placeholder="https://example.com"
                    />
                    <TextField
                        fullWidth
                        label="Account Manager"
                        name="accountManager"
                        value={formData.accountManager}
                        onChange={handleInputChange}
                        margin="normal"
                        placeholder="Name of account manager"
                    />
                    <TextField
                        fullWidth
                        label="Contact Info"
                        name="contactInfo"
                        value={formData.contactInfo}
                        onChange={handleInputChange}
                        margin="normal"
                        placeholder="Phone, email, or other contact details"
                        multiline
                        rows={2}
                    />
                    <TextField
                        fullWidth
                        label="Physical Address"
                        name="physicalAddress"
                        value={formData.physicalAddress}
                        onChange={handleInputChange}
                        margin="normal"
                        placeholder="Full physical address"
                        multiline
                        rows={2}
                    />
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button
                        onClick={handleCloseDialog}
                        sx={{ textTransform: 'none' }} disabled={loading}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        variant="contained"
                        sx={{ textTransform: 'none' }}
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : 'Save'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}
