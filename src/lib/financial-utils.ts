// Financial utility functions for calculations and formatting

export interface FinancialData {
  currentBalance: number;
  fixedCosts: number;
  variableCosts: number;
  oneTimeCosts: number;
  averageSalary: number;
}

export interface SimulationParams {
  hiringCount: number;
  marketingSpend: number;
  productPricing: number;
  operationalEfficiency: number;
  revenueGrowth: number;
}

export interface CalculatedMetrics {
  monthlySalaryCosts: number;
  totalMonthlyCosts: number;
  projectedRevenue: number;
  monthlyProfit: number;
  breakEvenMonths: number;
  yearEndBalance: number;
  profitMargin: number;
  cashRunway: number;
}

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatPercentage = (value: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format(value / 100);
};

export const calculateFinancialMetrics = (
  financialData: FinancialData,
  params: SimulationParams
): CalculatedMetrics => {
  const monthlySalaryCosts = params.hiringCount * financialData.averageSalary;
  const monthlyMarketingCosts = params.marketingSpend / 12;
  const totalMonthlyCosts = 
    financialData.fixedCosts + 
    financialData.variableCosts + 
    monthlySalaryCosts + 
    monthlyMarketingCosts;

  // Revenue calculation based on product pricing, team size, and efficiency
  const baseRevenue = params.productPricing * params.hiringCount * 10; // Assuming each person can handle 10 units
  const efficiencyMultiplier = params.operationalEfficiency / 100;
  const growthMultiplier = 1 + (params.revenueGrowth / 100);
  const projectedRevenue = baseRevenue * efficiencyMultiplier * growthMultiplier;

  const monthlyProfit = projectedRevenue - totalMonthlyCosts;
  const profitMargin = projectedRevenue > 0 ? (monthlyProfit / projectedRevenue) * 100 : 0;
  
  // Break-even calculation
  const breakEvenMonths = monthlyProfit < 0 ? 
    Math.abs(financialData.currentBalance / monthlyProfit) : 0;
  
  // Cash runway calculation
  const cashRunway = monthlyProfit < 0 ? 
    Math.abs(financialData.currentBalance / monthlyProfit) : 
    Infinity;

  const yearEndBalance = 
    financialData.currentBalance + 
    (monthlyProfit * 12) - 
    financialData.oneTimeCosts;

  return {
    monthlySalaryCosts,
    totalMonthlyCosts,
    projectedRevenue,
    monthlyProfit,
    breakEvenMonths,
    yearEndBalance,
    profitMargin,
    cashRunway,
  };
};

export const generateRecommendations = (metrics: CalculatedMetrics): string[] => {
  const recommendations: string[] = [];

  if (metrics.profitMargin < 10) {
    recommendations.push("Consider increasing product pricing or reducing operational costs to improve profit margins.");
  }

  if (metrics.cashRunway < 6) {
    recommendations.push("Low cash runway detected. Consider cost reduction or additional funding.");
  }

  if (metrics.monthlyProfit < 0) {
    recommendations.push("Operating at a loss. Focus on revenue growth or cost optimization.");
  }

  if (metrics.profitMargin > 30) {
    recommendations.push("Excellent profit margins! Consider reinvesting in growth opportunities.");
  }

  if (metrics.cashRunway > 24) {
    recommendations.push("Strong financial position. Good time for strategic investments.");
  }

  return recommendations;
};

export const getRiskLevel = (metrics: CalculatedMetrics): 'low' | 'medium' | 'high' => {
  if (metrics.cashRunway < 3 || metrics.profitMargin < -10) {
    return 'high';
  }
  
  if (metrics.cashRunway < 12 || metrics.profitMargin < 5) {
    return 'medium';
  }
  
  return 'low';
};

export const generateChartData = (financialData: FinancialData, params: SimulationParams) => {
  const metrics = calculateFinancialMetrics(financialData, params);

  const revenueData = [
    { label: "Revenue", value: metrics.projectedRevenue, color: "#10B981" },
    { label: "Costs", value: metrics.totalMonthlyCosts, color: "#EF4444" },
    { label: "Profit", value: Math.max(0, metrics.monthlyProfit), color: "#3B82F6" },
  ];

  const expenseBreakdown = [
    { label: "Fixed Costs", value: financialData.fixedCosts, color: "#8B5CF6" },
    { label: "Variable Costs", value: financialData.variableCosts, color: "#06B6D4" },
    { label: "Salaries", value: metrics.monthlySalaryCosts, color: "#84CC16" },
    { label: "Marketing", value: params.marketingSpend / 12, color: "#F59E0B" },
  ];

  return { revenueData, expenseBreakdown, metrics };
};