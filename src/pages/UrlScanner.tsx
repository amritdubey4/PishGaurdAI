import { useState } from "react";
import { Search, Shield, Globe, Lock, Clock, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardLayout from "@/components/DashboardLayout";
import RiskGauge from "@/components/RiskGauge";
import { motion, AnimatePresence } from "framer-motion";
import { saveScan } from "@/lib/scans";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface AnalysisResult {
  score: number;
  status: "safe" | "suspicious" | "dangerous";
  indicators: { label: string; value: string; status: "safe" | "warning" | "danger"; icon: any }[];
  explanation: string;
}

const iconMap: Record<string, any> = {
  "Domain Similarity": Globe,
  "SSL/TLD Risk": Lock,
  "URL Structure": Clock,
  "Threat Patterns": Database,
};

const analyzeUrl = async (url: string): Promise<AnalysisResult> => {
  const { data, error } = await supabase.functions.invoke("analyze-phishing", {
    body: { type: "url", content: url },
  });
  if (error) throw new Error(error.message || "Analysis failed");
  if (data?.error) throw new Error(data.error);
  return {
    score: data.score,
    status: data.status,
    indicators: (data.indicators || []).map((ind: any) => ({
      ...ind,
      icon: iconMap[ind.label] || Globe,
    })),
    explanation: data.explanation,
  };
};

const statusStyles = {
  safe: "text-success bg-success/10 border-success/20",
  warning: "text-warning bg-warning/10 border-warning/20",
  danger: "text-destructive bg-destructive/10 border-destructive/20",
};

const UrlScanner = () => {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const queryClient = useQueryClient();

  const handleScan = async () => {
    if (!url.trim()) return;
    setScanning(true);
    setResult(null);
    try {
      const analysis = await analyzeUrl(url);
      setResult(analysis);
      await saveScan({
        scan_type: "url",
        target: url,
        score: analysis.score,
        status: analysis.status,
        analysis: { indicators: analysis.indicators.map(i => ({ label: i.label, value: i.value, status: i.status })), explanation: analysis.explanation },
      });
      queryClient.invalidateQueries({ queryKey: ["recent-scans"] });
      queryClient.invalidateQueries({ queryKey: ["scan-stats"] });
      toast.success("Scan saved to history");
    } catch (err: any) {
      toast.error(err.message || "Analysis failed");
    } finally {
      setScanning(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">URL Scanner</h1>
          <p className="text-sm text-muted-foreground">Analyze any URL for phishing indicators and security threats</p>
        </div>

        <div className="glass-card p-6">
          <div className="flex gap-3">
            <Input
              placeholder="https://example.com/suspicious-link"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleScan()}
              className="flex-1 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground font-mono text-sm rounded-xl"
            />
            <Button
              onClick={handleScan}
              disabled={scanning || !url.trim()}
              className="bg-gradient-primary text-primary-foreground hover:opacity-90 min-w-[120px] rounded-xl shadow-md"
            >
              {scanning ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Scanning
                </div>
              ) : (
                <><Search className="h-4 w-4 mr-2" /> Scan URL</>
              )}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {scanning && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-2 border-t-primary animate-spin" />
                <div className="absolute inset-3 rounded-full border-2 border-t-accent animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
                <Shield className="absolute inset-0 m-auto h-8 w-8 text-primary animate-pulse" />
              </div>
              <p className="text-muted-foreground text-sm">Analyzing URL for threats...</p>
              <p className="text-xs text-muted-foreground/60 mt-1 font-mono">{url}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && !scanning && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="glass-card p-6 flex flex-col md:flex-row items-center gap-8">
                <RiskGauge score={result.score} size={200} />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Analysis Summary</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {result.indicators.map((ind, i) => {
                  const Icon = ind.icon;
                  return (
                    <motion.div key={ind.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`p-4 rounded-xl border ${statusStyles[ind.status]}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="h-4 w-4" />
                        <span className="text-sm font-medium">{ind.label}</span>
                      </div>
                      <p className="text-xs opacity-80">{ind.value}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default UrlScanner;
