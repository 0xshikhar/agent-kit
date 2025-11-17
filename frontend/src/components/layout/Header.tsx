import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/useHederaWallet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sparkles, Wallet, ChevronDown, Home, Copy, LineChart, FileText, Briefcase, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const NavigationTab = ({ href, children, icon: Icon, isActive = false }) => {
  return (
    <Link
      to={href}
      className={`
        relative group flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
        transition-all duration-200
        ${isActive 
          ? 'text-primary bg-primary/5' 
          : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
        }
      `}
    >
      <Icon className="h-4 w-4" />
      <span>{children}</span>
      {isActive && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full" />
      )}
    </Link>
  );
};

export const Header = () => {
  const {
    isConnected,
    address,
    getShortAddress,
    getNetworkName,
    connectWallet,
    disconnect,
  } = useWallet();

  const [activeTab, setActiveTab] = useState("/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveTab(window.location.pathname);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/alphaHashLogo.png"
              alt="AlphaHash"
              width={40}
              height={40}
              className="transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold gradient-hero">AlphaHash</span>
              <span className="text-xs text-muted-foreground">Smart Copy Trading</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <NavigationTab href="/" icon={Home} isActive={activeTab === "/"}>
              Home
            </NavigationTab>
            <NavigationTab href="/copy-trading" icon={Copy} isActive={activeTab === "/copy-trading"}>
              Copy Trading
            </NavigationTab>
            <NavigationTab href="/strategies" icon={LineChart} isActive={activeTab === "/strategies"}>
              Strategies
            </NavigationTab>
            {isConnected && (
              <NavigationTab href="/portfolio" icon={Briefcase} isActive={activeTab === "/portfolio"}>
                Portfolio
              </NavigationTab>
            )}
            <NavigationTab href="/docs" icon={FileText} isActive={activeTab === "/docs"}>
              Docs
            </NavigationTab>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {!isConnected ? (
              <> 
                <Button onClick={connectWallet} className="bg-primary hover:bg-primary/90">
                <Sparkles className="h-4 w-4" />
                Connect Wallet
            </Button>
              </>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <Wallet className="h-4 w-4" />
                    <span className="hidden sm:inline">{getShortAddress()}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <div className="px-3 py-2">
                    <div className="text-sm font-medium">Connected to {getNetworkName()}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-1 break-all">
                      {address}
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigator.clipboard.writeText(address)}>
                    Copy Address
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={disconnect} className="text-destructive">
                    Disconnect
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-2">
              <NavigationTab href="/" icon={Home} isActive={activeTab === "/"}>
                Home
              </NavigationTab>
              <NavigationTab href="/copy-trading" icon={Copy} isActive={activeTab === "/copy-trading"}>
                Copy Trading
              </NavigationTab>
              <NavigationTab href="/strategies" icon={LineChart} isActive={activeTab === "/strategies"}>
                Strategies
              </NavigationTab>
              {isConnected && (
                <NavigationTab href="/portfolio" icon={Briefcase} isActive={activeTab === "/portfolio"}>
                  Portfolio
                </NavigationTab>
              )}
              <NavigationTab href="/docs" icon={FileText} isActive={activeTab === "/docs"}>
                Docs
              </NavigationTab>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};