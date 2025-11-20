import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TrendingUp, TrendingDown, Star, Search, Plus } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: string;
  marketCap: string;
  sparklineData: { value: number }[];
  isWatching: boolean;
}

const mockTokens: Token[] = [
  {
    id: "1",
    symbol: "HBAR",
    name: "Hedera",
    price: 0.1,
    change24h: 5.2,
    volume24h: "$1.2M",
    marketCap: "$3.5B",
    sparklineData: Array.from({ length: 10 }, (_, i) => ({ value: 0.095 + Math.random() * 0.01 })),
    isWatching: true,
  },
  {
    id: "2",
    symbol: "USDC",
    name: "USD Coin",
    price: 1.0,
    change24h: 0.1,
    volume24h: "$5.6M",
    marketCap: "$25B",
    sparklineData: Array.from({ length: 10 }, (_, i) => ({ value: 0.99 + Math.random() * 0.02 })),
    isWatching: true,
  },
  {
    id: "3",
    symbol: "SAUCE",
    name: "SaucerSwap",
    price: 0.05,
    change24h: -2.3,
    volume24h: "$450K",
    marketCap: "$12M",
    sparklineData: Array.from({ length: 10 }, (_, i) => ({ value: 0.048 + Math.random() * 0.004 })),
    isWatching: false,
  },
];

export const TokenTrackingPage: React.FC = () => {
  const [tokens, setTokens] = useState(mockTokens);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleWatchlist = (tokenId: string) => {
    setTokens((prev) =>
      prev.map((token) =>
        token.id === tokenId ? { ...token, isWatching: !token.isWatching } : token
      )
    );
  };

  const filteredTokens = tokens.filter(
    (token) =>
      token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Token Tracking</h1>
          <p className="text-muted-foreground">
            Monitor and track your favorite tokens
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Token
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tokens..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Watchlist Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Watching</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tokens.filter((t) => t.isWatching).length}
            </div>
            <p className="text-xs text-muted-foreground">Tokens in watchlist</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Change</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">+3.2%</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$7.25M</div>
            <p className="text-xs text-muted-foreground">Combined 24h volume</p>
          </CardContent>
        </Card>
      </div>

      {/* Tokens Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Tokens</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Token</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>24h Change</TableHead>
                <TableHead>24h Volume</TableHead>
                <TableHead>Market Cap</TableHead>
                <TableHead>Last 7 Days</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTokens.map((token) => (
                <TableRow key={token.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500">
                        <span className="text-sm font-bold text-white">
                          {token.symbol.slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{token.symbol}</div>
                        <div className="text-sm text-muted-foreground">
                          {token.name}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    ${token.price.toFixed(4)}
                  </TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center space-x-1 ${
                        token.change24h >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {token.change24h >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span className="font-medium">
                        {Math.abs(token.change24h).toFixed(2)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{token.volume24h}</TableCell>
                  <TableCell>{token.marketCap}</TableCell>
                  <TableCell>
                    <ResponsiveContainer width={100} height={40}>
                      <LineChart data={token.sparklineData}>
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={token.change24h >= 0 ? "#22c55e" : "#ef4444"}
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant={token.isWatching ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleWatchlist(token.id)}
                    >
                      <Star
                        className={`h-4 w-4 ${
                          token.isWatching ? "fill-current" : ""
                        }`}
                      />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
