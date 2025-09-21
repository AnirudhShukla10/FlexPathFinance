import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Area,
  AreaChart
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

interface ChartData {
  name: string;
  value: number;
  color: string;
  category?: string;
}

interface TrendData {
  month: string;
  revenue: number;
  costs: number;
  profit: number;
}

interface FinancialChartsProps {
  revenueData: ChartData[];
  expenseData: ChartData[];
  className?: string;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium text-foreground">
              {typeof entry.value === 'number' ? formatCurrency(entry.value) : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Generate trend data for the last 12 months
const generateTrendData = (currentRevenue: number, currentCosts: number): TrendData[] => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonth = new Date().getMonth();
  
  return months.map((month, index) => {
    const monthsAgo = (currentMonth - index + 12) % 12;
    const growthFactor = 1 + (monthsAgo * 0.05); // 5% growth per month
    const variation = 0.8 + Math.random() * 0.4; // Add some variation
    
    const revenue = (currentRevenue * growthFactor * variation);
    const costs = (currentCosts * growthFactor * variation * 0.9); // Costs grow slightly slower
    const profit = revenue - costs;
    
    return {
      month,
      revenue: Math.max(0, revenue),
      costs: Math.max(0, costs),
      profit,
    };
  }).reverse();
};

export const RevenueVsCostChart = ({ revenueData, className }: { revenueData: ChartData[], className?: string }) => {
  const [trendData, setTrendData] = useState<TrendData[]>([]);
  
  useEffect(() => {
    const revenue = revenueData.find(d => d.name === "Revenue")?.value || 0;
    const costs = revenueData.find(d => d.name === "Costs")?.value || 0;
    setTrendData(generateTrendData(revenue, costs));
  }, [revenueData]);

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "#22c55e",
    },
    costs: {
      label: "Costs", 
      color: "#ef4444",
    },
    profit: {
      label: "Profit",
      color: "#3b82f6",
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Card className="financial-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="gradient-text">Revenue vs Cost Trends</span>
            <TrendingUp className="h-5 w-5 text-success" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="costsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis 
                  tickFormatter={(value) => formatCurrency(value).replace('₹', '₹')}
                  className="text-xs"
                />
                <ChartTooltip 
                  content={<ChartTooltipContent />}
                  cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stackId="1"
                  stroke="#22c55e"
                  fill="url(#revenueGradient)"
                  strokeWidth={2}
                  animationDuration={1500}
                />
                <Area
                  type="monotone"
                  dataKey="costs"
                  stackId="2"
                  stroke="#ef4444"
                  fill="url(#costsGradient)"
                  strokeWidth={2}
                  animationDuration={1500}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6, fill: '#3b82f6' }}
                  animationDuration={2000}
                />
                <ReferenceLine y={0} stroke="#666" strokeDasharray="3 3" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const ExpenseBreakdownChart = ({ expenseData, className }: { expenseData: ChartData[], className?: string }) => {
  const [animatedData, setAnimatedData] = useState(expenseData.map(d => ({ ...d, value: 0 })));
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(expenseData);
    }, 300);
    return () => clearTimeout(timer);
  }, [expenseData]);

  const chartConfig = {
    fixed: { label: "Fixed Costs", color: "#f59e0b" },
    variable: { label: "Variable Costs", color: "#8b5cf6" },
    salaries: { label: "Salaries", color: "#10b981" },
    marketing: { label: "Marketing", color: "#ec4899" },
  };

  const COLORS = ['#f59e0b', '#8b5cf6', '#10b981', '#ec4899'];

  const total = animatedData.reduce((sum, entry) => sum + entry.value, 0);

  const pieData = animatedData.map((item, index) => ({
    ...item,
    percentage: total > 0 ? ((item.value / total) * 100).toFixed(1) : 0
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={className}
    >
      <Card className="financial-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="gradient-text">Monthly Expense Breakdown</span>
            <DollarSign className="h-5 w-5 text-primary" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>

            {/* Bar Chart */}
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={animatedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="name" 
                    className="text-xs"
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    tickFormatter={(value) => formatCurrency(value).replace('₹', '₹')}
                    className="text-xs"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar 
                    dataKey="value" 
                    radius={[4, 4, 0, 0]}
                    animationDuration={1200}
                  >
                    {animatedData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Expense Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {animatedData.map((expense, index) => (
              <motion.div
                key={expense.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-4 text-center">
                  <div 
                    className="w-4 h-4 rounded-full mx-auto mb-2"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <div className="text-sm font-medium">{expense.name}</div>
                  <div className="text-lg font-bold text-primary">
                    {formatCurrency(expense.value)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {total > 0 ? ((expense.value / total) * 100).toFixed(1) : 0}% of total
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const FinancialCharts = ({ revenueData, expenseData, className }: FinancialChartsProps) => {
  return (
    <div className={`space-y-8 ${className}`}>
      <RevenueVsCostChart revenueData={revenueData} />
      <ExpenseBreakdownChart expenseData={expenseData} />
    </div>
  );
};