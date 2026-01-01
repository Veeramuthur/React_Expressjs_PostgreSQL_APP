import { Box, Button, Card, CardContent, Grid, Paper, Typography } from '@mui/material'
import {
    Dashboard,
    Warehouse,
    ShoppingCart,
    TrendingUp,
} from '@mui/icons-material'
import type { SupplierProduct } from './SupplierManagement'

interface DashboardProps {
    suppliers: SupplierProduct[]
    onNavigate: (menu: string) => void
}

export const DashboardHome = ({ suppliers, onNavigate }: DashboardProps) => {
    const totalProducts = suppliers.length
    const totalSuppliers = new Set(suppliers.map(s => s.supplierId)).size
    const averageCost =
        totalProducts > 0
            ? suppliers.reduce((sum, s) => sum + s.perProductCost, 0) / totalProducts
            : 0
    const totalInvestment = suppliers.reduce((sum, s) => sum + s.perProductCost, 0)

    return (
        <Box>
            <Typography
                variant="h4"
                sx={{ mb: 3, fontWeight: 600, color: '#1976d2' }}
            >
                FBA Management Dashboard
            </Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        sx={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                        }}
                    >
                        <CardContent>
                            <Typography color="inherit" variant="body2" sx={{ mb: 1 }}>
                                Total Products
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600 }}>
                                {totalProducts}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        sx={{
                            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                            color: 'white',
                        }}
                    >
                        <CardContent>
                            <Typography color="inherit" variant="body2" sx={{ mb: 1 }}>
                                Total Suppliers
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600 }}>
                                {totalSuppliers}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        sx={{
                            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                            color: 'white',
                        }}
                    >
                        <CardContent>
                            <Typography color="inherit" variant="body2" sx={{ mb: 1 }}>
                                Avg Product Cost
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600 }}>
                                ${averageCost.toFixed(2)}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        sx={{
                            background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                            color: 'white',
                        }}
                    >
                        <CardContent>
                            <Typography color="inherit" variant="body2" sx={{ mb: 1 }}>
                                Total Investment
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600 }}>
                                ${totalInvestment.toFixed(2)}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#333' }}>
                    Quick Actions
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                        variant="contained"
                        startIcon={<Warehouse />}
                        onClick={() => onNavigate('supplier')}
                        sx={{ textTransform: 'none', fontSize: '1rem' }}
                    >
                        Manage Suppliers
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<ShoppingCart />}
                        sx={{ textTransform: 'none', fontSize: '1rem' }}
                    >
                        View Inventory
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<TrendingUp />}
                        sx={{ textTransform: 'none', fontSize: '1rem' }}
                    >
                        View Analytics
                    </Button>
                </Box>
            </Paper>
        </Box>
    )
}
