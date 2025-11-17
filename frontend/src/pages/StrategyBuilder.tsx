import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Play, Save, Settings, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const StrategyBuilder = () => {
  const [strategyName, setStrategyName] = useState("");
  const [riskLevel, setRiskLevel] = useState(50);
  const [autoRebalance, setAutoRebalance] = useState(true);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/strategies">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Strategy Builder</h1>
              <p className="text-muted-foreground">Create your custom trading strategy</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Save className="h-4 w-4" />
              Save Draft
            </Button>
            <Button variant="default">
              <Play className="h-4 w-4" />
              Backtest
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configuration Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Basic Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="strategy-name">Strategy Name</Label>
                  <Input
                    id="strategy-name"
                    placeholder="My Custom Strategy"
                    value={strategyName}
                    onChange={(e) => setStrategyName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="strategy-type">Strategy Type</Label>
                  <Select>
                    <SelectTrigger id="strategy-type">
                      <SelectValue placeholder="Select strategy type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yield">Yield Farming</SelectItem>
                      <SelectItem value="momentum">Momentum Trading</SelectItem>
                      <SelectItem value="arbitrage">Arbitrage</SelectItem>
                      <SelectItem value="liquidity">Liquidity Mining</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeframe">Timeframe</Label>
                  <Select>
                    <SelectTrigger id="timeframe">
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="intraday">Intraday</SelectItem>
                      <SelectItem value="short">Short-term (1-7 days)</SelectItem>
                      <SelectItem value="medium">Medium-term (1-4 weeks)</SelectItem>
                      <SelectItem value="long">Long-term (1+ months)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Entry Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Indicator</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select indicator" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rsi">RSI (Relative Strength Index)</SelectItem>
                      <SelectItem value="macd">MACD</SelectItem>
                      <SelectItem value="ma">Moving Average</SelectItem>
                      <SelectItem value="volume">Volume</SelectItem>
                      <SelectItem value="apy">APY Threshold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Condition</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="above">Above</SelectItem>
                        <SelectItem value="below">Below</SelectItem>
                        <SelectItem value="crosses">Crosses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Value</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  + Add Condition
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Exit Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="take-profit">Take Profit (%)</Label>
                    <Input id="take-profit" type="number" placeholder="15" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stop-loss">Stop Loss (%)</Label>
                    <Input id="stop-loss" type="number" placeholder="5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="trailing-stop">Trailing Stop (%)</Label>
                  <Input id="trailing-stop" type="number" placeholder="3" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Position Sizing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Max Position Size (% of portfolio)</Label>
                  <div className="flex items-center gap-4">
                    <Slider defaultValue={[25]} max={100} step={5} className="flex-1" />
                    <span className="text-sm font-medium w-12 text-right">25%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Max Concurrent Positions</Label>
                  <Input type="number" placeholder="5" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Settings & Preview Panel */}
          <div className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Risk Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Risk Level</Label>
                    <span className="text-sm font-medium">{riskLevel}%</span>
                  </div>
                  <Slider
                    value={[riskLevel]}
                    onValueChange={(value) => setRiskLevel(value[0])}
                    max={100}
                    step={1}
                  />
                  <p className="text-xs text-muted-foreground">
                    {riskLevel < 33 ? "Conservative" : riskLevel < 66 ? "Moderate" : "Aggressive"}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-rebalance">Auto Rebalance</Label>
                  <Switch
                    id="auto-rebalance"
                    checked={autoRebalance}
                    onCheckedChange={setAutoRebalance}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Max Drawdown (%)</Label>
                  <Input type="number" placeholder="20" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 bg-gradient-accent text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Backtest Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Expected ROI</span>
                  <span className="text-lg font-bold">+24.5%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Win Rate</span>
                  <span className="text-lg font-bold">68.3%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Max Drawdown</span>
                  <span className="text-lg font-bold">-12.8%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Sharpe Ratio</span>
                  <span className="text-lg font-bold">1.85</span>
                </div>
                <Button variant="secondary" className="w-full mt-4">
                  Run Full Backtest
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Deployment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Initial Capital</Label>
                  <Input type="number" placeholder="1000" />
                </div>
                <Button variant="default" className="w-full" size="lg">
                  Deploy Strategy
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Your strategy will start executing automatically
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StrategyBuilder;
