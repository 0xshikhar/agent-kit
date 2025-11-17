import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Sparkles, Copy, LineChart, Users, Target, Zap, Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in">
            <Badge variant="outline" className="w-fit border-primary/20 bg-primary/5 text-primary">
              <Sparkles className="h-3 w-3 mr-1" />
              Powered by AI on Hedera
            </Badge>

            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                Smart Copy Trading,
                <br />
                <span className="gradient-hero">Grow Your Wealth</span>
                <br />
                on Autopilot!
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                Follow expert traders, build custom strategies, and let AI optimize your DeFi portfolio for maximum returns.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="xl" className="shadow-lg shadow-primary/25 hover-glow" asChild>
                <Link to="/copy-trading">
                  <Copy className="h-5 w-5" />
                  Start Copy Trading
                  <ArrowRight className="h-5 w-5 ml-1" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/strategies">
                  <LineChart className="h-5 w-5" />
                  Build Strategy
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background" />
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-semibold">5,234+</p>
                  <p className="text-muted-foreground">Active Users</p>
                </div>
              </div>
              <div className="text-sm">
                <p className="font-semibold text-success">+32.4% Avg ROI</p>
                <p className="text-muted-foreground">Last 30 days</p>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative animate-slide-up">
            {/* Main Card */}
            <div className="relative bg-card border-2 border-border rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-transparent p-6 border-b border-border">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-primary to-primary/80 rounded-xl shadow-lg">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">AI Recommendation</p>
                      <p className="font-bold text-sm">Top Trader Detected</p>
                    </div>
                  </div>
                  <Badge variant="default" className="bg-success hover:bg-success">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +45.8%
                  </Badge>
                </div>

                {/* Trader Info */}
                <div className="bg-card rounded-xl p-4 border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                      CM
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold">CryptoMaster</p>
                        <Badge variant="outline" className="h-5 px-1.5 border-primary/20 bg-primary/5">
                          <Shield className="h-3 w-3 text-primary" />
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Rank #1 • 1,250 followers</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-secondary rounded-lg p-2.5 text-center">
                      <p className="text-xs text-muted-foreground mb-0.5">ROI</p>
                      <p className="font-bold text-success text-sm">+45.8%</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-2.5 text-center">
                      <p className="text-xs text-muted-foreground mb-0.5">Win Rate</p>
                      <p className="font-bold text-sm">78.5%</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-2.5 text-center">
                      <p className="text-xs text-muted-foreground mb-0.5">Trades</p>
                      <p className="font-bold text-sm">342</p>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="flex-1 shadow-md">
                      <Copy className="h-3.5 w-3.5" />
                      Copy Trader
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      View Profile
                    </Button>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs">
                    <Users className="h-3.5 w-3.5" />
                    <span>Total Copiers</span>
                  </div>
                  <p className="text-2xl font-bold">1,250</p>
                  <p className="text-xs text-success">+12% this week</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs">
                    <Target className="h-3.5 w-3.5" />
                    <span>Success Rate</span>
                  </div>
                  <p className="text-2xl font-bold">78.5%</p>
                  <p className="text-xs text-muted-foreground">342 trades</p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-success to-accent text-white p-4 rounded-2xl shadow-xl animate-float">
              <Zap className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-primary to-primary/80 text-white p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
              <Shield className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <div className="bg-card border-2 border-border rounded-xl p-6 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Total Portfolio Value</p>
            </div>
            <p className="text-3xl font-bold">$125,420.50</p>
            <div className="flex items-center gap-1 text-success text-sm mt-2">
              <TrendingUp className="h-4 w-4" />
              <span>+8.3% (24h)</span>
            </div>
          </div>

          <div className="bg-card border-2 border-border rounded-xl p-6 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Target className="h-5 w-5 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Active Positions</p>
            </div>
            <p className="text-3xl font-bold">12</p>
            <p className="text-sm text-muted-foreground mt-2">Across 8 protocols</p>
          </div>

          <div className="bg-card border-2 border-border rounded-xl p-6 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Zap className="h-5 w-5 text-success" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Avg APY</p>
            </div>
            <p className="text-3xl font-bold text-success">16.7%</p>
            <p className="text-sm text-muted-foreground mt-2">Risk-adjusted</p>
          </div>

          <div className="bg-card border-2 border-border rounded-xl p-6 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">24h Earnings</p>
            </div>
            <p className="text-3xl font-bold">$47.82</p>
            <div className="flex items-center gap-1 text-success text-sm mt-2">
              <TrendingUp className="h-4 w-4" />
              <span>+12.4%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
