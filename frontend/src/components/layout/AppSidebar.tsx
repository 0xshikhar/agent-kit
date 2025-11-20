import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  MessageSquare,
  History,
  Newspaper,
  Lightbulb,
  TrendingUp,
  BarChart3,
  Users,
  Wallet,
  Target,
  Zap,
  Settings,
  BookOpen,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  section?: string;
}

const navigationItems: NavItem[] = [
  {
    title: "AI Chat",
    href: "/app/chat",
    icon: <MessageSquare className="h-4 w-4" />,
    section: "NAVIGATION",
  },
  {
    title: "History",
    href: "/app/history",
    icon: <History className="h-4 w-4" />,
    section: "NAVIGATION",
  },
  {
    title: "News",
    href: "/app/news",
    icon: <Newspaper className="h-4 w-4" />,
    section: "NAVIGATION",
  },
  {
    title: "Insights",
    href: "/app/insights",
    icon: <Lightbulb className="h-4 w-4" />,
    section: "NAVIGATION",
  },
  {
    title: "Token Tracking",
    href: "/app/token-tracking",
    icon: <Target className="h-4 w-4" />,
    section: "TRADING",
  },
  {
    title: "Live Trading",
    href: "/app/live-trading",
    icon: <Zap className="h-4 w-4" />,
    badge: "Live",
    section: "TRADING",
  },
  {
    title: "Copy Trading",
    href: "/app/copy-trading",
    icon: <Users className="h-4 w-4" />,
    section: "TRADING",
  },
  {
    title: "Strategies",
    href: "/app/strategies",
    icon: <TrendingUp className="h-4 w-4" />,
    section: "PORTFOLIO",
  },
  {
    title: "Portfolio",
    href: "/app/portfolio",
    icon: <Wallet className="h-4 w-4" />,
    section: "PORTFOLIO",
  },
  {
    title: "Analytics",
    href: "/app/analytics",
    icon: <BarChart3 className="h-4 w-4" />,
    section: "PORTFOLIO",
  },
  {
    title: "Docs",
    href: "/docs",
    icon: <BookOpen className="h-4 w-4" />,
    section: "RESOURCES",
  },
];

export const AppSidebar: React.FC = () => {
  const location = useLocation();

  const groupedItems = navigationItems.reduce((acc, item) => {
    const section = item.section || "OTHER";
    if (!acc[section]) {
      acc[section] = [];
    }
    acc[section].push(item);
    return acc;
  }, {} as Record<string, NavItem[]>);

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-background">
      {/* Logo Section */}
      <div className="flex h-16 items-center border-b px-6">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg">
            <img src="/alphaHashLogo.png" alt="Logo" width={35} height={35} />  
          </div>
          <span className="text-lg font-bold">AlphaHash</span>
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        {Object.entries(groupedItems).map(([section, items], idx) => (
          <div key={section} className="mb-4">
            {idx > 0 && <Separator className="my-4" />}
            <h4 className="mb-2 px-3 text-xs font-semibold text-muted-foreground">
              {section}
            </h4>
            <nav className="space-y-1">
              {items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge
                        variant={isActive ? "secondary" : "outline"}
                        className="ml-auto text-xs"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </ScrollArea>

      {/* Account Status */}
      <div className="border-t p-4">
        <div className="flex items-center space-x-3 rounded-lg bg-muted p-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500">
            <div className="h-2 w-2 rounded-full bg-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">System Online</p>
            <p className="text-xs text-muted-foreground">AI Agent Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};
