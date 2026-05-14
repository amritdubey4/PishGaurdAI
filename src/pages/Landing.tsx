import { Shield, Zap, Lock, BarChart3, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

const features = [
  {
    icon: Shield,
    title: "URL Phishing Detection",
    description: "Analyze URLs for phishing indicators including domain similarity, SSL issues, and known threat databases.",
  },
  {
    icon: Lock,
    title: "Email Scanner",
    description: "Detect sender spoofing, suspicious links, urgent language patterns, and malicious attachments.",
  },
  {
    icon: Zap,
    title: "AI Analysis Engine",
    description: "Advanced NLP and machine learning models evaluate content against known phishing attack patterns.",
  },
  {
    icon: BarChart3,
    title: "Threat Intelligence",
    description: "Real-time dashboards with scan statistics, threat trends, and top phishing domains.",
  },
];

const plans = [
  { name: "Free", price: "$0", scans: "50 scans/month", features: ["Basic URL scanning", "Email analysis", "Threat dashboard"] },
  { name: "Pro", price: "$19", scans: "2,000 scans/month", features: ["Advanced analysis", "API access", "Export reports", "Priority support"], popular: true },
  { name: "Enterprise", price: "$79", scans: "Unlimited scans", features: ["Team dashboard", "Custom integrations", "Dedicated support", "SLA guarantee"] },
];

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background mesh-gradient">
      {/* Nav */}
      <nav className="glass sticky top-0 z-50 border-b-0">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
              <Shield className="h-4.5 w-4.5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground tracking-tight">
              Phish<span className="text-gradient">Guard</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle className="text-muted-foreground hover:text-foreground" />
            <Button variant="ghost" onClick={() => navigate("/login")} className="text-muted-foreground hover:text-foreground">
              Log In
            </Button>
            <Button onClick={() => navigate("/login")} className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-lg rounded-xl">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-6 pt-28 pb-24 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-subtle text-sm mb-8 text-foreground/80">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI-Powered Phishing Protection
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-foreground tracking-tight">
            Detect Phishing
            <br />
            <span className="text-gradient">Before It Strikes</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            PhishGuard AI uses advanced machine learning to analyze URLs, emails, and messages for phishing threats in real-time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-lg glow-primary text-base px-8 h-13 rounded-xl"
            >
              Start Scanning Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/login")}
              className="border-border text-foreground hover:bg-secondary h-13 text-base rounded-xl"
            >
              Try URL Scanner
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-14 text-foreground tracking-tight">
          Comprehensive <span className="text-gradient">Threat Detection</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 hover:scale-[1.02] transition-transform duration-300 group"
            >
              <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:bg-primary/15 transition-colors">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-14 text-foreground tracking-tight">
          Simple <span className="text-gradient">Pricing</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-6 relative ${plan.popular ? "ring-2 ring-primary/40 glow-primary" : ""}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-lg">
                  Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
              <div className="mt-3 mb-1">
                <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
                {plan.price !== "$0" && <span className="text-muted-foreground">/mo</span>}
              </div>
              <p className="text-sm text-muted-foreground mb-6">{plan.scans}</p>
              <ul className="space-y-2.5 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle className="h-3.5 w-3.5 text-success flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full rounded-xl ${plan.popular ? "bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-lg" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                onClick={() => navigate("/login")}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          © 2026 PhishGuard AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
