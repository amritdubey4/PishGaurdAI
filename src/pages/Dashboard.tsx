import { Shield, Link2, Mail, AlertTriangle, Eye } from "lucide-react";
import StatCard from "@/components/StatCard";
import ScanResultCard, { type ScanResult } from "@/components/ScanResultCard";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getRecentScans, getScanStats } from "@/lib/scans";
import { formatDistanceToNow } from "date-fns";

const Dashboard = () => {
  const navigate = useNavigate();

  const { data: stats } = useQuery({
    queryKey: ["scan-stats"],
    queryFn: getScanStats,
  });

  const { data: scans, isLoading } = useQuery({
    queryKey: ["recent-scans"],
    queryFn: () => getRecentScans(10),
  });

  const mappedScans: ScanResult[] = (scans ?? []).map((s) => ({
    id: s.id,
    type: s.scan_type as "url" | "email",
    target: s.target,
    score: s.score,
    date: formatDistanceToNow(new Date(s.created_at), { addSuffix: true }),
    status: s.status as "safe" | "suspicious" | "dangerous",
  }));

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Overview of your phishing detection activity</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/url-scanner")} className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-md rounded-xl">
              <Link2 className="h-4 w-4 mr-2" /> Scan URL
            </Button>
            <Button variant="outline" onClick={() => navigate("/email-scanner")} className="border-border text-foreground hover:bg-secondary rounded-xl">
              <Mail className="h-4 w-4 mr-2" /> Scan Email
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Scans" value={stats?.total ?? 0} icon={Eye} />
          <StatCard title="Threats Found" value={stats?.threats ?? 0} icon={AlertTriangle} />
          <StatCard title="URLs Scanned" value={stats?.urls ?? 0} icon={Link2} />
          <StatCard title="Emails Analyzed" value={stats?.emails ?? 0} icon={Mail} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Scans</h2>
          </div>
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground text-sm">Loading scans...</div>
          ) : mappedScans.length === 0 ? (
            <div className="text-center py-12 glass-card">
              <Shield className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">No scans yet. Start by scanning a URL or email.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {mappedScans.map((scan, i) => (
                <ScanResultCard key={scan.id} result={scan} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
