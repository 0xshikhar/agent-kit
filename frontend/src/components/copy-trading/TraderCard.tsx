import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Target, Award } from "lucide-react";
import { Link } from "react-router-dom";

interface TraderCardProps {
  trader: {
    id: string;
    name: string;
    avatar?: string;
    roi: number;
    winRate: number;
    followers: number;
    totalTrades: number;
    rank: number;
    verified: boolean;
  };
}

export const TraderCard = ({ trader }: TraderCardProps) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Card className="hover-lift border-2 border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-border">
              <AvatarImage src={trader.avatar} />
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                {getInitials(trader.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{trader.name}</h3>
                {trader.verified && (
                  <Badge variant="default" className="h-5 px-1.5">
                    <Award className="h-3 w-3" />
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">Rank #{trader.rank}</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              <span>ROI (30d)</span>
            </div>
            <p className={`text-xl font-bold ${trader.roi >= 0 ? "text-success" : "text-destructive"}`}>
              {trader.roi >= 0 ? "+" : ""}
              {trader.roi.toFixed(2)}%
            </p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Target className="h-3 w-3" />
              <span>Win Rate</span>
            </div>
            <p className="text-xl font-bold">{trader.winRate.toFixed(1)}%</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{trader.followers.toLocaleString()} followers</span>
          </div>
          <span className="text-sm text-muted-foreground">{trader.totalTrades} trades</span>
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link to={`/copy-trading/trader/${trader.id}`}>View Profile</Link>
          </Button>
          <Button variant="default" size="sm" className="flex-1">
            Copy Trader
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
