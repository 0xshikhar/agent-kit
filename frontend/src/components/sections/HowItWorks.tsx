import { Badge } from "@/components/ui/badge";
import { Wallet, Copy, LineChart, Sparkles, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Wallet,
    title: "Connect Wallet",
    description: "Link your Hedera wallet securely in seconds. Your keys, your control.",
    step: "01",
    color: "primary"
  },
  {
    icon: Copy,
    title: "Choose Strategy",
    description: "Browse top traders or create custom strategies tailored to your goals.",
    step: "02",
    color: "accent"
  },
  {
    icon: LineChart,
    title: "Start Trading",
    description: "Let AI execute trades automatically while you track performance in real-time.",
    step: "03",
    color: "success"
  },
  {
    icon: Sparkles,
    title: "Earn Rewards",
    description: "Watch your portfolio grow with optimized strategies and smart rebalancing.",
    step: "04",
    color: "primary"
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 opacity-50">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">
            How It Works
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Start Trading in <span className="gradient-hero">4 Simple Steps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started with copy trading and automated strategies in minutes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const colorClasses = {
              primary: "from-primary/10 to-primary/5 text-primary",
              accent: "from-accent/10 to-accent/5 text-accent",
              success: "from-success/10 to-success/5 text-success"
            };
            
            return (
              <div key={index} className="relative group animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-border to-transparent -z-10" />
                )}
                
                <div className="bg-card border-2 border-border rounded-2xl p-6 hover-lift relative overflow-hidden">
                  {/* Step Number Background */}
                  <div className="absolute top-4 right-4 text-7xl font-bold text-muted-foreground/5">
                    {step.step}
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses[step.color]} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2 relative z-10">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold">{step.title}</h3>
                      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};