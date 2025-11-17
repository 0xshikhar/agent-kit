import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Activity, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

interface StrategyCardProps {
  strategy: {
    id: string;
    name: string;
    description: string;
    roi: number;
    winRate: number;
    timeframe: string;
    users: number;
    riskLevel: "low" | "medium" | "high";
    isActive: boolean;
  };
}

export const StrategyCard = ({ strategy }: StrategyCardProps) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-success/10 text-success border-success/20";
      case "medium":
        return "bg-warning/10 text-warning border-warning/20";
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="hover-lift border-2 border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{strategy.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{strategy.description}</p>
          </div>
          {strategy.isActive && (
            <Badge variant="default" className="ml-2">
              Active
            </Badge>
          )}
        </div>
        <Badge variant="outline" className={getRiskColor(strategy.riskLevel)}>
          {strategy.riskLevel.toUpperCase()} RISK
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              <span>ROI</span>
            </div>
            <p className={`text-xl font-bold ${strategy.roi >= 0 ? "text-success" : "text-destructive"}`}>
              {strategy.roi >= 0 ? "+" : ""}
              {strategy.roi.toFixed(2)}%
            </p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Activity className="h-3 w-3" />
              <span>Win Rate</span>
            </div>
            <p className="text-xl font-bold">{strategy.winRate.toFixed(1)}%</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{strategy.timeframe}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{strategy.users} users</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link to={`/strategies/${strategy.id}`}>View Details</Link>
          </Button>
          <Button variant="default" size="sm" className="flex-1">
            {strategy.isActive ? "Manage" : "Deploy"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
