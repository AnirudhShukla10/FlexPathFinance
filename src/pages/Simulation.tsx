import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { FinancialCharts } from "@/components/ui/financial-charts";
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

interface Metrics {
  monthlyProfit: number;
  projectedRevenue: number;
  totalMonthlyCosts: number;
  yearEndBalance: number;
  profitMargin: number;
  monthlySalaryCosts: number;
  breakEvenMonths: number;
}

// Professional Executive PDF Generator Class
class ProfessionalPDFGenerator {
  private showLoadingIndicator(): void {
    const indicator = document.createElement('div');
    indicator.id = 'pdf-loading-indicator';
    indicator.innerHTML = `
      <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                  background: rgba(0,0,0,0.8); z-index: 10000; display: flex; 
                  align-items: center; justify-content: center; color: white; backdrop-filter: blur(4px);">
        <div style="text-align: center; background: white; padding: 40px; border-radius: 16px; color: #1e293b; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);">
          <div style="border: 3px solid #e2e8f0; border-top: 3px solid #0f172a; 
                      border-radius: 50%; width: 40px; height: 40px; 
                      animation: spin 1s linear infinite; margin: 0 auto 20px;"></div>
          <div style="font-family: 'Inter', sans-serif; font-weight: 600; font-size: 16px; margin-bottom: 8px;">Generating Executive Report</div>
          <div style="font-family: 'Inter', sans-serif; color: #64748b; font-size: 14px;">Creating professional financial analysis...</div>
        </div>
      </div>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    `;
    document.body.appendChild(indicator);
  }

  private hideLoadingIndicator(): void {
    const indicator = document.getElementById('pdf-loading-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  async generateExecutiveReport(
      params: SimulationParams,
      financialData: FinancialData,
      metrics: Metrics,
      simulationCount: number
  ): Promise<void> {
    try {
      this.showLoadingIndicator();

      // Dynamically import jsPDF
      const jsPDF = (await import('jspdf')).default;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const maxWidth = pageWidth - (margin * 2);
      let yPosition = margin;

      // Professional color palette
      const colors = {
        primary: [15, 23, 42] as [number, number, number],        // Deep Navy
        accent: [59, 130, 246] as [number, number, number],       // Professional Blue
        success: [34, 197, 94] as [number, number, number],       // Success Green
        danger: [239, 68, 68] as [number, number, number],        // Alert Red
        text: [51, 65, 85] as [number, number, number],           // Charcoal Gray
        muted: [148, 163, 184] as [number, number, number],       // Neutral Gray
        light: [248, 250, 252] as [number, number, number],       // Clean background
        white: [255, 255, 255] as [number, number, number]
      };

      // Set document metadata
      pdf.setProperties({
        title: `Executive Financial Report - Simulation ${simulationCount}`,
        subject: 'Strategic Financial Analysis & Business Intelligence',
        author: 'Fixpath Finance',
        creator: 'Fixpath Finance Analytics'
      });

      // === EXECUTIVE COVER PAGE ===
      // Professional header with gradient effect
      pdf.setFillColor(...colors.primary);
      pdf.rect(0, 0, pageWidth, 60, 'F');

      // Subtle accent stripe
      pdf.setFillColor(...colors.accent);
      pdf.rect(0, 55, pageWidth, 8, 'F');

      // Company branding area
      pdf.setTextColor(...colors.white);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.text('FIXPATH FINANCE', margin, 15);

      // Main title
      pdf.setFontSize(28);
      pdf.setFont('helvetica', 'bold');
      pdf.text('EXECUTIVE FINANCIAL', pageWidth / 2, 35, { align: 'center' });
      pdf.text('ANALYSIS REPORT', pageWidth / 2, 47, { align: 'center' });

      // Executive summary card
      yPosition = 85;
      pdf.setFillColor(...colors.white);
      pdf.roundedRect(margin, yPosition, maxWidth, 45, 4, 4, 'F');
      pdf.setDrawColor(...colors.accent);
      pdf.setLineWidth(0.5);
      pdf.roundedRect(margin, yPosition, maxWidth, 45, 4, 4, 'S');

      // Executive badge
      pdf.setFillColor(...colors.primary);
      pdf.roundedRect(margin + 15, yPosition + 10, 80, 12, 2, 2, 'F');
      pdf.setTextColor(...colors.white);
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'bold');
      pdf.text('EXECUTIVE SUMMARY', margin + 55, yPosition + 18, { align: 'center' });

      // Key metrics in executive summary
      pdf.setTextColor(...colors.text);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.text('Simulation ID:', margin + 15, yPosition + 30);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`#${simulationCount.toString().padStart(4, '0')}`, margin + 45, yPosition + 30);

      pdf.setFont('helvetica', 'normal');
      pdf.text('Analysis Date:', margin + 80, yPosition + 30);
      pdf.setFont('helvetica', 'bold');
      pdf.text(new Date().toLocaleDateString('en-GB'), margin + 115, yPosition + 30);

      const profitStatus = metrics.monthlyProfit >= 0 ? 'PROFITABLE SCENARIO' : 'OPTIMIZATION REQUIRED';
      const profitColor = metrics.monthlyProfit >= 0 ? colors.success : colors.danger;
      pdf.setTextColor(...profitColor);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Business Outlook:', margin + 15, yPosition + 40);
      pdf.text(profitStatus, margin + 60, yPosition + 40);

      // Financial overview section
      yPosition = 150;
      pdf.setFillColor(...colors.light);
      pdf.rect(margin, yPosition, maxWidth, 80, 'F');
      pdf.setDrawColor(...colors.muted);
      pdf.setLineWidth(0.3);
      pdf.rect(margin, yPosition, maxWidth, 80, 'S');

      pdf.setTextColor(...colors.primary);
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('FINANCIAL OVERVIEW', margin + 10, yPosition + 15);

      // Key financial metrics grid
      const financialMetrics = [
        { label: 'Monthly Profit', value: `₹${metrics.monthlyProfit.toLocaleString()}`, color: metrics.monthlyProfit >= 0 ? colors.success : colors.danger },
        { label: 'Revenue Projection', value: `₹${metrics.projectedRevenue.toLocaleString()}`, color: colors.accent },
        { label: 'Operating Costs', value: `₹${metrics.totalMonthlyCosts.toLocaleString()}`, color: colors.text },
        { label: 'Profit Margin', value: `${metrics.profitMargin.toFixed(1)}%`, color: colors.primary }
      ];

      financialMetrics.forEach((metric, index) => {
        const x = margin + 10 + (index % 2) * (maxWidth / 2);
        const y = yPosition + 35 + Math.floor(index / 2) * 25;

        pdf.setTextColor(...colors.muted);
        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'normal');
        pdf.text(metric.label, x, y);

        pdf.setTextColor(...metric.color);
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(metric.value, x, y + 8);
      });

      // === PAGE 2: DETAILED ANALYSIS ===
      pdf.addPage();
      yPosition = margin;

      // Professional page header
      pdf.setFillColor(...colors.primary);
      pdf.rect(0, 0, pageWidth, 25, 'F');
      pdf.setTextColor(...colors.white);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('SIMULATION PARAMETERS & SCENARIO ANALYSIS', margin, 15);

      // Page number
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.text('Page 2 of 3', pageWidth - margin, 15, { align: 'right' });

      yPosition = 40;

      // Business parameters section
      pdf.setTextColor(...colors.primary);
      pdf.setFontSize(13);
      pdf.setFont('helvetica', 'bold');
      pdf.text('BUSINESS SCENARIO PARAMETERS', margin, yPosition);

      yPosition += 15;

      const parameterCards = [
        {
          label: 'Team Structure',
          value: `${params.hiringCount} employees`,
          description: 'Projected workforce size',
          impact: 'High impact on operational capacity'
        },
        {
          label: 'Marketing Investment',
          value: `₹${(params.marketingSpend / 100000).toFixed(1)}L annually`,
          description: 'Annual marketing budget allocation',
          impact: 'Drives customer acquisition & growth'
        },
        {
          label: 'Product Pricing',
          value: `₹${params.productPricing} per unit`,
          description: 'Market-competitive pricing strategy',
          impact: 'Direct revenue impact per transaction'
        },
        {
          label: 'Operational Efficiency',
          value: `${params.operationalEfficiency}%`,
          description: 'Process optimization level',
          impact: 'Cost reduction & productivity gains'
        }
      ];

      parameterCards.forEach((param, index) => {
        const cardY = yPosition + (index * 35);

        // Parameter card background
        pdf.setFillColor(...colors.white);
        pdf.roundedRect(margin, cardY, maxWidth, 30, 2, 2, 'F');
        pdf.setDrawColor(...colors.muted);
        pdf.setLineWidth(0.3);
        pdf.roundedRect(margin, cardY, maxWidth, 30, 2, 2, 'S');

        // Accent line
        pdf.setFillColor(...colors.accent);
        pdf.rect(margin, cardY, 3, 30, 'F');

        // Parameter content
        pdf.setTextColor(...colors.text);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(10);
        pdf.text(param.label, margin + 10, cardY + 10);

        pdf.setTextColor(...colors.primary);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(11);
        pdf.text(param.value, margin + 60, cardY + 10);

        pdf.setTextColor(...colors.muted);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.text(param.description, margin + 10, cardY + 18);
        pdf.text(param.impact, margin + 10, cardY + 25);
      });

      // === PAGE 3: FINANCIAL PROJECTIONS ===
      pdf.addPage();
      yPosition = margin;

      // Page header
      pdf.setFillColor(...colors.success);
      pdf.rect(0, 0, pageWidth, 25, 'F');
      pdf.setTextColor(...colors.white);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('FINANCIAL PROJECTIONS & STRATEGIC INSIGHTS', margin, 15);
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.text('Page 3 of 3', pageWidth - margin, 15, { align: 'right' });

      yPosition = 50;

      // Year-end projection
      pdf.setFillColor(...colors.light);
      pdf.roundedRect(margin, yPosition, maxWidth, 40, 4, 4, 'F');
      pdf.setDrawColor(...(metrics.yearEndBalance >= 0 ? colors.success : colors.danger));
      pdf.setLineWidth(1);
      pdf.roundedRect(margin, yPosition, maxWidth, 40, 4, 4, 'S');

      pdf.setTextColor(...colors.text);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(12);
      pdf.text('YEAR-END FINANCIAL PROJECTION', margin + 10, yPosition + 15);

      pdf.setTextColor(...(metrics.yearEndBalance >= 0 ? colors.success : colors.danger));
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.text(`₹${metrics.yearEndBalance.toLocaleString()}`, margin + 10, yPosition + 28);

      const projectionStatus = metrics.yearEndBalance >= 0 ? 'PROJECTED SURPLUS' : 'PROJECTED DEFICIT';
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.text(projectionStatus, margin + 10, yPosition + 35);

      yPosition += 60;

      // Strategic insights
      pdf.setTextColor(...colors.primary);
      pdf.setFontSize(13);
      pdf.setFont('helvetica', 'bold');
      pdf.text('STRATEGIC INSIGHTS & RECOMMENDATIONS', margin, yPosition);

      yPosition += 20;

      const insights = [
        {
          title: 'Profitability Analysis',
          content: `Current profit margin of ${metrics.profitMargin.toFixed(1)}% ${metrics.profitMargin > 20 ? 'exceeds' : 'requires optimization vs'} industry benchmarks.`,
          recommendation: 'Focus on operational efficiency improvements and cost optimization strategies.'
        },
        {
          title: 'Growth Trajectory',
          content: `Revenue growth rate of ${params.revenueGrowth}% positions the business for ${params.revenueGrowth > 15 ? 'strong' : 'moderate'} expansion.`,
          recommendation: 'Consider scaling marketing investment to accelerate customer acquisition.'
        },
        {
          title: 'Resource Allocation',
          content: `Team size of ${params.hiringCount} employees optimized for current operational scale.`,
          recommendation: 'Evaluate workforce expansion aligned with revenue growth projections.'
        }
      ];

      insights.forEach((insight, index) => {
        const insightY = yPosition + (index * 45);

        // Insight card
        pdf.setFillColor(...colors.white);
        pdf.roundedRect(margin, insightY, maxWidth, 40, 3, 3, 'F');
        pdf.setDrawColor(...colors.accent);
        pdf.setLineWidth(0.5);
        pdf.roundedRect(margin, insightY, maxWidth, 40, 3, 3, 'S');

        // Insight number
        pdf.setFillColor(...colors.accent);
        pdf.circle(margin + 8, insightY + 8, 6, 'F');
        pdf.setTextColor(...colors.white);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8);
        pdf.text((index + 1).toString(), margin + 8, insightY + 11, { align: 'center' });

        // Insight content
        pdf.setTextColor(...colors.text);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(10);
        pdf.text(insight.title, margin + 20, insightY + 12);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        const contentLines = pdf.splitTextToSize(insight.content, maxWidth - 30);
        pdf.text(contentLines, margin + 20, insightY + 20);

        pdf.setTextColor(...colors.muted);
        pdf.setFont('helvetica', 'italic');
        const recLines = pdf.splitTextToSize(insight.recommendation, maxWidth - 30);
        pdf.text(recLines, margin + 20, insightY + 30);
      });

      // Professional footer
      const footerY = pageHeight - 20;
      pdf.setFillColor(...colors.primary);
      pdf.rect(0, footerY, pageWidth, 20, 'F');
      pdf.setTextColor(...colors.white);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.text('© Fixpath Finance - Confidential Business Analysis', margin, footerY + 12);
      pdf.text(new Date().toISOString().split('T')[0], pageWidth - margin, footerY + 12, { align: 'right' });

      // Save the PDF
      pdf.save(`Executive-Financial-Report-Simulation-${simulationCount}-${new Date().toISOString().split('T')[0]}.pdf`);

      this.hideLoadingIndicator();
      console.log('Executive PDF report generated successfully');

    } catch (error) {
      this.hideLoadingIndicator();
      console.error('Error generating PDF:', error);
      throw error;
    }
  }
}

const pdfGenerator = new ProfessionalPDFGenerator();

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
  const calculateMetrics = (): Metrics | null => {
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

  // Chart data for Recharts visualizations
  const revenueChartData = [
    { name: "Revenue", value: metrics?.projectedRevenue || 0, color: "#22c55e" },
    { name: "Costs", value: metrics?.totalMonthlyCosts || 0, color: "#ef4444" },
    { name: "Profit", value: Math.max(0, metrics?.monthlyProfit || 0), color: "#3b82f6" },
  ];

  const expenseBreakdown = [
    { name: "Fixed Costs", value: financialData?.fixedCosts || 0, color: "#f59e0b" },
    { name: "Variable Costs", value: financialData?.variableCosts || 0, color: "#8b5cf6" },
    { name: "Salaries", value: metrics?.monthlySalaryCosts || 0, color: "#10b981" },
    { name: "Marketing", value: params.marketingSpend / 12, color: "#ec4899" },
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

  const generateReport = async () => {
    if (!financialData || !metrics) {
      toast({
        title: "Cannot Generate Report",
        description: "Missing financial data or metrics.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Update usage data to include report generation
      updateUsageData(simulationCount, true);

      // Generate the professional executive PDF report
      await pdfGenerator.generateExecutiveReport(params, financialData, metrics, simulationCount);

      toast({
        title: "Executive Report Generated!",
        description: "Your professional financial analysis report has been downloaded.",
      });

    } catch (error) {
      console.error('Report generation error:', error);
      toast({
        title: "Report Generation Failed",
        description: "There was an error generating your report. Please try again.",
        variant: "destructive",
      });
    }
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
                      Executive Report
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

          {/* Beautiful Recharts Visualizations */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-8"
          >
            <FinancialCharts
                revenueData={revenueChartData}
                expenseData={expenseBreakdown}
                className="space-y-8"
            />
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