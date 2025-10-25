import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: 'default' | 'accent' | 'success' | 'warning';
}

export function MetricCard({ title, value, icon: Icon, trend, variant = 'default' }: MetricCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'accent':
        return 'border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10';
      case 'success':
        return 'border-success/20 bg-gradient-to-br from-success/5 to-success/10';
      case 'warning':
        return 'border-warning/20 bg-gradient-to-br from-warning/5 to-warning/10';
      default:
        return 'border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10';
    }
  };

  const getIconStyles = () => {
    switch (variant) {
      case 'accent':
        return 'bg-gradient-accent text-white';
      case 'success':
        return 'bg-gradient-success text-white';
      case 'warning':
        return 'bg-warning text-white';
      default:
        return 'bg-gradient-primary text-white';
    }
  };

  return (
    <Card className={`shadow-soft hover:shadow-medium transition-all duration-200 ${getVariantStyles()}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getIconStyles()}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            {trend && (
              <p className={`text-xs font-medium ${
                trend.isPositive ? 'text-success' : 'text-destructive'
              }`}>
                {trend.isPositive ? '↗' : '↘'} {trend.value}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}