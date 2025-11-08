"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { ArrowBigRightDash, Loader2, RefreshCcw, Rocket, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import type { AffiliateProfile, WorkflowResult } from "@/lib/types";
import { Select } from "@/components/ui/select";
import { cn } from "@/components/ui/cn";

async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

const marketplaceOptions = [
  { id: "amazon", label: "Amazon" },
  { id: "flipkart", label: "Flipkart" },
  { id: "meesho", label: "Meesho" }
];

const platformOptions = [
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
  { id: "pinterest", label: "Pinterest" },
  { id: "youtube", label: "YouTube" }
];

export default function DashboardPage() {
  const queryClient = useQueryClient();
  const [marketplaces, setMarketplaces] = useState<string[]>(["amazon", "flipkart", "meesho"]);
  const [campaignGoal, setCampaignGoal] = useState<"traffic" | "conversions" | "video_views">("conversions");

  const { data: profilesData } = useQuery({
    queryKey: ["profiles"],
    queryFn: () => fetcher<{ profiles: AffiliateProfile[] }>("/api/profiles"),
    initialData: { profiles: [] }
  });

  const activeProfile = profilesData?.profiles?.[0];

  const { data: runsData, isFetching: runsRefreshing } = useQuery({
    queryKey: ["runs"],
    queryFn: () => fetcher<{ runs: WorkflowResult[] }>("/api/workflows"),
    refetchInterval: 20_000
  });

  const { data: logsData } = useQuery({
    queryKey: ["logs"],
    queryFn: () => fetcher<{ logs: Array<{ id: string; phase: string; message: string; timestamp: string }> }>("/api/logs"),
    refetchInterval: 5_000
  });

  const runMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) => postJson<WorkflowResult>("/api/workflows", payload),
    onSuccess: (data) => {
      queryClient.setQueryData(["runs"], (prev: { runs: WorkflowResult[] } | undefined) => {
        if (!prev) return { runs: [data] };
        return { runs: [data, ...prev.runs.filter((run) => run.runId !== data.runId)] };
      });
    }
  });

  const credentialMutation = useMutation({
    mutationFn: (payload: Record<string, string>) => postJson("/api/credentials", payload)
  });

  const profileMutation = useMutation({
    mutationFn: (payload: AffiliateProfile) => postJson("/api/profiles", payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profiles"] });
    }
  });

  const lastRun = runsData?.runs?.[0];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-white/50">Agentic Control Center</p>
            <h1 className="mt-1 text-3xl font-semibold text-white">Affiliate Growth Autopilot</h1>
          </div>
          <Badge tone="positive" className="uppercase tracking-wide">
            <ShieldCheck className="mr-2 h-4 w-4" /> Guarded Automation
          </Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-brand/20 bg-brand/10">
            <p className="text-xs uppercase tracking-wide text-white/60">Active Platforms</p>
            <p className="mt-2 text-2xl font-semibold text-white">{activeProfile?.preferredPlatforms.length ?? 0}</p>
            <p className="mt-1 text-sm text-white/60">Synced with affiliate attribution</p>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-wide text-white/60">Total Runs</p>
            <p className="mt-2 text-2xl font-semibold text-white">{runsData?.runs.length ?? 0}</p>
            <p className="mt-1 text-sm text-white/60">Latest: {lastRun ? formatDistanceToNow(new Date(lastRun.completedAt), { addSuffix: true }) : "-"}</p>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-wide text-white/60">Status</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
              {runMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Rocket className="h-4 w-4 text-emerald-400" />} Ready to launch
            </p>
            <p className="mt-1 text-xs text-white/50">Runs orchestrate in +/- 45s depending on API limits.</p>
          </Card>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Launch automation</h2>
              <p className="text-sm text-white/60">Pick marketplaces, budget, and goal. Agents handle creatives + publishing.</p>
            </div>
            <Button
              onClick={() =>
                runMutation.mutate({
                  profileId: activeProfile?.id ?? "default",
                  marketplaces,
                  minRating: 4.0,
                  minReviews: 100,
                  budgetInr: activeProfile?.defaultBudgetInr ?? 2000,
                  campaignGoal
                })
              }
              disabled={runMutation.isPending || marketplaces.length === 0}
            >
              {runMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ArrowBigRightDash className="mr-2 h-4 w-4" />} Fire Run
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-white/50">Marketplaces</label>
              <div className="flex flex-wrap gap-2">
                {marketplaceOptions.map((option) => {
                  const active = marketplaces.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      onClick={() =>
                        setMarketplaces((prev) => {
                          if (active && prev.length === 1) return prev; // ensure at least one marketplace
                          return active ? prev.filter((id) => id !== option.id) : [...prev, option.id];
                        })
                      }
                      className={cn(
                        "rounded-full border px-4 py-2 text-xs font-semibold transition",
                        active ? "border-brand bg-brand/40 text-white" : "border-white/20 text-white/60 hover:border-white/50"
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-white/50">Campaign Goal</label>
              <Select
                value={campaignGoal}
                onChange={(event) => {
                  setCampaignGoal(event.target.value as typeof campaignGoal);
                  runMutation.reset();
                }}
              >
                <option value="conversions">High intent purchases</option>
                <option value="traffic">Traffic & retarget</option>
                <option value="video_views">Video virality</option>
              </Select>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
            Each run researches top viral products, selects the strongest creative, writes platform-native copy, publishes to
            every connected channel with your affiliate links, and optionally spins up Meta boosts.
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Affiliate profile</h2>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!activeProfile) return;
              const formData = new FormData(event.currentTarget as HTMLFormElement);
              const defaultBudgetInr = Number(formData.get("budget"));
              const affiliateLinks = {
                amazon: String(formData.get("amazon")) || undefined,
                flipkart: String(formData.get("flipkart")) || undefined,
                meesho: String(formData.get("meesho")) || undefined
              };

              profileMutation.mutate({
                ...activeProfile,
                defaultBudgetInr,
                affiliateLinks: Object.fromEntries(
                  Object.entries(affiliateLinks).filter(([, value]) => value && value.length)
                ),
                preferredPlatforms: activeProfile.preferredPlatforms
              });
            }}
          >
            <div className="grid gap-3">
              <div>
                <label className="text-xs uppercase text-white/50">Default boost budget (INR)</label>
                <Input name="budget" defaultValue={activeProfile?.defaultBudgetInr ?? 2000} type="number" min={0} />
              </div>
              <div>
                <label className="text-xs uppercase text-white/50">Amazon partner tag</label>
                <Input name="amazon" defaultValue={activeProfile?.affiliateLinks.amazon ?? ""} placeholder="tag=yourid-21" />
              </div>
              <div>
                <label className="text-xs uppercase text-white/50">Flipkart affiliate id</label>
                <Input name="flipkart" defaultValue={activeProfile?.affiliateLinks.flipkart ?? ""} placeholder="your-aff-id" />
              </div>
              <div>
                <label className="text-xs uppercase text-white/50">Meesho UTM source</label>
                <Input name="meesho" defaultValue={activeProfile?.affiliateLinks.meesho ?? ""} placeholder="utm-source" />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={profileMutation.isPending}>
              {profileMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save Preferences
            </Button>
          </form>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-white/60">
            Keep your affiliate IDs here so every social post reuses the correct tracking links automatically.
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Latest run intelligence</h2>
            <Button variant="ghost" onClick={() => queryClient.invalidateQueries({ queryKey: ["runs"] })}>
              <RefreshCcw className={cn("h-4 w-4", runsRefreshing && "animate-spin")} />
            </Button>
          </div>
          {lastRun ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-wide text-white/50">Selected product</p>
                  <p className="mt-2 font-semibold text-white">{lastRun.selectedProduct?.title}</p>
                  <p className="mt-1 text-xs text-white/40">{lastRun.selectedProduct?.marketplace.toUpperCase()}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-wide text-white/50">Creative source</p>
                  <p className="mt-2 font-semibold text-white">{lastRun.selectedCreative?.title}</p>
                  <p className="mt-1 text-xs text-white/40">{lastRun.selectedCreative?.sourceUrl}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
                {lastRun.diagnostics.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="grid gap-3">
                {lastRun.generatedCreatives.map((item) => (
                  <div
                    key={`${item.platform}-${item.mediaUrl}`}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white capitalize">{item.platform}</p>
                      <Badge tone={lastRun.publishingResults[item.platform]?.success ? "positive" : "warning"}>
                        {lastRun.publishingResults[item.platform]?.success ? "Published" : "Pending"}
                      </Badge>
                    </div>
                    <p className="mt-2 text-xs text-white/60">Scheduled {formatDistanceToNow(new Date(item.scheduledAt ?? Date.now()))}</p>
                    <p className="mt-2 line-clamp-3 text-sm text-white/70">{item.caption}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-white/60">No runs yet. Launch your first automation.</p>
          )}
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Agent telemetry</h2>
            <Badge tone="neutral">Live</Badge>
          </div>
          <div className="max-h-[360px] space-y-3 overflow-y-auto pr-2 text-xs text-white/70">
            {logsData?.logs?.map((log) => (
              <div key={log.id} className="rounded-2xl border border-white/10 bg-black/30 p-3">
                <div className="flex items-center justify-between text-[10px] uppercase text-white/40">
                  <span>{log.phase}</span>
                  <span>{formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}</span>
                </div>
                <p className="mt-1 text-sm text-white/70">{log.message}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Add credentials</h2>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget as HTMLFormElement);
              credentialMutation.mutate({
                platform: String(formData.get("platform")),
                token: String(formData.get("token"))
              });
              event.currentTarget.reset();
            }}
          >
            <div>
              <label className="text-xs uppercase text-white/50">Platform</label>
              <Select name="platform" defaultValue="facebook">
                {platformOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
                <option value="meta">Meta Marketing API</option>
                <option value="pinterest">Pinterest API</option>
                <option value="youtube">YouTube Data API</option>
              </Select>
            </div>
            <div>
              <label className="text-xs uppercase text-white/50">Token / Secret</label>
              <Textarea name="token" placeholder="Paste long-lived token or API key" rows={3} required />
            </div>
            <Button type="submit" className="w-full" disabled={credentialMutation.isPending}>
              {credentialMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save Credential
            </Button>
          </form>
          <p className="text-xs text-white/50">
            Tokens remain encrypted at runtime. For production, plug these into secure storage like Vercel env secrets.
          </p>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Manual run payload</h2>
          <Textarea
            rows={6}
            defaultValue={JSON.stringify(
              {
                profileId: activeProfile?.id ?? "default",
                marketplaces: ["amazon", "flipkart", "meesho"],
                minRating: 4,
                minReviews: 100,
                budgetInr: activeProfile?.defaultBudgetInr ?? 2000,
                campaignGoal: "conversions"
              },
              null,
              2
            )}
            className="font-mono text-xs"
          />
          <p className="text-xs text-white/60">
            Adjust payloads for scheduled tasks via your own cron (e.g. Vercel Cron hitting `/api/workflows`).
          </p>
        </Card>
      </section>
    </div>
  );
}
