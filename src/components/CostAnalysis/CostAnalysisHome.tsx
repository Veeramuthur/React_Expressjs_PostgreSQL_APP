/**
 * Cost Analysis Home Component
 * Main container for the Cost Analysis feature
 */

import React, { useState } from 'react'
import { Box, Tab, Tabs, Button, Dialog } from '@mui/material'
import { Add as AddIcon } from '@mui/icons-material'
import type { ProductCostAnalysis } from '../../types/cost-analysis'
import { CostAnalysisDashboard } from './CostAnalysisDashboard'
import { CostComparisonTable } from './CostComparisonTable'
import { SAMPLE_COST_DATA } from './sampleData'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
    <div hidden={value !== index} style={{ width: '100%' }}>
        {value === index && children}
    </div>
)

export const CostAnalysisHome: React.FC = () => {
    const [activeTab, setActiveTab] = useState(0)
    const [costs, setCosts] = useState<ProductCostAnalysis[]>(SAMPLE_COST_DATA)
    const [editingCost, setEditingCost] = useState<ProductCostAnalysis | null>(null)

    const handleAddCost = (newCost: ProductCostAnalysis) => {
        setCosts([...costs, newCost])
    }

    const handleUpdateCost = (id: string, updatedCost: ProductCostAnalysis) => {
        setCosts(costs.map((c) => (c.id === id ? updatedCost : c)))
        setEditingCost(null)
    }

    const handleDeleteCost = (id: string) => {
        setCosts(costs.filter((c) => c.id !== id))
    }

    const handleEditClick = (cost: ProductCostAnalysis) => {
        setEditingCost(cost)
    }

    const handleCloseDialog = () => {
        setEditingCost(null)
    }

    return (
        <Box
            sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
            }}
        >
            {/* Tab Navigation */}
            <Box
                sx={{
                    borderBottom: 1,
                    borderColor: 'divider',
                    px: { xs: 2, sm: 3, md: 4 },
                    pt: { xs: 1, sm: 2 },
                    overflow: 'auto',
                    '-webkit-overflow-scrolling': 'touch',
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={(_, newValue) => setActiveTab(newValue)}
                    sx={{
                        '& .MuiTab-root': {
                            minWidth: { xs: 120, sm: 150 },
                            fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        },
                    }}
                >
                    <Tab label="Overview" />
                    <Tab label="Comparison Table" />
                </Tabs>
            </Box>

            {/* Tab Content */}
            <TabPanel value={activeTab} index={0}>
                <CostAnalysisDashboard costs={costs} />
            </TabPanel>

            <TabPanel value={activeTab} index={1}>
                <CostComparisonTable
                    costs={costs}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteCost}
                />
            </TabPanel>
        </Box>
    )
}
