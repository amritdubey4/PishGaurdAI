import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Scan = Tables<"scans">;

export interface ScanInsert {
  scan_type: "url" | "email";
  target: string;
  score: number;
  status: "safe" | "suspicious" | "dangerous";
  analysis?: Record<string, unknown>;
}

export const saveScan = async (scan: ScanInsert) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("scans")
    .insert({
      user_id: user.id,
      scan_type: scan.scan_type,
      target: scan.target,
      score: scan.score,
      status: scan.status,
      analysis: scan.analysis as any,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getRecentScans = async (limit = 20) => {
  const { data, error } = await supabase
    .from("scans")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data;
};

export const getScanStats = async () => {
  const { data: allScans, error } = await supabase
    .from("scans")
    .select("scan_type, status, score, created_at");

  if (error) throw error;

  const total = allScans?.length ?? 0;
  const threats = allScans?.filter(s => s.status !== "safe").length ?? 0;
  const urls = allScans?.filter(s => s.scan_type === "url").length ?? 0;
  const emails = allScans?.filter(s => s.scan_type === "email").length ?? 0;

  return { total, threats, urls, emails };
};
