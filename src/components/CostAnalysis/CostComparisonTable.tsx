/**
 * Cost Comparison Table Component
 * Displays IN vs COM cost comparison in a detailed table
 */

import React, { useState } from 'react'
import {
    Box,
    Card,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Grid,
    Paper,
    Tooltip,
} from '@mui/material'
import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    ExpandMore as ExpandMoreIcon,
    ExpandLess as ExpandLessIcon,
    Info as InfoIcon,
} from '@mui/icons-material'
import type { ProductCostAnalysis } from '../../types/cost-analysis'
import { formatCurrency, formatPercent, getSavingsColor } from './utils'

interface CostComparisonTableProps {
    costs: ProductCostAnalysis[]
    onEdit?: (cost: ProductCostAnalysis) => void
    onDelete?: (id: string) => void
}

const DetailRow: React.FC<{ cost: ProductCostAnalysis }> = ({ cost }) => (
    <TableRow
        sx={{
            backgroundColor: '#fafafa',
            '& td': {
                paddingTop: 1,
                paddingBottom: 1,
                borderBottom: 'none',
                fontSize: '0.85rem',
            },
        }}
    >
        <TableCell colSpan={9}>
            <Box sx={{ py: 2 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <Paper sx={{ p: 2, backgroundColor: '#f0f4ff' }}>
                            <Typography variant="caption" color="textSecondary">
                                India (IN) Details
                            </Typography>
                            <Box sx={{ mt: 1, fontSize: '0.9rem' }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Cost (INR):</span>
                                    <strong>₹{cost.inCostINR}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Exchange Rate:</span>
                                    <strong>{cost.exchangeRate}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Supplier:</span>
                                    <strong>{cost.supplierIN}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Min Order:</span>
                                    <strong>{cost.minOrderQtyIN} units</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Lead Time:</span>
                                    <strong>{cost.leadTimeIN} days</strong>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <Paper sx={{ p: 2, backgroundColor: '#fff0f5' }}>
                            <Typography variant="caption" color="textSecondary">
                                International (COM) Details
                            </Typography>
                            <Box sx={{ mt: 1, fontSize: '0.9rem' }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Cost (USD):</span>
                                    <strong>{formatCurrency(cost.comCostUSD)}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Supplier:</span>
                                    <strong>{cost.supplierCOM}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Min Order:</span>
                                    <strong>{cost.minOrderQtyComm} units</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Lead Time:</span>
                                    <strong>{cost.leadTimeComm} days</strong>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>

                    <Grid item xs={12}>
                        <Paper sx={{ p: 2, backgroundColor: '#f0fff4' }}>
                            <Typography variant="caption" color="textSecondary">
                                Analysis
                            </Typography>
                            <Box sx={{ mt: 1, fontSize: '0.9rem' }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Selling Price:</span>
                                    <strong>{formatCurrency(cost.sellingPrice)}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Margin (IN):</span>
                                    <strong>{formatCurrency(cost.marginIN)}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>Margin (COM):</span>
                                    <strong>{formatCurrency(cost.marginCOM)}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <span>ROI:</span>
                                    <strong>{formatPercent(cost.roi)}</strong>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Strategy:</span>
                                    <strong>{cost.sourcingStrategy}</strong>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </TableCell>
    </TableRow>
)

export const CostComparisonTable: React.FC<CostComparisonTableProps> = ({
    costs,
    onEdit,
    onDelete,
}) => {
    const [expandedId, setExpandedId] = useState<string | null>(null)
    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

    const handleExpandClick = (id: string) => {
        setExpandedId(expandedId === id ? null : id)
    }

    const handleDeleteConfirm = (id: string) => {
        if (onDelete) {
            onDelete(id)
            setDeleteConfirmId(null)
        }
    }

    return (
        <Box
            sx={{
                p: { xs: 1.5, sm: 2, md: 3 },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, sm: 3 },
                overflowX: 'auto',
                '-webkit-overflow-scrolling': 'touch',
            }}
        >
            <Box sx={{ mb: { xs: 1, sm: 2, md: 3 } }}>
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 'bold',
                        mb: 1,
                        fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' },
                    }}
                >
                    Cost Comparison Table
                </Typography>
                <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                >
                    Detailed India vs International sourcing cost comparison
                </Typography>
            </Box>

            <TableContainer
                component={Card}
                sx={{
                    borderRadius: 2,
                    overflowX: 'auto',
                    '-webkit-overflow-scrolling': 'touch',
                    '& table': {
                        borderCollapse: 'collapse',
                        minWidth: { xs: 800, sm: '100%' },
                    },
                }}
            >
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    width: '5%',
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="center"
                            >
                                <Tooltip title="Expand for details">
                                    <InfoIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
                                </Tooltip>
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 120, sm: 150 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                            >
                                Product Name
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 80, sm: 100 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                            >
                                Category
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 90, sm: 100 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="right"
                            >
                                India Total
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 90, sm: 100 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="right"
                            >
                                Intl. Total
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 90, sm: 100 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="right"
                            >
                                Difference
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 80, sm: 120 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="center"
                            >
                                Savings %
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 80, sm: 100 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="center"
                            >
                                Recommended
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    minWidth: { xs: 70, sm: 80 },
                                    fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                    padding: { xs: '8px 4px', sm: '12px' },
                                }}
                                align="center"
                            >
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {costs.map((cost) => (
                            <React.Fragment key={cost.id}>
                                <TableRow
                                    sx={{
                                        '&:hover': { backgroundColor: '#fafafa' },
                                        borderBottom: expandedId === cost.id ? 'none' : '1px solid #ddd',
                                        fontSize: { xs: '0.7rem', sm: '0.875rem' },
                                    }}
                                >
                                    <TableCell
                                        align="center"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        <IconButton
                                            size="small"
                                            onClick={() => handleExpandClick(cost.id)}
                                            sx={{ padding: { xs: '4px', sm: '8px' } }}
                                        >
                                            {expandedId === cost.id ? (
                                                <ExpandLessIcon fontSize="small" />
                                            ) : (
                                                <ExpandMoreIcon fontSize="small" />
                                            )}
                                        </IconButton>
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            fontWeight: 500,
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                            wordBreak: 'break-word',
                                        }}
                                    >
                                        {cost.productName}
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        <Chip
                                            label={cost.category}
                                            size="small"
                                            variant="outlined"
                                            sx={{
                                                fontSize: { xs: '0.6rem', sm: '0.75rem' },
                                                height: { xs: '20px', sm: '24px' },
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        {formatCurrency(cost.inTotalCost)}
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        {formatCurrency(cost.comTotalCost)}
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                color:
                                                    cost.costDifference < 0 ? '#4caf50' : '#f44336',
                                                fontWeight: 'bold',
                                                fontSize: 'inherit',
                                            }}
                                        >
                                            {cost.costDifference < 0 ? '+' : ''}
                                            {formatCurrency(Math.abs(cost.costDifference))}
                                        </Box>
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        <Chip
                                            label={`${cost.differencePercentage.toFixed(1)}%`}
                                            size="small"
                                            sx={{
                                                backgroundColor: getSavingsColor(
                                                    cost.differencePercentage,
                                                ),
                                                color: 'white',
                                                fontWeight: 'bold',
                                                fontSize: { xs: '0.6rem', sm: '0.75rem' },
                                                height: { xs: '20px', sm: '24px' },
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        <Chip
                                            label={cost.recommendedSource}
                                            size="small"
                                            sx={{
                                                backgroundColor:
                                                    cost.recommendedSource === 'IN'
                                                        ? '#667eea'
                                                        : cost.recommendedSource === 'COM'
                                                            ? '#f5576c'
                                                            : '#ff9800',
                                                color: 'white',
                                                fontWeight: 'bold',
                                                fontSize: { xs: '0.6rem', sm: '0.75rem' },
                                                height: { xs: '20px', sm: '24px' },
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            padding: { xs: '8px 4px', sm: '12px' },
                                            fontSize: { xs: '0.7rem', sm: '0.875rem', md: '1rem' },
                                        }}
                                    >
                                        <Tooltip title="Edit">
                                            <IconButton
                                                size="small"
                                                onClick={() => onEdit && onEdit(cost)}
                                                sx={{ padding: { xs: '4px', sm: '8px' } }}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Delete">
                                            <IconButton
                                                size="small"
                                                onClick={() => setDeleteConfirmId(cost.id)}
                                                color="error"
                                                sx={{ padding: { xs: '4px', sm: '8px' } }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                                {expandedId === cost.id && <DetailRow cost={cost} />}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {costs.length === 0 && (
                <Box
                    sx={{
                        textAlign: 'center',
                        py: { xs: 3, sm: 5 },
                        px: { xs: 2, sm: 4 },
                        backgroundColor: '#f5f5f5',
                        borderRadius: 2,
                        mt: 2,
                    }}
                >
                    <Typography
                        color="textSecondary"
                        sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                    >
                        No cost data available. Add products to compare costs.
                    </Typography>
                </Box>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={Boolean(deleteConfirmId)}
                onClose={() => setDeleteConfirmId(null)}
            >
                <DialogTitle>Confirm Deletion</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this product cost analysis?
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteConfirmId(null)}>Cancel</Button>
                    <Button
                        onClick={() => handleDeleteConfirm(deleteConfirmId || '')}
                        color="error"
                        variant="contained"
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}
