import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import { Shield, AlertTriangle, Globe, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const weeklyData = [
  { day: "Mon", scans: 180, threats: 12 }, { day: "Tue", scans: 220, threats: 18 },
  { day: "Wed", scans: 195, threats: 8 }, { day: "Thu", scans: 310, threats: 25 },
  { day: "Fri", scans: 265, threats: 20 }, { day: "Sat", scans: 140, threats: 6 },
  { day: "Sun", scans: 95, threats: 4 },
];
const monthlyTrend = [
  { month: "Sep", threats: 45 }, { month: "Oct", threats: 62 }, { month: "Nov", threats: 58 },
  { month: "Dec", threats: 85 }, { month: "Jan", threats: 72 }, { month: "Feb", threats: 89 },
];
const threatTypes = [
  { name: "URL Phishing", value: 45, color: "hsl(210, 100%, 55%)" },
  { name: "Email Spoofing", value: 28, color: "hsl(152, 69%, 45%)" },
  { name: "Brand Impersonation", value: 18, color: "hsl(38, 92%, 55%)" },
  { name: "Malware Links", value: 9, color: "hsl(0, 72%, 55%)" },
];
const topDomains = [
  { domain: "paypa1-secure.com", detections: 156, type: "Financial" },
  { domain: "amaz0n-verify.net", detections: 89, type: "E-commerce" },
  { domain: "g00gle-drive.cc", detections: 67, type: "Cloud Storage" },
  { domain: "micros0ft-auth.tk", detections: 52, type: "Software" },
  { domain: "app1e-id.xyz", detections: 41, type: "Technology" },
  { domain: "netfl1x-billing.ru", detections: 38, type: "Entertainment" },
];

const ThreatIntelligence = () => {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Threat Intelligence</h1>
          <p className="text-sm text-muted-foreground">Phishing trends, analytics, and threat landscape overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Threats (30d)" value="411" change="+18% vs last month" icon={AlertTriangle} trend="up" />
          <StatCard title="Unique Domains" value="127" change="+23 new this week" icon={Globe} trend="up" />
          <StatCard title="Detection Rate" value="97.3%" change="+0.5%" icon={Shield} trend="up" />
          <StatCard title="Avg Risk Score" value="64.2" change="-2.1 vs last week" icon={TrendingUp} trend="down" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="day" className="fill-muted-foreground" fontSize={12} />
                <YAxis className="fill-muted-foreground" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", color: "hsl(var(--foreground))" }} />
                <Bar dataKey="scans" fill="hsl(210, 100%, 55%)" radius={[6, 6, 0, 0]} opacity={0.8} />
                <Bar dataKey="threats" fill="hsl(0, 72%, 55%)" radius={[6, 6, 0, 0]} opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Threat Trend (6 months)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="fill-muted-foreground" fontSize={12} />
                <YAxis className="fill-muted-foreground" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", color: "hsl(var(--foreground))" }} />
                <Line type="monotone" dataKey="threats" stroke="hsl(210, 100%, 55%)" strokeWidth={2} dot={{ fill: "hsl(210, 100%, 55%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Threat Types</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={threatTypes} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {threatTypes.map((entry) => (<Cell key={entry.name} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", color: "hsl(var(--foreground))" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {threatTypes.map((t) => (
                <div key={t.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                  {t.name}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 glass-card p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Top Phishing Domains</h3>
            <div className="space-y-3">
              {topDomains.map((d, i) => (
                <div key={d.domain} className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground w-5">{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-mono text-foreground">{d.domain}</p>
                    <p className="text-xs text-muted-foreground">{d.type}</p>
                  </div>
                  <div className="flex-1 max-w-[200px]">
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <motion.div className="h-full rounded-full bg-gradient-primary" initial={{ width: 0 }} animate={{ width: `${(d.detections / 156) * 100}%` }} transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }} />
                    </div>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground w-12 text-right">{d.detections}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ThreatIntelligence;
