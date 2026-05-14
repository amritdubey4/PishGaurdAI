import { useState } from "react";
import { Mail, Upload, UserX, Link2, Flame, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import DashboardLayout from "@/components/DashboardLayout";
import RiskGauge from "@/components/RiskGauge";
import { motion, AnimatePresence } from "framer-motion";
import { saveScan } from "@/lib/scans";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface EmailAnalysis {
  score: number;
  status: "safe" | "suspicious" | "dangerous";
  findings: { label: string; detail: string; severity: "low" | "medium" | "high"; icon: any }[];
  summary: string;
}

const iconMap: Record<string, any> = { "Sender Analysis": UserX, "Suspicious Links": Link2, "Language Patterns": Flame, "Social Engineering": Globe };
const severityFromStatus = (s: string): "low" | "medium" | "high" => s === "danger" ? "high" : s === "warning" ? "medium" : "low";

const analyzeEmail = async (content: string): Promise<EmailAnalysis> => {
  const { data, error } = await supabase.functions.invoke("analyze-phishing", { body: { type: "email", content } });
  if (error) throw new Error(error.message || "Analysis failed");
  if (data?.error) throw new Error(data.error);
  return {
    score: data.score, status: data.status,
    findings: (data.indicators || []).map((ind: any) => ({ label: ind.label, detail: ind.value, severity: severityFromStatus(ind.status), icon: iconMap[ind.label] || Globe })),
    summary: data.explanation,
  };
};

const severityStyles = { low: "text-success bg-success/10", medium: "text-warning bg-warning/10", high: "text-destructive bg-destructive/10" };

const EmailScanner = () => {
  const [content, setContent] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<EmailAnalysis | null>(null);
  const queryClient = useQueryClient();

  const handleScan = async () => {
    if (!content.trim()) return;
    setScanning(true); setResult(null);
    try {
      const analysis = await analyzeEmail(content);
      setResult(analysis);
      await saveScan({ scan_type: "email", target: content.substring(0, 200), score: analysis.score, status: analysis.status, analysis: { findings: analysis.findings.map(f => ({ label: f.label, detail: f.detail, severity: f.severity })), summary: analysis.summary } });
      queryClient.invalidateQueries({ queryKey: ["recent-scans"] });
      queryClient.invalidateQueries({ queryKey: ["scan-stats"] });
      toast.success("Scan saved to history");
    } catch (err: any) { toast.error(err.message || "Analysis failed"); } finally { setScanning(false); }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Email Scanner</h1>
          <p className="text-sm text-muted-foreground">Paste email content or upload .eml files for AI phishing analysis</p>
        </div>

        <div className="glass-card p-6 space-y-4">
          <Textarea
            placeholder={"Paste the email content here...\n\nExample: Dear user, your account has been suspended..."}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[180px] bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground text-sm resize-none rounded-xl"
          />
          <div className="flex items-center justify-between">
            <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl">
              <Upload className="h-4 w-4 mr-2" /> Upload .eml
            </Button>
            <Button onClick={handleScan} disabled={scanning || !content.trim()} className="bg-gradient-primary text-primary-foreground hover:opacity-90 min-w-[140px] rounded-xl shadow-md">
              {scanning ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Analyzing
                </div>
              ) : (<><Mail className="h-4 w-4 mr-2" /> Analyze Email</>)}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {scanning && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-2 border-t-primary animate-spin" />
                <Mail className="absolute inset-0 m-auto h-8 w-8 text-primary animate-pulse" />
              </div>
              <p className="text-muted-foreground text-sm">Running AI analysis on email content...</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && !scanning && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="glass-card p-6 flex flex-col md:flex-row items-center gap-8">
                <RiskGauge score={result.score} size={200} />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">AI Analysis Summary</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.summary}</p>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">Findings</h3>
                {result.findings.map((finding, i) => {
                  const Icon = finding.icon;
                  return (
                    <motion.div key={finding.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 p-4 rounded-xl glass-subtle">
                      <div className={`p-2 rounded-xl ${severityStyles[finding.severity]}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{finding.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{finding.detail}</p>
                      </div>
                      <span className={`ml-auto text-xs px-2.5 py-1 rounded-full ${severityStyles[finding.severity]} capitalize font-medium`}>{finding.severity}</span>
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

export default EmailScanner;
