import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TraderCard } from "@/components/copy-trading/TraderCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, TrendingUp, Users, Award } from "lucide-react";

const CopyTrading = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data - replace with actual API call
  const topTraders = [
    {
      id: "1",
      name: "CryptoMaster",
      avatar: undefined,
      roi: 45.8,
      winRate: 78.5,
      followers: 1250,
      totalTrades: 342,
      rank: 1,
      verified: true,
    },
    {
      id: "2",
      name: "DeFi Wizard",
      avatar: undefined,
      roi: 38.2,
      winRate: 72.3,
      followers: 980,
      totalTrades: 287,
      rank: 2,
      verified: true,
    },
    {
      id: "3",
      name: "Yield Hunter",
      avatar: undefined,
      roi: 32.5,
      winRate: 69.8,
      followers: 756,
      totalTrades: 198,
      rank: 3,
      verified: false,
    },
    {
      id: "4",
      name: "Smart Trader",
      avatar: undefined,
      roi: 28.9,
      winRate: 67.2,
      followers: 634,
      totalTrades: 245,
      rank: 4,
      verified: true,
    },
    {
      id: "5",
      name: "Alpha Seeker",
      avatar: undefined,
      roi: 25.3,
      winRate: 65.4,
      followers: 521,
      totalTrades: 176,
      rank: 5,
      verified: false,
    },
    {
      id: "6",
      name: "Pro Investor",
      avatar: undefined,
      roi: 22.7,
      winRate: 63.8,
      followers: 445,
      totalTrades: 203,
      rank: 6,
      verified: true,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">
            Smart <span className="gradient-accent-text">Copy Trading</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Follow top traders and automatically copy their strategies. Grow your wealth on autopilot.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border-2 border-border rounded-lg p-6 hover-lift">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-accent/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg ROI</p>
                <p className="text-2xl font-bold text-accent">+32.4%</p>
              </div>
            </div>
          </div>

          <div className="bg-card border-2 border-border rounded-lg p-6 hover-lift">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Copiers</p>
                <p className="text-2xl font-bold">5,234</p>
              </div>
            </div>
          </div>

          <div className="bg-card border-2 border-border rounded-lg p-6 hover-lift">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-success/10 rounded-lg">
                <Award className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Top Traders</p>
                <p className="text-2xl font-bold">127</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search traders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="top" className="mb-8">
          <TabsList className="bg-secondary">
            <TabsTrigger value="top">Top Traders</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="new">New Traders</TabsTrigger>
          </TabsList>

          <TabsContent value="top" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topTraders.map((trader) => (
                <TraderCard key={trader.id} trader={trader} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topTraders.slice(0, 3).map((trader) => (
                <TraderCard key={trader.id} trader={trader} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topTraders.slice(3).map((trader) => (
                <TraderCard key={trader.id} trader={trader} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="bg-gradient-primary text-white rounded-2xl p-8 md:p-12 text-center mt-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Copy Trading?</h2>
          <p className="text-lg mb-6 opacity-90">
            Join thousands of users growing their wealth by following expert traders
          </p>
          <Button variant="secondary" size="lg">
            Connect Wallet
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CopyTrading;
