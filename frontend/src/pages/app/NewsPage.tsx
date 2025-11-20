import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Newspaper, ExternalLink, TrendingUp, Clock } from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: string;
  timestamp: Date;
  url: string;
  sentiment: "positive" | "neutral" | "negative";
}

const mockNews: NewsItem[] = [
  {
    id: "1",
    title: "Hedera Hashgraph Announces Major Partnership with Google Cloud",
    summary:
      "Hedera announces expanded collaboration with Google Cloud to enhance enterprise blockchain adoption...",
    source: "CoinDesk",
    category: "Partnership",
    timestamp: new Date(Date.now() - 3600000),
    url: "#",
    sentiment: "positive",
  },
  {
    id: "2",
    title: "HBAR Price Analysis: Technical Indicators Show Bullish Momentum",
    summary:
      "Technical analysis suggests HBAR is forming a bullish pattern with strong support at $0.095...",
    source: "CryptoSlate",
    category: "Analysis",
    timestamp: new Date(Date.now() - 7200000),
    url: "#",
    sentiment: "positive",
  },
  {
    id: "3",
    title: "SaucerSwap Launches New Liquidity Mining Program",
    summary:
      "The leading Hedera DEX introduces enhanced rewards for liquidity providers...",
    source: "DeFi Pulse",
    category: "DeFi",
    timestamp: new Date(Date.now() - 10800000),
    url: "#",
    sentiment: "positive",
  },
  {
    id: "4",
    title: "Hedera Network Processes Record Transaction Volume",
    summary:
      "The network handled over 5 million transactions in a single day, showcasing scalability...",
    source: "The Block",
    category: "Network",
    timestamp: new Date(Date.now() - 14400000),
    url: "#",
    sentiment: "positive",
  },
];

export const NewsPage: React.FC = () => {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-500/10 text-green-600";
      case "negative":
        return "bg-red-500/10 text-red-600";
      default:
        return "bg-gray-500/10 text-gray-600";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Market News</h1>
          <p className="text-muted-foreground">
            Stay updated with the latest crypto and DeFi news
          </p>
        </div>
        <Button>
          <TrendingUp className="mr-2 h-4 w-4" />
          Trending
        </Button>
      </div>

      {/* Featured News */}
      <Card className="border-2 border-primary">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <Badge className="bg-primary">Featured</Badge>
              <CardTitle className="text-2xl">{mockNews[0].title}</CardTitle>
            </div>
            <Badge className={getSentimentColor(mockNews[0].sentiment)}>
              {mockNews[0].sentiment}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-muted-foreground">{mockNews[0].summary}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="flex items-center">
                <Newspaper className="mr-1 h-4 w-4" />
                {mockNews[0].source}
              </span>
              <span className="flex items-center">
                <Clock className="mr-1 h-4 w-4" />
                {mockNews[0].timestamp.toLocaleTimeString()}
              </span>
              <Badge variant="outline">{mockNews[0].category}</Badge>
            </div>
            <Button variant="outline" size="sm">
              Read More
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* News Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {mockNews.slice(1).map((news) => (
          <Card key={news.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{news.title}</CardTitle>
                <Badge className={getSentimentColor(news.sentiment)}>
                  {news.sentiment}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">{news.summary}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <span className="flex items-center">
                    <Newspaper className="mr-1 h-3 w-3" />
                    {news.source}
                  </span>
                  <span className="flex items-center">
                    <Clock className="mr-1 h-3 w-3" />
                    {news.timestamp.toLocaleTimeString()}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {news.category}
                  </Badge>
                </div>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center">
        <Button variant="outline" size="lg">
          Load More News
        </Button>
      </div>
    </div>
  );
};
