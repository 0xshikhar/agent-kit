import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StrategyCard } from "@/components/strategies/StrategyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Zap, Target, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Strategies = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data - replace with actual API call
  const strategies = [
    {
      id: "1",
      name: "Conservative Yield Farming",
      description: "Low-risk strategy focusing on stable yield farming opportunities with blue-chip protocols",
      roi: 12.5,
      winRate: 85.3,
      timeframe: "Long-term",
      users: 342,
      riskLevel: "low" as const,
      isActive: true,
    },
    {
      id: "2",
      name: "Momentum Trading",
      description: "Medium-risk strategy that capitalizes on market momentum and trending assets",
      roi: 28.7,
      winRate: 68.2,
      timeframe: "Short-term",
      users: 189,
      riskLevel: "medium" as const,
      isActive: false,
    },
    {
      id: "3",
      name: "Arbitrage Hunter",
      description: "Automated arbitrage strategy across multiple DEXs for consistent profits",
      roi: 15.8,
      winRate: 92.1,
      timeframe: "Intraday",
      users: 267,
      riskLevel: "low" as const,
      isActive: true,
    },
    {
      id: "4",
      name: "High Yield Optimizer",
      description: "Aggressive strategy targeting high APY opportunities with dynamic rebalancing",
      roi: 45.2,
      winRate: 62.5,
      timeframe: "Medium-term",
      users: 156,
      riskLevel: "high" as const,
      isActive: false,
    },
    {
      id: "5",
      name: "DeFi Index",
      description: "Diversified portfolio strategy tracking top DeFi protocols",
      roi: 18.3,
      winRate: 78.9,
      timeframe: "Long-term",
      users: 421,
      riskLevel: "medium" as const,
      isActive: true,
    },
    {
      id: "6",
      name: "Liquidity Mining Pro",
      description: "Advanced liquidity mining strategy with impermanent loss protection",
      roi: 22.4,
      winRate: 74.6,
      timeframe: "Medium-term",
      users: 298,
      riskLevel: "medium" as const,
      isActive: false,
    },
  ];

  const myStrategies = strategies.filter((s) => s.isActive);
  const allStrategies = strategies;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">
            Custom <span className="gradient-accent-text">Strategy Builder</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
            Create, backtest, and deploy your own automated trading strategies or choose from proven templates
          </p>
          <Button variant="default" size="lg" asChild>
            <Link to="/strategies/builder">
              <Plus className="h-5 w-5" />
              Create New Strategy
            </Link>
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border-2 border-border rounded-lg p-6 hover-lift">
            <div className="p-3 bg-accent/10 rounded-lg w-fit mb-3">
              <Zap className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Visual Builder</h3>
            <p className="text-sm text-muted-foreground">
              Drag-and-drop interface to create complex strategies without coding
            </p>
          </div>

          <div className="bg-card border-2 border-border rounded-lg p-6 hover-lift">
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Backtesting</h3>
            <p className="text-sm text-muted-foreground">
              Test your strategies on historical data before deploying real funds
            </p>
          </div>

          <div className="bg-card border-2 border-border rounded-lg p-6 hover-lift">
            <div className="p-3 bg-success/10 rounded-lg w-fit mb-3">
              <Shield className="h-6 w-6 text-success" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Risk Management</h3>
            <p className="text-sm text-muted-foreground">
              Built-in stop-loss, take-profit, and position sizing controls
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search strategies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="bg-secondary">
            <TabsTrigger value="all">All Strategies</TabsTrigger>
            <TabsTrigger value="my">My Strategies ({myStrategies.length})</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allStrategies.map((strategy) => (
                <StrategyCard key={strategy.id} strategy={strategy} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="my" className="mt-8">
            {myStrategies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">You haven't created any strategies yet</p>
                <Button variant="default" asChild>
                  <Link to="/strategies/builder">
                    <Plus className="h-4 w-4" />
                    Create Your First Strategy
                  </Link>
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="templates" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allStrategies.slice(0, 3).map((strategy) => (
                <StrategyCard key={strategy.id} strategy={strategy} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="bg-gradient-primary text-white rounded-2xl p-8 md:p-12 text-center mt-12">
          <h2 className="text-3xl font-bold mb-4">Build Your Perfect Strategy</h2>
          <p className="text-lg mb-6 opacity-90">
            Use our powerful visual builder to create automated strategies tailored to your goals
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link to="/strategies/builder">Get Started</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Strategies;
