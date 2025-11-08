import Link from "next/link";
import { ArrowRight, Bot, Rocket, Sparkles, TrendingUp } from "lucide-react";

const features = [
  {
    title: "Cross-Market Intelligence",
    description:
      "Continuously scouts Amazon, Flipkart, and Meesho for breakout products using AI-curated scoring matrices.",
    icon: <TrendingUp className="h-12 w-12 text-brand-light" />
  },
  {
    title: "Creative Asset Automation",
    description:
      "Snaps the highest engaging creatives from Pinterest and adapts them into multi-platform ad variants automatically.",
    icon: <Sparkles className="h-12 w-12 text-brand-light" />
  },
  {
    title: "1-Click Distribution",
    description:
      "Publishes to Facebook, Instagram, YouTube, and Pinterest with deep affiliate attribution and boosted delivery.",
    icon: <Rocket className="h-12 w-12 text-brand-light" />
  }
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-24">
      <section className="grid gap-12 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur">
            <Bot className="h-4 w-4" /> Agentic affiliate growth in autopilot mode
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
            Deploy your all-in-one viral product hunter & omnichannel publisher.
          </h1>
          <p className="text-lg text-white/70">
            Agentic Automations monitors every marketplace, crafts the best-performing creatives, and distributes them with
            your affiliate tracking baked in. Configure once, let the agents handle the grind.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-light"
            >
              Enter Control Center <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#stack"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white hover:text-white"
            >
              See automations
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 rounded-[40px] bg-gradient-to-br from-brand/40 via-transparent to-brand-dark/40 blur-3xl" />
          <div className="relative grid gap-4 rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wide text-white/50">Active Workflows</p>
                <p className="text-4xl font-semibold text-white">12</p>
                <p className="text-sm text-emerald-400">+3 this week</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wide text-white/50">Affiliate Revenue</p>
                <p className="text-4xl font-semibold text-white">INR 4.6L</p>
                <p className="text-sm text-emerald-400">Up 185% MoM</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wide text-white/50">Next Launch</p>
              <p className="text-lg text-white">Eco-Friendly Smart Bottle</p>
              <p className="text-sm text-white/60">Publishing to 4 platforms in 18 minutes.</p>
            </div>
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-4 text-sm text-white/70">
              Automations orchestrated with LLM agents, marketplace APIs, and advertising delivery. Drop your credentials and
              watch the flywheel spin.
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className="space-y-8">
        <h2 className="text-3xl font-semibold text-white">Automation layers</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-4 inline-flex items-center justify-center rounded-2xl bg-brand/20 p-3">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="pt-2 text-sm text-white/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
