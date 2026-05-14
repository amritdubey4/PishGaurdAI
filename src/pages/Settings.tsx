import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, CreditCard, Bell, Shield } from "lucide-react";
import { toast } from "sonner";

const planDetails: Record<string, { label: string; color: string; features: string[] }> = {
  free: { label: "Free", color: "bg-secondary text-secondary-foreground", features: ["5 scans/day", "Basic threat detection", "Email support"] },
  pro: { label: "Pro", color: "bg-primary/15 text-primary", features: ["100 scans/day", "Advanced AI analysis", "API access", "Priority support"] },
  enterprise: { label: "Enterprise", color: "bg-success/15 text-success", features: ["Unlimited scans", "Full AI suite", "Dedicated API", "24/7 support", "Custom integrations"] },
};

const Settings = () => {
  const { user, role, plan, isAdmin } = useAuth();
  const currentPlan = planDetails[plan ?? "free"];

  const [notifications, setNotifications] = useState({
    emailAlerts: true, scanComplete: true, threatDetected: true, weeklyReport: false, productUpdates: false,
  });

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    toast.success("Notification preference updated");
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your account and preferences</p>
        </div>

        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">Profile</h3>
              <p className="text-xs text-muted-foreground">Your account information</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-xs">Email</Label>
              <Input value={user?.email ?? ""} disabled className="bg-secondary/50 border-border rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-xs">Role</Label>
              <div className="flex items-center gap-2 h-10">
                <Badge variant="outline" className="capitalize border-border rounded-lg">
                  {isAdmin && <Shield className="h-3 w-3 mr-1 text-primary" />}
                  {role ?? "user"}
                </Badge>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs">User ID</Label>
            <Input value={user?.id ?? ""} disabled className="bg-secondary/50 border-border font-mono text-xs rounded-xl" />
          </div>
        </div>

        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-success/10 flex items-center justify-center">
              <CreditCard className="h-4 w-4 text-success" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-foreground">Plan</h3>
                <Badge className={`${currentPlan.color} rounded-lg`}>{currentPlan.label}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Your current subscription</p>
            </div>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {currentPlan.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {f}
              </li>
            ))}
          </ul>
          {plan !== "enterprise" && (
            <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 rounded-xl">
              Upgrade Plan
            </Button>
          )}
        </div>

        <div className="glass-card p-6 space-y-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-9 w-9 rounded-xl bg-destructive/10 flex items-center justify-center">
              <Bell className="h-4 w-4 text-destructive" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">Notifications</h3>
              <p className="text-xs text-muted-foreground">Choose what alerts you receive</p>
            </div>
          </div>
          {[
            { key: "emailAlerts" as const, label: "Email alerts", desc: "Receive security alerts via email" },
            { key: "scanComplete" as const, label: "Scan complete", desc: "Notify when a scan finishes" },
            { key: "threatDetected" as const, label: "Threat detected", desc: "Immediate alert on high-risk threats" },
            { key: "weeklyReport" as const, label: "Weekly report", desc: "Summary of your scanning activity" },
            { key: "productUpdates" as const, label: "Product updates", desc: "New features and improvements" },
          ].map((item, i, arr) => (
            <div key={item.key}>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch checked={notifications[item.key]} onCheckedChange={() => handleNotificationChange(item.key)} />
              </div>
              {i < arr.length - 1 && <Separator className="bg-border/50" />}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
