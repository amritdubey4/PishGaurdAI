import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Copy, Key, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const endpoints = [
  { method: "POST", path: "/api/v1/scan/url", description: "Scan a URL for phishing indicators", body: '{\n  "url": "https://example.com"\n}', response: '{\n  "score": 85,\n  "status": "dangerous",\n  "indicators": [...]\n}' },
  { method: "POST", path: "/api/v1/scan/email", description: "Analyze email content for phishing", body: '{\n  "content": "Email body text...",\n  "headers": { "from": "..." }\n}', response: '{\n  "score": 72,\n  "findings": [...],\n  "summary": "..."\n}' },
  { method: "GET", path: "/api/v1/threats/recent", description: "Get recent detected threats", body: null, response: '{\n  "threats": [\n    { "domain": "...", "score": 92 }\n  ]\n}' },
];

const ApiDocs = () => {
  const copyToClipboard = (text: string) => { navigator.clipboard.writeText(text); toast.success("Copied to clipboard"); };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">API Integration</h1>
          <p className="text-sm text-muted-foreground">Integrate PhishGuard AI into your applications and workflows</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-primary/10"><Key className="h-5 w-5 text-primary" /></div>
            <div>
              <h3 className="font-semibold text-foreground">Your API Key</h3>
              <p className="text-xs text-muted-foreground">Use this key in the Authorization header</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <code className="flex-1 px-4 py-2.5 rounded-xl bg-secondary/50 text-sm font-mono text-muted-foreground border border-border">pg_live_••••••••••••••••••••••••••••</code>
            <Button variant="outline" size="icon" className="border-border text-muted-foreground hover:text-foreground rounded-xl" onClick={() => toast.info("Connect backend to generate API keys")}><Copy className="h-4 w-4" /></Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-success/10"><Terminal className="h-5 w-5 text-success" /></div>
            <h3 className="font-semibold text-foreground">Quick Start</h3>
          </div>
          <div className="bg-secondary/50 rounded-xl p-4 border border-border relative">
            <button onClick={() => copyToClipboard(`curl -X POST https://api.phishguard.ai/v1/scan/url \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"url": "https://suspicious-site.com"}'`)} className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-border transition-colors"><Copy className="h-3.5 w-3.5 text-muted-foreground" /></button>
            <pre className="text-sm font-mono text-foreground overflow-x-auto">{`curl -X POST https://api.phishguard.ai/v1/scan/url \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://suspicious-site.com"}'`}</pre>
          </div>
        </motion.div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Endpoints</h2>
          {endpoints.map((ep, i) => (
            <motion.div key={ep.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${ep.method === "GET" ? "bg-success/10 text-success" : "bg-info/10 text-info"}`}>{ep.method}</span>
                <code className="text-sm font-mono text-foreground">{ep.path}</code>
              </div>
              <p className="text-sm text-muted-foreground">{ep.description}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {ep.body && (<div><p className="text-xs text-muted-foreground mb-2">Request Body</p><pre className="bg-secondary/50 rounded-xl p-3 text-xs font-mono text-foreground border border-border">{ep.body}</pre></div>)}
                <div><p className="text-xs text-muted-foreground mb-2">Response</p><pre className="bg-secondary/50 rounded-xl p-3 text-xs font-mono text-foreground border border-border">{ep.response}</pre></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ApiDocs;
