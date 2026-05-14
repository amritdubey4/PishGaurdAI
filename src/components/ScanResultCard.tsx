import { Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface ScanResult {
  id: string;
  type: "url" | "email";
  target: string;
  score: number;
  date: string;
  status: "safe" | "suspicious" | "dangerous";
}

const statusConfig = {
  safe: { icon: CheckCircle, className: "text-success", bg: "bg-success/10", label: "Safe" },
  suspicious: { icon: AlertTriangle, className: "text-warning", bg: "bg-warning/10", label: "Suspicious" },
  dangerous: { icon: Shield, className: "text-destructive", bg: "bg-destructive/10", label: "Dangerous" },
};

const ScanResultCard = ({ result, index }: { result: ScanResult; index: number }) => {
  const config = statusConfig[result.status];
  const StatusIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-4 p-4 rounded-xl glass-subtle hover:scale-[1.01] transition-transform duration-200"
    >
      <div className={`p-2 rounded-xl ${config.bg}`}>
        <StatusIcon className={`h-4 w-4 ${config.className}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{result.target}</p>
        <p className="text-xs text-muted-foreground">{result.type === "url" ? "URL Scan" : "Email Scan"} · {result.date}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-sm font-mono font-bold ${config.className}`}>{result.score}/100</span>
        <span className={`text-xs px-2.5 py-1 rounded-full ${config.bg} ${config.className} font-medium`}>{config.label}</span>
      </div>
    </motion.div>
  );
};

export default ScanResultCard;
export type { ScanResult };
