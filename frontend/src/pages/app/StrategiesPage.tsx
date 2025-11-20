import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  Plus,
  Play,
  Pause,
  Edit,
  Trash2,
  Copy,
  BarChart3,
  Zap,
  Target,
  Calendar,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface Strategy {
  id: string;
  name: string;
  type: "dca" | "grid" | "momentum" | "limit" | "custom";
  status: "active" | "paused" | "draft";
  performance: {
    roi: number;
    trades: number;
    winRate: number;
    profit: number;
  };
  config: Record<string, unknown>;
  createdAt: Date;
}

const mockStrategies: Strategy[] = [
  {
    id: "1",
    name: "HBAR DCA Strategy",
    type: "dca",
    status: "active",
    performance: {
      roi: 12.4,
      trades: 30,
      winRate: 100,
      profit: 45.2,
    },
    config: {
      interval: "1d",
      amount: 10,
      token: "HBAR",
    },
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    name: "Grid Trading USDC",
    type: "grid",
    status: "active",
    performance: {
      roi: 8.7,
      trades: 45,
      winRate: 88.9,
      profit: 32.1,
    },
    config: {
      priceRange: [0.09, 0.11],
      gridLevels: 10,
    },
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    name: "Momentum Trading",
    type: "momentum",
    status: "paused",
    performance: {
      roi: -2.3,
      trades: 12,
      winRate: 66.7,
      profit: -5.4,
    },
    config: {
      indicator: "RSI",
      threshold: 70,
    },
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
];

const strategyTemplates = [
  {
    type: "dca",
    name: "Dollar Cost Averaging",
    description: "Buy fixed amount at regular intervals",
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    type: "grid",
    name: "Grid Trading",
    description: "Place buy/sell orders at intervals",
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    type: "momentum",
    name: "Momentum Trading",
    description: "Follow strong price movements",
    icon: <TrendingUp className="h-5 w-5" />,
  },
  {
    type: "limit",
    name: "Limit Orders",
    description: "Execute trades at specific prices",
    icon: <Target className="h-5 w-5" />,
  },
];

export const StrategiesPage: React.FC = () => {
  const [strategies, setStrategies] = useState(mockStrategies);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newStrategy, setNewStrategy] = useState({
    name: "",
    type: "dca",
    interval: "1d",
    amount: 10,
    token: "HBAR",
  });

  const toggleStrategyStatus = (strategyId: string) => {
    setStrategies((prev) =>
      prev.map((s) =>
        s.id === strategyId
          ? {
              ...s,
              status: s.status === "active" ? "paused" : "active",
            }
          : s
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-600";
      case "paused":
        return "bg-yellow-500/10 text-yellow-600";
      case "draft":
        return "bg-gray-500/10 text-gray-600";
      default:
        return "bg-gray-500/10 text-gray-600";
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      dca: "DCA",
      grid: "Grid Trading",
      momentum: "Momentum",
      limit: "Limit Order",
      custom: "Custom",
    };
    return labels[type] || type;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Trading Strategies</h1>
          <p className="text-muted-foreground">
            Create, manage, and optimize your automated trading strategies
          </p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Strategy
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Create New Strategy</DialogTitle>
              <DialogDescription>
                Choose a template or build a custom strategy from scratch
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="templates" className="mt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="templates">Templates</TabsTrigger>
                <TabsTrigger value="custom">Custom Builder</TabsTrigger>
              </TabsList>

              <TabsContent value="templates" className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  {strategyTemplates.map((template) => (
                    <Card
                      key={template.type}
                      className="cursor-pointer transition-all hover:shadow-lg hover:border-primary"
                    >
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <div className="rounded-lg bg-primary/10 p-2">
                            {template.icon}
                          </div>
                          <div>
                            <CardTitle className="text-lg">
                              {template.name}
                            </CardTitle>
                            <p className="text-sm text-muted-foreground">
                              {template.description}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button className="w-full" size="sm">
                          Use Template
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="custom" className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Strategy Name</Label>
                    <Input
                      placeholder="My Custom Strategy"
                      value={newStrategy.name}
                      onChange={(e) =>
                        setNewStrategy({ ...newStrategy, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Strategy Type</Label>
                    <Select
                      value={newStrategy.type}
                      onValueChange={(v) =>
                        setNewStrategy({ ...newStrategy, type: v })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dca">Dollar Cost Averaging</SelectItem>
                        <SelectItem value="grid">Grid Trading</SelectItem>
                        <SelectItem value="momentum">Momentum Trading</SelectItem>
                        <SelectItem value="limit">Limit Orders</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Token</Label>
                      <Select
                        value={newStrategy.token}
                        onValueChange={(v) =>
                          setNewStrategy({ ...newStrategy, token: v })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="HBAR">HBAR</SelectItem>
                          <SelectItem value="USDC">USDC</SelectItem>
                          <SelectItem value="SAUCE">SAUCE</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Amount</Label>
                      <Input
                        type="number"
                        value={newStrategy.amount}
                        onChange={(e) =>
                          setNewStrategy({
                            ...newStrategy,
                            amount: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Interval</Label>
                    <Select
                      value={newStrategy.interval}
                      onValueChange={(v) =>
                        setNewStrategy({ ...newStrategy, interval: v })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1h">Every Hour</SelectItem>
                        <SelectItem value="4h">Every 4 Hours</SelectItem>
                        <SelectItem value="1d">Daily</SelectItem>
                        <SelectItem value="1w">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full">Create Strategy</Button>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Performance Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Strategies</CardTitle>
            <Zap className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {strategies.filter((s) => s.status === "active").length}
            </div>
            <p className="text-xs text-muted-foreground">Running now</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              +$
              {strategies
                .reduce((sum, s) => sum + s.performance.profit, 0)
                .toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">All strategies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Win Rate</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(
                strategies.reduce((sum, s) => sum + s.performance.winRate, 0) /
                strategies.length
              ).toFixed(1)}
              %
            </div>
            <p className="text-xs text-muted-foreground">Across all strategies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trades</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {strategies.reduce((sum, s) => sum + s.performance.trades, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Executed</p>
          </CardContent>
        </Card>
      </div>

      {/* Strategies List */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Strategies</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="paused">Paused</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {strategies.map((strategy) => (
            <Card key={strategy.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <CardTitle>{strategy.name}</CardTitle>
                      <Badge className={getStatusColor(strategy.status)}>
                        {strategy.status}
                      </Badge>
                      <Badge variant="outline">{getTypeLabel(strategy.type)}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Created {strategy.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={strategy.status === "active"}
                      onCheckedChange={() => toggleStrategyStatus(strategy.id)}
                    />
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">ROI</p>
                    <p
                      className={`text-2xl font-bold ${
                        strategy.performance.roi >= 0
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {strategy.performance.roi >= 0 ? "+" : ""}
                      {strategy.performance.roi}%
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Trades</p>
                    <p className="text-2xl font-bold">
                      {strategy.performance.trades}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Win Rate</p>
                    <p className="text-2xl font-bold">
                      {strategy.performance.winRate}%
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Profit</p>
                    <p
                      className={`text-2xl font-bold ${
                        strategy.performance.profit >= 0
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {strategy.performance.profit >= 0 ? "+" : ""}$
                      {strategy.performance.profit.toFixed(2)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};
