import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Package, Clock, Timer } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  subtitle?: string;
}

const MetricCard = ({ title, value, change, changeType, icon, subtitle }: MetricCardProps) => {
  const changeColorClass = changeType === "positive" 
    ? "text-success" 
    : changeType === "negative" 
    ? "text-destructive" 
    : "text-muted-foreground";

  return (
    <Card className="shadow-soft hover:shadow-medium transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <h3 className="text-2xl font-bold text-foreground">{value}</h3>
              <span className={`text-sm font-medium ${changeColorClass}`}>
                {change}
              </span>
            </div>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
          <div className="text-monterra-blue ml-4">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const MetricsGrid = () => {
  const metrics = [
    {
      title: "Active Listings",
      value: "12",
      change: "+2",
      changeType: "positive" as const,
      icon: <Package className="h-8 w-8" />,
    },
    {
      title: "Total Trade Value",
      value: "R2.4M",
      change: "+15%",
      changeType: "positive" as const,
      icon: <TrendingUp className="h-8 w-8" />,
    },
    {
      title: "Pending Escrow",
      value: "R485K",
      change: "3 trades",
      changeType: "neutral" as const,
      icon: <Clock className="h-8 w-8" />,
      subtitle: "3 trades"
    },
    {
      title: "Avg. Settlement",
      value: "5.2 days",
      change: "-0.8d",
      changeType: "positive" as const,
      icon: <Timer className="h-8 w-8" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
};