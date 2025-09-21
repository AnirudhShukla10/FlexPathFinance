import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { FinancialChart3D } from "@/components/3d/FinancialChart3D";
import { toast } from "@/hooks/use-toast";
import { 
  Download, 
  Play, 
  Pause, 
  RotateCcw, 
  TrendingUp, 
  TrendingDown,
  Users,
  DollarSign,
  Target,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

interface SimulationParams {
  hiringCount: number;
  marketingSpend: number;
  productPricing: number;
  operationalEfficiency: number;
  revenueGrowth: number;
}

interface FinancialData {
  currentBalance: number;
  fixedCosts: number;
  variableCosts: number;
  oneTimeCosts: number;
  averageSalary: number;
}

export default function Simulation() {
  const [financialData, setFinancialData] = useState<FinancialData | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [simulationCount, setSimulationCount] = useState(0);
  
  const [params, setParams] = useState<SimulationParams>({
    hiringCount: 5,
    marketingSpend: 50000,
    productPricing: 100,
    operationalEfficiency: 75,
    revenueGrowth: 15,
  });

  useEffect(() => {
    // Load financial data from session storage
    const savedData = sessionStorage.getItem('financialData');
    if (savedData) {
      setFinancialData(JSON.parse(savedData));
    } else {
      toast({
        title: "No Financial Data Found",
        description: "Please complete the input form first.",
        variant: "destructive",
      });
    }

    // Load existing simulation count from session storage
    const savedUsage = sessionStorage.getItem('usageData');
    if (savedUsage) {
      const usageData = JSON.parse(savedUsage);
      setSimulationCount(usageData.simulations || 0);
    }
  }, []);

  // Calculated metrics based on params and financial data
  const calculateMetrics = () => {
    if (!financialData) return null;

    const monthlySalaryCosts = params.hiringCount * financialData.averageSalary;
    const totalMonthlyCosts = financialData.fixedCosts + financialData.variableCosts + monthlySalaryCosts + (params.marketingSpend / 12);
    const projectedRevenue = (params.productPricing * params.hiringCount * 10) * (1 + params.revenueGrowth / 100) * (params.operationalEfficiency / 100);
    const monthlyProfit = projectedRevenue - totalMonthlyCosts;
    const breakEvenMonths = financialData.currentBalance / Math.abs(monthlyProfit);
    const yearEndBalance = financialData.currentBalance + (monthlyProfit * 12) - financialData.oneTimeCosts;

    return {
      monthlySalaryCosts,
      totalMonthlyCosts,
      projectedRevenue,
      monthlyProfit,
      breakEvenMonths: monthlyProfit < 0 ? breakEvenMonths : 0,
      yearEndBalance,
      profitMargin: (monthlyProfit / projectedRevenue) * 100,
    };
  };

  const metrics = calculateMetrics();

  // Chart data for 3D visualizations
  const revenueChartData = [
    { label: "Revenue", value: metrics?.projectedRevenue || 0, color: "#FFD700" },
    { label: "Costs", value: metrics?.totalMonthlyCosts || 0, color: "#FF6B6B" },
    { label: "Profit", value: Math.max(0, metrics?.monthlyProfit || 0), color: "#4ECDC4" },
  ];

  const expenseBreakdown = [
    { label: "Fixed Costs", value: financialData?.fixedCosts || 0, color: "#FF9F43" },
    { label: "Variable Costs", value: financialData?.variableCosts || 0, color: "#5A67D8" },
    { label: "Salaries", value: metrics?.monthlySalaryCosts || 0, color: "#48BB78" },
    { label: "Marketing", value: params.marketingSpend / 12, color: "#ED64A6" },
  ];

  const updateUsageData = (newSimulationCount: number, reportGenerated: boolean = false) => {
    const savedUsage = sessionStorage.getItem('usageData');
    const currentUsage = savedUsage ? JSON.parse(savedUsage) : { simulations: 0, reports: 0, totalCost: 0 };
    
    const simulationCost = 50; // ₹50 per simulation
    const reportCost = 100;    // ₹100 per report
    
    const updatedUsage = {
      simulations: newSimulationCount,
      reports: reportGenerated ? currentUsage.reports + 1 : currentUsage.reports,
      totalCost: (newSimulationCount * simulationCost) + (currentUsage.reports * reportCost) + (reportGenerated ? reportCost : 0)
    };
    
    sessionStorage.setItem('usageData', JSON.stringify(updatedUsage));
    return updatedUsage;
  };

  const handleParamChange = (param: keyof SimulationParams, value: number[]) => {
    setParams(prev => ({ ...prev, [param]: value[0] }));
    setSimulationCount(prev => {
      const newCount = prev + 1;
      updateUsageData(newCount);
      return newCount;
    });
  };

  const runSimulation = () => {
    if (!isPlaying) {
      setSimulationCount(prev => {
        const newCount = prev + 1;
        updateUsageData(newCount);
        return newCount;
      });
    }
    setIsPlaying(!isPlaying);
    
    toast({
      title: isPlaying ? "Simulation Paused" : "Simulation Running", 
      description: `Simulation #${simulationCount + (isPlaying ? 0 : 1)} ${isPlaying ? 'paused' : 'started'}`,
    });
  };

  const resetSimulation = () => {
    setParams({
      hiringCount: 5,
      marketingSpend: 50000,
      productPricing: 100,
      operationalEfficiency: 75,
      revenueGrowth: 15,
    });
    setIsPlaying(false);
    setSimulationCount(0);
    updateUsageData(0);
    
    toast({
      title: "Simulation Reset",
      description: "All parameters have been reset to default values. Usage counter reset.",
    });
  };

  const generateReport = () => {
    toast({
      title: "Generating PDF Report",
      description: "Your comprehensive financial report is being prepared...",
    });
    
    // Update usage data to include report generation
    updateUsageData(simulationCount, true);
    
    // In a real implementation, this would trigger PDF generation
    setTimeout(() => {
      toast({
        title: "Report Generated!",
        description: "Your financial analysis report is ready for download. Usage updated!",
      });
    }, 2000);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (!financialData) {
    return (
      <div className="min-h-screen bg-gradient-hero">
        <Navigation />
        <div className="flex items-center justify-center h-screen">
          <Card className="financial-card">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">No Financial Data Found</h2>
              <p className="text-muted-foreground mb-6">Please complete the input form first to run simulations.</p>
              <Button asChild>
                <a href="/input">Go to Input Form</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Financial Simulation Dashboard
          </h1>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Simulations: {simulationCount}
            </Badge>
            <Badge variant={isPlaying ? "default" : "secondary"} className="text-lg px-4 py-2">
              {isPlaying ? "Running" : "Paused"}
            </Badge>
          </div>
        </motion.div>

        {/* Control Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <Card className="financial-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>Simulation Controls</span>
                </span>
                <div className="flex space-x-2">
                  <Button onClick={runSimulation} variant="financial" size="sm">
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isPlaying ? "Pause" : "Run"}
                  </Button>
                  <Button onClick={resetSimulation} variant="outline" size="sm">
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button onClick={generateReport} variant="glow" size="sm">
                    <Download className="h-4 w-4" />
                    Generate Report
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Hiring Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-medium flex items-center space-x-2">
                      <Users className="h-4 w-4 text-chart-1" />
                      <span>Hiring Count</span>
                    </label>
                    <span className="text-sm font-bold text-chart-1">{params.hiringCount}</span>
                  </div>
                  <Slider
                    value={[params.hiringCount]}
                    onValueChange={(value) => handleParamChange('hiringCount', value)}
                    max={50}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Marketing Spend Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-medium flex items-center space-x-2">
                      <Target className="h-4 w-4 text-chart-2" />
                      <span>Marketing (Annual)</span>
                    </label>
                    <span className="text-sm font-bold text-chart-2">{formatCurrency(params.marketingSpend)}</span>
                  </div>
                  <Slider
                    value={[params.marketingSpend]}
                    onValueChange={(value) => handleParamChange('marketingSpend', value)}
                    max={500000}
                    min={10000}
                    step={5000}
                    className="w-full"
                  />
                </div>

                {/* Product Pricing Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-medium flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-chart-3" />
                      <span>Product Price</span>
                    </label>
                    <span className="text-sm font-bold text-chart-3">{formatCurrency(params.productPricing)}</span>
                  </div>
                  <Slider
                    value={[params.productPricing]}
                    onValueChange={(value) => handleParamChange('productPricing', value)}
                    max={1000}
                    min={10}
                    step={10}
                    className="w-full"
                  />
                </div>

                {/* Operational Efficiency Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-medium flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-chart-4" />
                      <span>Efficiency</span>
                    </label>
                    <span className="text-sm font-bold text-chart-4">{params.operationalEfficiency}%</span>
                  </div>
                  <Slider
                    value={[params.operationalEfficiency]}
                    onValueChange={(value) => handleParamChange('operationalEfficiency', value)}
                    max={100}
                    min={10}
                    step={5}
                    className="w-full"
                  />
                </div>

                {/* Revenue Growth Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-medium flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-chart-5" />
                      <span>Revenue Growth</span>
                    </label>
                    <span className="text-sm font-bold text-chart-5">{params.revenueGrowth}%</span>
                  </div>
                  <Slider
                    value={[params.revenueGrowth]}
                    onValueChange={(value) => handleParamChange('revenueGrowth', value)}
                    max={50}
                    min={-20}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Financial Metrics */}
        {metrics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <Card className="financial-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                    <p className="text-2xl font-bold text-success">{formatCurrency(metrics.projectedRevenue)}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>

            <Card className="financial-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Costs</p>
                    <p className="text-2xl font-bold text-destructive">{formatCurrency(metrics.totalMonthlyCosts)}</p>
                  </div>
                  <TrendingDown className="h-8 w-8 text-destructive" />
                </div>
              </CardContent>
            </Card>

            <Card className="financial-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Profit</p>
                    <p className={`text-2xl font-bold ${metrics.monthlyProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {formatCurrency(metrics.monthlyProfit)}
                    </p>
                  </div>
                  <DollarSign className={`h-8 w-8 ${metrics.monthlyProfit >= 0 ? 'text-success' : 'text-destructive'}`} />
                </div>
              </CardContent>
            </Card>

            <Card className="financial-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Year-End Balance</p>
                    <p className={`text-2xl font-bold ${metrics.yearEndBalance >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {formatCurrency(metrics.yearEndBalance)}
                    </p>
                  </div>
                  <Target className={`h-8 w-8 ${metrics.yearEndBalance >= 0 ? 'text-success' : 'text-destructive'}`} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 3D Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
        >
          <Card className="financial-card">
            <CardContent className="p-6">
              <FinancialChart3D
                data={revenueChartData}
                type="bar"
                title="Revenue vs Costs vs Profit"
              />
            </CardContent>
          </Card>

          <Card className="financial-card">
            <CardContent className="p-6">
              <FinancialChart3D
                data={expenseBreakdown}
                type="pie"
                title="Monthly Expense Breakdown"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Additional Insights */}
        {metrics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="financial-card">
              <CardHeader>
                <CardTitle>Financial Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {metrics.profitMargin.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Profit Margin</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">
                      {metrics.breakEvenMonths > 0 ? Math.ceil(metrics.breakEvenMonths) : '∞'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {metrics.breakEvenMonths > 0 ? 'Months to Break Even' : 'Profitable'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-chart-1 mb-2">
                      {formatCurrency(metrics.monthlySalaryCosts)}
                    </div>
                    <div className="text-sm text-muted-foreground">Monthly Salary Costs</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}