import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navigation } from "@/components/ui/navigation";
import { toast } from "@/hooks/use-toast";
import { DollarSign, TrendingUp, Users, Building, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface FinancialData {
  requiredBalance: number;   // required field
  currentBalance: number;    // new optional field (budget)
  fixedCosts: number;
  variableCosts: number;
  oneTimeCosts: number;
  averageSalary: number;
}

export default function UserInput() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FinancialData>({
    requiredBalance: 0,
    currentBalance: 0,
    fixedCosts: 0,
    variableCosts: 0,
    oneTimeCosts: 0,
    averageSalary: 0,
  });

  const [errors, setErrors] = useState<Partial<FinancialData>>({});

  const handleInputChange = (field: keyof FinancialData, value: string) => {
    const numericValue = parseFloat(value) || 0;
    setFormData(prev => ({ ...prev, [field]: numericValue }));

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FinancialData> = {};

    if (formData.requiredBalance <= 0) {
      newErrors.requiredBalance = 0;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid required balance (required field)",
        variant: "destructive",
      });
      return;
    }

    sessionStorage.setItem('financialData', JSON.stringify(formData));

    toast({
      title: "Data Saved Successfully!",
      description: "Redirecting to simulation dashboard...",
    });

    setTimeout(() => {
      navigate('/simulation');
    }, 1000);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
      <div className="min-h-screen bg-gradient-hero">
        <Navigation />

        <div className="container mx-auto px-6 py-12">
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                Financial Input
              </h1>
              <p className="text-xl text-muted-foreground">
                Tell us about your current financial situation to generate accurate simulations
              </p>
            </div>

            <Card className="financial-card">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-2">
                  <DollarSign className="h-6 w-6 text-primary" />
                  <span>Your Financial Data</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">

                  {/* Required Balance - Required */}
                  <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="space-y-2"
                  >
                    <Label htmlFor="requiredBalance" className="text-lg font-semibold flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span>Required Balance (Required)</span>
                    </Label>
                    <Input
                        id="requiredBalance"
                        type="number"
                        placeholder="Enter required balance in INR"
                        value={formData.requiredBalance || ''}
                        onChange={(e) => handleInputChange('requiredBalance', e.target.value)}
                        className={`text-lg p-4 ${errors.requiredBalance !== undefined ? 'border-destructive' : ''}`}
                        min="0"
                        step="0.01"
                    />
                    {formData.requiredBalance > 0 && (
                        <div className="text-sm text-muted-foreground">
                          Preview: {formatCurrency(formData.requiredBalance)}
                        </div>
                    )}
                  </motion.div>

                  {/* Current Balance / Budget - Optional */}
                  <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="space-y-2"
                  >
                    <Label htmlFor="currentBalance" className="text-lg font-semibold flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-chart-6" />
                      <span>Current Balance / Budget (Optional)</span>
                    </Label>
                    <Input
                        id="currentBalance"
                        type="number"
                        placeholder="Enter your current available budget in INR"
                        value={formData.currentBalance || ''}
                        onChange={(e) => handleInputChange('currentBalance', e.target.value)}
                        className="text-lg p-4"
                        min="0"
                        step="0.01"
                    />
                    {formData.currentBalance > 0 && (
                        <div className="text-sm text-muted-foreground">
                          Available: {formatCurrency(formData.currentBalance)}
                        </div>
                    )}
                  </motion.div>

                  {/* Optional Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Fixed Costs */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-2"
                    >
                      <Label htmlFor="fixedCosts" className="text-lg font-semibold flex items-center space-x-2">
                        <Building className="h-4 w-4 text-chart-2" />
                        <span>Fixed Costs (Monthly)</span>
                      </Label>
                      <Input
                          id="fixedCosts"
                          type="number"
                          placeholder="Rent, utilities, insurance..."
                          value={formData.fixedCosts || ''}
                          onChange={(e) => handleInputChange('fixedCosts', e.target.value)}
                          className="text-lg p-4"
                          min="0"
                          step="0.01"
                      />
                      {formData.fixedCosts > 0 && (
                          <div className="text-sm text-muted-foreground">
                            Monthly: {formatCurrency(formData.fixedCosts)}
                          </div>
                      )}
                    </motion.div>

                    {/* Variable Costs */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="space-y-2"
                    >
                      <Label htmlFor="variableCosts" className="text-lg font-semibold flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-chart-3" />
                        <span>Variable Costs (Monthly)</span>
                      </Label>
                      <Input
                          id="variableCosts"
                          type="number"
                          placeholder="Marketing, supplies, misc..."
                          value={formData.variableCosts || ''}
                          onChange={(e) => handleInputChange('variableCosts', e.target.value)}
                          className="text-lg p-4"
                          min="0"
                          step="0.01"
                      />
                      {formData.variableCosts > 0 && (
                          <div className="text-sm text-muted-foreground">
                            Monthly: {formatCurrency(formData.variableCosts)}
                          </div>
                      )}
                    </motion.div>

                    {/* One-time Costs */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="space-y-2"
                    >
                      <Label htmlFor="oneTimeCosts" className="text-lg font-semibold flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-chart-4" />
                        <span>One-time Costs</span>
                      </Label>
                      <Input
                          id="oneTimeCosts"
                          type="number"
                          placeholder="Equipment, setup costs..."
                          value={formData.oneTimeCosts || ''}
                          onChange={(e) => handleInputChange('oneTimeCosts', e.target.value)}
                          className="text-lg p-4"
                          min="0"
                          step="0.01"
                      />
                      {formData.oneTimeCosts > 0 && (
                          <div className="text-sm text-muted-foreground">
                            One-time: {formatCurrency(formData.oneTimeCosts)}
                          </div>
                      )}
                    </motion.div>

                    {/* Average Salary */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="space-y-2"
                    >
                      <Label htmlFor="averageSalary" className="text-lg font-semibold flex items-center space-x-2">
                        <Users className="h-4 w-4 text-chart-5" />
                        <span>Average Salary (Monthly)</span>
                      </Label>
                      <Input
                          id="averageSalary"
                          type="number"
                          placeholder="Employee salary costs..."
                          value={formData.averageSalary || ''}
                          onChange={(e) => handleInputChange('averageSalary', e.target.value)}
                          className="text-lg p-4"
                          min="0"
                          step="0.01"
                      />
                      {formData.averageSalary > 0 && (
                          <div className="text-sm text-muted-foreground">
                            Per employee: {formatCurrency(formData.averageSalary)}
                          </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Summary */}
                  {formData.requiredBalance > 0 && (
                      <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="p-6 bg-muted/20 rounded-lg border border-border"
                      >
                        <h3 className="text-lg font-semibold mb-4">Financial Summary</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="text-muted-foreground">Required Balance</div>
                            <div className="font-semibold text-primary">{formatCurrency(formData.requiredBalance)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Current Balance / Budget</div>
                            <div className="font-semibold text-chart-6">{formatCurrency(formData.currentBalance)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Monthly Fixed</div>
                            <div className="font-semibold text-chart-2">{formatCurrency(formData.fixedCosts)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Monthly Variable</div>
                            <div className="font-semibold text-chart-3">{formatCurrency(formData.variableCosts)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">One-time Costs</div>
                            <div className="font-semibold text-chart-4">{formatCurrency(formData.oneTimeCosts)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Avg Salary</div>
                            <div className="font-semibold text-chart-5">{formatCurrency(formData.averageSalary)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Total Monthly</div>
                            <div className="font-semibold text-foreground">
                              {formatCurrency(formData.fixedCosts + formData.variableCosts)}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 }}
                      className="flex justify-end pt-6"
                  >
                    <Button
                        type="submit"
                        size="lg"
                        className="text-lg px-8 py-6 glow-primary btn-hover"
                        disabled={formData.requiredBalance <= 0}
                    >
                      <span>Start Simulation</span>
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
  );
}
