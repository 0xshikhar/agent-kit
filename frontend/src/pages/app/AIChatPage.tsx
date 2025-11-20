import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, TrendingUp, Zap, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  metadata?: {
    action?: string;
    status?: "pending" | "success" | "error";
  };
}

const quickActions = [
  {
    icon: <TrendingUp className="h-4 w-4" />,
    label: "Check Balance",
    prompt: "Show my HBAR and token balances",
  },
  {
    icon: <Zap className="h-4 w-4" />,
    label: "Create Swap Order",
    prompt: "Create a swap order for 10 HBAR to USDC at 0.1",
  },
  {
    icon: <DollarSign className="h-4 w-4" />,
    label: "Best Strategy",
    prompt: "What's the best staking strategy for me?",
  },
  {
    icon: <Sparkles className="h-4 w-4" />,
    label: "Monitor Orders",
    prompt: "Show all my active orders",
  },
];

export const AIChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "system",
      content:
        "Welcome to AlphaHash AI! I'm your professional DeFi assistant specialized in AutoSwap limit orders on Hedera. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3001/api/agent/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || "I'm processing your request...",
        timestamp: new Date(),
        metadata: data.metadata,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
        metadata: { status: "error" },
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b bg-background p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">AI Strategy Generator</h1>
            <p className="text-sm text-muted-foreground">
              Powered by OpenAI GPT-4 • Connected
            </p>
          </div>
          <Badge className="bg-green-500">
            <div className="mr-2 h-2 w-2 rounded-full bg-white" />
            AI Agent Ready
          </Badge>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border-b bg-muted/30 p-4">
        <h3 className="mb-3 text-sm font-semibold">Quick Actions:</h3>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {quickActions.map((action, idx) => (
            <Button
              key={idx}
              variant="outline"
              className="justify-start space-x-2"
              onClick={() => handleQuickAction(action.prompt)}
            >
              {action.icon}
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollRef} className="flex-1 p-6">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <Card
                className={cn(
                  "max-w-[80%]",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : message.role === "system"
                    ? "bg-muted"
                    : "bg-card"
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-2">
                    {message.role === "assistant" && (
                      <Sparkles className="mt-1 h-4 w-4 text-purple-500" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm whitespace-pre-wrap">
                        {message.content}
                      </p>
                      {message.metadata?.status && (
                        <Badge
                          variant="outline"
                          className="mt-2"
                          style={{
                            backgroundColor:
                              message.metadata.status === "success"
                                ? "rgba(34, 197, 94, 0.1)"
                                : message.metadata.status === "error"
                                ? "rgba(239, 68, 68, 0.1)"
                                : "rgba(59, 130, 246, 0.1)",
                          }}
                        >
                          {message.metadata.status}
                        </Badge>
                      )}
                      <p className="mt-2 text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <Card className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="h-4 w-4 animate-pulse text-purple-500" />
                    <p className="text-sm text-muted-foreground">
                      AlphaHash AI is thinking...
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t bg-background p-4">
        <div className="flex space-x-2">
          <Input
            placeholder="Describe the trading strategy you want me to create..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            disabled={isLoading}
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Example: "Swap 10 HBAR for USDC at 0.1" or "Show my token balances"
        </p>
      </div>
    </div>
  );
};
