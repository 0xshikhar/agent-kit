import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import {
  TrendingUp,
  TrendingDown,
  Zap,
  DollarSign,
  Activity,
  ArrowUpDown,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface OrderBookEntry {
  price: number;
  amount: number;
  total: number;
}

const mockPriceData = Array.from({ length: 20 }, (_, i) => ({
  time: `${i}:00`,
  price: 0.095 + Math.random() * 0.01,
}));

const mockBuyOrders: OrderBookEntry[] = [
  { price: 0.098, amount: 100, total: 9.8 },
  { price: 0.097, amount: 250, total: 24.25 },
  { price: 0.096, amount: 500, total: 48 },
  { price: 0.095, amount: 1000, total: 95 },
];

const mockSellOrders: OrderBookEntry[] = [
  { price: 0.102, amount: 100, total: 10.2 },
  { price: 0.103, amount: 250, total: 25.75 },
  { price: 0.104, amount: 500, total: 52 },
  { price: 0.105, amount: 1000, total: 105 },
];

export const LiveTradingPage: React.FC = () => {
  const [orderType, setOrderType] = useState<"market" | "limit">("limit");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [slippage, setSlippage] = useState([2]);
  const [currentPrice, setCurrentPrice] = useState(0.1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice((prev) => prev + (Math.random() - 0.5) * 0.001);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateOrder = () => {
    console.log("Creating order:", { orderType, side, amount, price, slippage });
  };

  return (
    <div className="grid h-full grid-cols-1 gap-4 p-6 lg:grid-cols-3">
      {/* Left Column - Chart & Order Book */}
      <div className="space-y-4 lg:col-span-2">
        {/* Price Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-2xl font-bold">HBAR/USDC</h2>
                  <Badge className="bg-green-500">
                    <Activity className="mr-1 h-3 w-3" />
                    Live
                  </Badge>
                </div>
                <div className="mt-2 flex items-center space-x-4">
                  <span className="text-3xl font-bold">
                    ${currentPrice.toFixed(4)}
                  </span>
                  <div className="flex items-center space-x-1 text-green-500">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">+2.4%</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">24h Volume</div>
                <div className="text-xl font-bold">$1.2M</div>
                <div className="text-sm text-muted-foreground">
                  High: $0.1050 | Low: $0.0950
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Price Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockPriceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis domain={[0.09, 0.11]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Order Book */}
        <Card>
          <CardHeader>
            <CardTitle>Order Book</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {/* Buy Orders */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-green-500">
                  Buy Orders
                </h3>
                <div className="space-y-1">
                  {mockBuyOrders.map((order, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between rounded bg-green-500/10 p-2 text-sm"
                    >
                      <span className="font-medium text-green-500">
                        ${order.price.toFixed(3)}
                      </span>
                      <span className="text-muted-foreground">
                        {order.amount} HBAR
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sell Orders */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-red-500">
                  Sell Orders
                </h3>
                <div className="space-y-1">
                  {mockSellOrders.map((order, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between rounded bg-red-500/10 p-2 text-sm"
                    >
                      <span className="font-medium text-red-500">
                        ${order.price.toFixed(3)}
                      </span>
                      <span className="text-muted-foreground">
                        {order.amount} HBAR
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Trading Panel */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Create Order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Order Type */}
            <Tabs value={orderType} onValueChange={(v) => setOrderType(v as "market" | "limit")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="limit">Limit</TabsTrigger>
                <TabsTrigger value="market">Market</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Buy/Sell Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={side === "buy" ? "default" : "outline"}
                className={side === "buy" ? "bg-green-500 hover:bg-green-600" : ""}
                onClick={() => setSide("buy")}
              >
                Buy
              </Button>
              <Button
                variant={side === "sell" ? "default" : "outline"}
                className={side === "sell" ? "bg-red-500 hover:bg-red-600" : ""}
                onClick={() => setSide("sell")}
              >
                Sell
              </Button>
            </div>

            {/* Amount Input */}
            <div className="space-y-2">
              <Label>Amount (HBAR)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <div className="flex gap-2">
                {[25, 50, 75, 100].map((percent) => (
                  <Button
                    key={percent}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setAmount(String(percent))}
                  >
                    {percent}%
                  </Button>
                ))}
              </div>
            </div>

            {/* Price Input (for limit orders) */}
            {orderType === "limit" && (
              <div className="space-y-2">
                <Label>Price (USDC)</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            )}

            {/* Slippage */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Slippage Tolerance</Label>
                <span className="text-sm font-medium">{slippage[0]}%</span>
              </div>
              <Slider
                value={slippage}
                onValueChange={setSlippage}
                max={10}
                step={0.5}
              />
            </div>

            {/* Order Summary */}
            <div className="rounded-lg bg-muted p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Order Type</span>
                <span className="font-medium capitalize">{orderType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Side</span>
                <span className="font-medium capitalize">{side}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Total</span>
                <span className="font-medium">
                  {amount && price
                    ? `${(parseFloat(amount) * parseFloat(price)).toFixed(2)} USDC`
                    : "0.00 USDC"}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              className="w-full"
              size="lg"
              onClick={handleCreateOrder}
              disabled={!amount || (orderType === "limit" && !price)}
            >
              <Zap className="mr-2 h-4 w-4" />
              Place {side === "buy" ? "Buy" : "Sell"} Order
            </Button>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Your Balance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">HBAR</span>
              <span className="font-medium">1,234.56</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">USDC</span>
              <span className="font-medium">567.89</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">SAUCE</span>
              <span className="font-medium">890.12</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
