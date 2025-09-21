import { Card, CardContent } from "./card";
import { Badge } from "./badge";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface FinancialMetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
  animated?: boolean;
}

export const FinancialMetricCard = ({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  trend = 'neutral',
  className,
  animated = true
}: FinancialMetricCardProps) => {
  const formatValue = (val: string | number) => {
    if (typeof val === 'number') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(val);
    }
    return val;
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getBadgeVariant = () => {
    switch (trend) {
      case 'up': return 'default';
      case 'down': return 'destructive';
      default: return 'outline';
    }
  };

  const CardWrapper = animated ? motion.div : 'div';
  const cardProps = animated ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
    whileHover: { scale: 1.02 },
  } : {};

  return (
    <CardWrapper {...cardProps}>
      <Card className={cn("financial-card", className)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">{title}</p>
              <p className={cn("text-2xl font-bold animated-number", getTrendColor())}>
                {formatValue(value)}
              </p>
              {change !== undefined && (
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant={getBadgeVariant()} className="text-xs">
                    {change > 0 ? '+' : ''}{change}%
                  </Badge>
                  {changeLabel && (
                    <span className="text-xs text-muted-foreground">{changeLabel}</span>
                  )}
                </div>
              )}
            </div>
            <div className={cn("h-12 w-12 rounded-full flex items-center justify-center", 
              trend === 'up' ? 'bg-success/10' : 
              trend === 'down' ? 'bg-destructive/10' : 
              'bg-muted/20'
            )}>
              <Icon className={cn("h-6 w-6", getTrendColor())} />
            </div>
          </div>
        </CardContent>
      </Card>
    </CardWrapper>
  );
};