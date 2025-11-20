import React from "react";
import { Bell, Settings, User, Sparkles, Wallet, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useWallet } from "@/hooks/useHederaWallet";

export const AppTopBar: React.FC = () => {
  const {
      isConnected,
      address,
      getShortAddress,
      getNetworkName,
      connectWallet,
      disconnect,
    } = useWallet();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="flex h-16 items-center justify-between border-b bg-background px-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-green-500/10 text-green-600">
            <div className="mr-1 h-2 w-2 rounded-full bg-green-600" />
            Testnet
          </Badge>
          <Badge variant="outline" className="bg-blue-500/10 text-blue-600">
            AI Powered
          </Badge>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="p-4 text-sm text-muted-foreground">
              No new notifications
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Settings */}
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>

        {/* User Account */}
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

          </div>
      </div>
    </div>
  );
};
