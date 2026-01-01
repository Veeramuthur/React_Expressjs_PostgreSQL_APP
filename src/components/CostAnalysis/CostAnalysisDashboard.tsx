/**
 * Cost Analysis Dashboard Component
 * Displays key metrics and overview cards
 */

import React from 'react'
import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    Paper,
    LinearProgress,
} from '@mui/material'
import {
    TrendingUp as TrendingUpIcon,
    LocalShipping as LocalShippingIcon,
    Assessment as AssessmentIcon,
    AccountBalance as AccountBalanceIcon,
} from '@mui/icons-material'
import type { ProductCostAnalysis } from '../../types/cost-analysis'
import { calculateMetrics, formatCurrency, formatPercent } from './utils'

interface CostAnalysisDashboardProps {
    costs: ProductCostAnalysis[]
}

const MetricCard: React.FC<{
    title: string
    value: string | number
    icon: React.ReactNode
    bgColor: string
    textColor?: string
    subtitle?: string
}> = ({ title, value, icon, bgColor, textColor = '#fff', subtitle }) => (
    <Card
        sx={{
            background: bgColor,
            color: textColor,
            height: '100%',
            borderRadius: 2,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
                content: '""',
                position: 'absolute',
                top: -50,
                right: -50,
                width: 150,
                height: 150,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
            },
        }}
    >
        <CardContent sx={{ position: 'relative', zIndex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                    sx={{
                        fontSize: 40,
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {icon}
                </Box>
                <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
                    {title}
                </Typography>
            </Box>
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 'bold',
                    mb: subtitle ? 1 : 0,
                }}
            >
                {value}
            </Typography>
            {subtitle && (
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    {subtitle}
                </Typography>
            )}
        </CardContent>
    </Card>
)

export const CostAnalysisDashboard: React.FC<CostAnalysisDashboardProps> = ({
    costs,
}) => {
    const metrics = calculateMetrics(costs)

    return (
        <Box
            sx={{
                p: { xs: 1.5, sm: 2, md: 3 },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, sm: 3 },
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
                    Cost Analysis Overview
                </Typography>
                <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                >
                    India vs International sourcing comparison dashboard
                </Typography>
            </Box>

            <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }} sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
                <Grid item xs={12} sm={6} md={3}>
                    <MetricCard
                        title="Average India Cost"
                        value={formatCurrency(metrics.avgINCost)}
                        icon={<LocalShippingIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
                        bgColor="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        subtitle="Per unit total cost"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <MetricCard
                        title="Average Intl. Cost"
                        value={formatCurrency(metrics.avgCOMCost)}
                        icon={<AccountBalanceIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
                        bgColor="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                        subtitle="Per unit total cost"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <MetricCard
                        title="Average Savings"
                        value={formatPercent(Math.abs(metrics.avgSavingsPercent))}
                        icon={<TrendingUpIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
                        bgColor="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
                        subtitle={formatCurrency(Math.abs(metrics.avgSavings))}
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <MetricCard
                        title="Monthly Potential"
                        value={formatCurrency(metrics.totalMonthlyPotentialSavings)}
                        icon={<AssessmentIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
                        bgColor="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
                        subtitle={`${metrics.totalProducts} products`}
                    />
                </Grid>
            </Grid>

            {/* Sourcing Distribution */}
            <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: 2 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                mb: 2,
                                fontWeight: 'bold',
                                fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
                            }}
                        >
                            Sourcing Distribution
                        </Typography>
                        <Box sx={{ mb: 3 }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    mb: 1,
                                }}
                            >
                                <Typography variant="body2">India (IN)</Typography>
                                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                    {metrics.productsSourcedIN} products
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={
                                    metrics.totalProducts > 0
                                        ? (metrics.productsSourcedIN / metrics.totalProducts) * 100
                                        : 0
                                }
                                sx={{
                                    height: 8,
                                    borderRadius: 4,
                                    backgroundColor: '#e0e0e0',
                                    '& .MuiLinearProgress-bar': {
                                        backgroundColor: '#667eea',
                                    },
                                }}
                            />
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    mb: 1,
                                }}
                            >
                                <Typography variant="body2">
                                    International (COM)
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                    {metrics.productsSourcedCOM} products
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={
                                    metrics.totalProducts > 0
                                        ? (metrics.productsSourcedCOM / metrics.totalProducts) * 100
                                        : 0
                                }
                                sx={{
                                    height: 8,
                                    borderRadius: 4,
                                    backgroundColor: '#e0e0e0',
                                    '& .MuiLinearProgress-bar': {
                                        backgroundColor: '#f5576c',
                                    },
                                }}
                            />
                        </Box>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: 2 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                mb: 2,
                                fontWeight: 'bold',
                                fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
                            }}
                        >
                            Key Insights
                        </Typography>
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: { xs: 1.5, sm: 2 },
                            }}
                        >
                            <Paper
                                sx={{
                                    p: { xs: 1.5, sm: 2 },
                                    backgroundColor: '#f5f5f5',
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    color="textSecondary"
                                    sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                                >
                                    Total Products Analyzed
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 'bold',
                                        fontSize: { xs: '1rem', sm: '1.1rem' },
                                    }}
                                >
                                    {metrics.totalProducts}
                                </Typography>
                            </Paper>

                            <Paper
                                sx={{
                                    p: { xs: 1.5, sm: 2 },
                                    backgroundColor: '#f5f5f5',
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    color="textSecondary"
                                    sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                                >
                                    Monthly Savings Potential
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 'bold',
                                        color: '#43e97b',
                                        fontSize: { xs: '1rem', sm: '1.1rem' },
                                    }}
                                >
                                    {formatCurrency(metrics.totalMonthlyPotentialSavings)}
                                </Typography>
                            </Paper>

                            <Paper
                                sx={{
                                    p: { xs: 1.5, sm: 2 },
                                    backgroundColor: '#f5f5f5',
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    color="textSecondary"
                                    sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                                >
                                    Best Value Source
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 'bold',
                                        color: '#667eea',
                                        fontSize: { xs: '1rem', sm: '1.1rem' },
                                    }}
                                >
                                    {metrics.avgSavingsPercent < 0
                                        ? 'International (COM)'
                                        : 'India (IN)'}
                                </Typography>
                            </Paper>
                        </Box>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    )
}
