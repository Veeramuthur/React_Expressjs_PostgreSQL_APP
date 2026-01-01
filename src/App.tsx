import { useState } from 'react'
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Container,
} from '@mui/material'
import {
  Dashboard,
  Warehouse,
  ShoppingCart,
  TrendingUp,
  Settings,
  CompareArrows,
} from '@mui/icons-material'
import './App.css'
import { SupplierManagement, type SupplierProduct } from './components/SupplierManagement'
import { DashboardHome } from './components/DashboardHome'
import { CostAnalysisHome } from './components/CostAnalysis'

const DRAWER_WIDTH = 280

function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard')
  const [suppliers, setSuppliers] = useState<SupplierProduct[]>([
    {
      id: '1',
      productName: 'Wireless Headphones',
      productId: 'PROD001',
      supplierName: 'Tech Suppliers Inc',
      supplierId: 'SUP001',
      perProductCost: 25.5,
    },
    {
      id: '2',
      productName: 'USB-C Cable',
      productId: 'PROD002',
      supplierName: 'Cable World Ltd',
      supplierId: 'SUP002',
      perProductCost: 2.3,
    },
  ])

  const handleAddSupplier = (supplier: SupplierProduct) => {
    setSuppliers([...suppliers, supplier])
  }

  const handleUpdateSupplier = (id: string, updatedSupplier: SupplierProduct) => {
    setSuppliers(suppliers.map(s => (s.id === id ? updatedSupplier : s)))
  }

  const handleDeleteSupplier = (id: string) => {
    setSuppliers(suppliers.filter(s => s.id !== id))
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Dashboard },
    { id: 'supplier', label: 'Supplier Management', icon: Warehouse },
    { id: 'cost-analysis', label: 'Cost Analysis', icon: CompareArrows },
    { id: 'inventory', label: 'Inventory', icon: ShoppingCart },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <Box sx={{ display: 'flex', backgroundColor: '#ffffff', minHeight: '100vh' }}>
      <CssBaseline />

      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme => theme.zIndex.drawer + 1,
          backgroundColor: '#1976d2',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Toolbar>
          <Dashboard sx={{ mr: 2, fontSize: '2rem' }} />
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: 600,
              letterSpacing: '0.5px',
            }}
          >
            Amazon FBA Lifecycle Manager
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: '#f8f9fa',
            borderRight: '1px solid #e0e0e0',
            mt: 8,
          },
        }}
      >
        <List>
          {menuItems.map(item => {
            const Icon = item.icon
            return (
              <ListItem
                button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                selected={activeMenu === item.id}
                sx={{
                  backgroundColor: activeMenu === item.id ? '#e3f2fd' : 'transparent',
                  borderRight: activeMenu === item.id ? '4px solid #1976d2' : 'none',
                  '&:hover': {
                    backgroundColor: activeMenu === item.id ? '#e3f2fd' : '#f0f0f0',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: activeMenu === item.id ? '#1976d2' : '#666',
                    minWidth: 40,
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{
                    '& .MuiTypography-root': {
                      fontWeight: activeMenu === item.id ? 600 : 500,
                      color: activeMenu === item.id ? '#1976d2' : '#333',
                    },
                  }}
                />
              </ListItem>
            )
          })}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: '#ffffff',
          mt: 8,
        }}
      >
        <Container maxWidth="lg">
          {activeMenu === 'dashboard' && (
            <DashboardHome suppliers={suppliers} onNavigate={setActiveMenu} />
          )}
          {activeMenu === 'supplier' && (
            <SupplierManagement
              suppliers={suppliers}
              onAddSupplier={handleAddSupplier}
              onUpdateSupplier={handleUpdateSupplier}
              onDeleteSupplier={handleDeleteSupplier}
            />
          )}
          {activeMenu === 'cost-analysis' && (
            <CostAnalysisHome />
          )}
          {activeMenu === 'inventory' && (
            <Typography variant="h5">Inventory management coming soon...</Typography>
          )}
          {activeMenu === 'analytics' && (
            <Typography variant="h5">Analytics coming soon...</Typography>
          )}
          {activeMenu === 'settings' && (
            <Typography variant="h5">Settings coming soon...</Typography>
          )}
        </Container>
      </Box>
    </Box>
  )
}

export default App
