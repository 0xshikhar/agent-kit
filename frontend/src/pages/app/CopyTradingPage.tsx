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
import { Slider } from "@/components/ui/slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  TrendingUp,
  Shield,
  Copy,
  Star,
  Search,
  Settings,
  CheckCircle,
  Activity,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Trader {
  id: string;
  username: string;
  rank: number;
  roi: number;
  winRate: number;
  totalTrades: number;
  followers: number;
  verified: boolean;
  riskLevel: "low" | "medium" | "high";
  tradingStyle: string;
  isFollowing: boolean;
}

const mockTraders: Trader[] = [
  {
    id: "1",
    username: "CryptoMaster",
    rank: 1,
    roi: 45.8,
    winRate: 78.5,
    totalTrades: 342,
    followers: 1250,
    verified: true,
    riskLevel: "medium",
    tradingStyle: "Swing Trading",
    isFollowing: false,
  },
  {
    id: "2",
    username: "DeFiWhale",
    rank: 2,
    roi: 38.2,
    winRate: 82.1,
    totalTrades: 198,
    followers: 890,
    verified: true,
    riskLevel: "low",
    tradingStyle: "Conservative",
    isFollowing: true,
  },
  {
    id: "3",
    username: "MomentumTrader",
    rank: 3,
    roi: 52.4,
    winRate: 71.3,
    totalTrades: 567,
    followers: 2100,
    verified: true,
    riskLevel: "high",
    tradingStyle: "Day Trading",
    isFollowing: false,
  },
];

export const CopyTradingPage: React.FC = () => {
  const [traders, setTraders] = useState(mockTraders);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrader, setSelectedTrader] = useState<Trader | null>(null);
  const [copyConfig, setCopyConfig] = useState({
    allocation: 100,
    copyRatio: 50,
    maxPosition: 20,
    stopLoss: 10,
    autoCopy: true,
  });

  const handleFollowTrader = (traderId: string) => {
    setTraders((prev) =>
      prev.map((trader) =>
        trader.id === traderId
          ? { ...trader, isFollowing: !trader.isFollowing }
          : trader
      )
    );
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-500/10 text-green-600";
      case "medium":
        return "bg-yellow-500/10 text-yellow-600";
      case "high":
        return "bg-red-500/10 text-red-600";
      default:
        return "bg-gray-500/10 text-gray-600";
    }
  };

  const filteredTraders = traders.filter((trader) =>
    trader.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Copy Trading</h1>
          <p className="text-muted-foreground">
            Follow expert traders and automatically copy their strategies
          </p>
        </div>
        <Button variant="outline">
          <Settings className="mr-2 h-4 w-4" />
          My Settings
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Following</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {traders.filter((t) => t.isFollowing).length}
            </div>
            <p className="text-xs text-muted-foreground">Active traders</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Copied</CardTitle>
            <Copy className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">Trades this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Copy Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">+$234.50</div>
            <p className="text-xs text-muted-foreground">+12.4% return</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85.2%</div>
            <p className="text-xs text-muted-foreground">Copied trades</p>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search traders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Traders</TabsTrigger>
            <TabsTrigger value="following">Following</TabsTrigger>
            <TabsTrigger value="verified">Verified</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Traders List */}
      <Card>
        <CardHeader>
          <CardTitle>Top Traders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Trader</TableHead>
                <TableHead>ROI</TableHead>
                <TableHead>Win Rate</TableHead>
                <TableHead>Trades</TableHead>
                <TableHead>Followers</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Style</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTraders.map((trader) => (
                <TableRow key={trader.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">#{trader.rank}</Badge>
                      {trader.rank <= 3 && (
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                          {trader.username.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{trader.username}</span>
                          {trader.verified && (
                            <Shield className="h-4 w-4 text-blue-500" />
                          )}
                        </div>
                        {trader.isFollowing && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            <Activity className="mr-1 h-3 w-3" />
                            Following
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium text-green-500">
                      +{trader.roi}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{trader.winRate}%</span>
                  </TableCell>
                  <TableCell>{trader.totalTrades}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{trader.followers}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRiskColor(trader.riskLevel)}>
                      {trader.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {trader.tradingStyle}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant={trader.isFollowing ? "outline" : "default"}
                          size="sm"
                          onClick={() => setSelectedTrader(trader)}
                        >
                          {trader.isFollowing ? (
                            <>
                              <Settings className="mr-2 h-4 w-4" />
                              Settings
                            </>
                          ) : (
                            <>
                              <Copy className="mr-2 h-4 w-4" />
                              Copy
                            </>
                          )}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>
                            {trader.isFollowing ? "Copy Settings" : "Start Copying"} -{" "}
                            {trader.username}
                          </DialogTitle>
                          <DialogDescription>
                            Configure how you want to copy this trader's strategies
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                          {/* Trader Stats */}
                          <div className="grid grid-cols-3 gap-4 rounded-lg bg-muted p-4">
                            <div className="text-center">
                              <p className="text-sm text-muted-foreground">ROI</p>
                              <p className="text-xl font-bold text-green-500">
                                +{trader.roi}%
                              </p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-muted-foreground">Win Rate</p>
                              <p className="text-xl font-bold">{trader.winRate}%</p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-muted-foreground">Trades</p>
                              <p className="text-xl font-bold">{trader.totalTrades}</p>
                            </div>
                          </div>

                          {/* Configuration */}
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label>Allocation Amount (HBAR)</Label>
                              <Input
                                type="number"
                                value={copyConfig.allocation}
                                onChange={(e) =>
                                  setCopyConfig({
                                    ...copyConfig,
                                    allocation: parseInt(e.target.value),
                                  })
                                }
                              />
                              <p className="text-xs text-muted-foreground">
                                Total HBAR to allocate for copying this trader
                              </p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <Label>Copy Ratio</Label>
                                <span className="text-sm font-medium">
                                  {copyConfig.copyRatio}%
                                </span>
                              </div>
                              <Slider
                                value={[copyConfig.copyRatio]}
                                onValueChange={(v) =>
                                  setCopyConfig({ ...copyConfig, copyRatio: v[0] })
                                }
                                max={100}
                                step={5}
                              />
                              <p className="text-xs text-muted-foreground">
                                Percentage of trader's position size to copy
                              </p>
                            </div>

                            <div className="space-y-2">
                              <Label>Max Position Size (HBAR)</Label>
                              <Input
                                type="number"
                                value={copyConfig.maxPosition}
                                onChange={(e) =>
                                  setCopyConfig({
                                    ...copyConfig,
                                    maxPosition: parseInt(e.target.value),
                                  })
                                }
                              />
                              <p className="text-xs text-muted-foreground">
                                Maximum HBAR per single trade
                              </p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <Label>Stop Loss</Label>
                                <span className="text-sm font-medium">
                                  {copyConfig.stopLoss}%
                                </span>
                              </div>
                              <Slider
                                value={[copyConfig.stopLoss]}
                                onValueChange={(v) =>
                                  setCopyConfig({ ...copyConfig, stopLoss: v[0] })
                                }
                                max={50}
                                step={1}
                              />
                              <p className="text-xs text-muted-foreground">
                                Auto-close position if loss exceeds this percentage
                              </p>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-4">
                              <div>
                                <Label>Auto Copy</Label>
                                <p className="text-xs text-muted-foreground">
                                  Automatically copy all trades from this trader
                                </p>
                              </div>
                              <Button
                                variant={copyConfig.autoCopy ? "default" : "outline"}
                                size="sm"
                                onClick={() =>
                                  setCopyConfig({
                                    ...copyConfig,
                                    autoCopy: !copyConfig.autoCopy,
                                  })
                                }
                              >
                                {copyConfig.autoCopy ? "Enabled" : "Disabled"}
                              </Button>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <Button
                              className="flex-1"
                              onClick={() => handleFollowTrader(trader.id)}
                            >
                              {trader.isFollowing ? "Update Settings" : "Start Copying"}
                            </Button>
                            {trader.isFollowing && (
                              <Button
                                variant="destructive"
                                onClick={() => handleFollowTrader(trader.id)}
                              >
                                Stop Copying
                              </Button>
                            )}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* My Copy Trades */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Copy Trades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                      CM
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Copied from CryptoMaster</p>
                    <p className="text-sm text-muted-foreground">
                      10 HBAR → 1.2 USDC
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-green-500/10 text-green-600">
                    +$2.40 (+12%)
                  </Badge>
                  <p className="mt-1 text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
