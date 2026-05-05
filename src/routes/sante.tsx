import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Plus, Heart, Droplet, Activity } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { useState } from "react";

export const Route = createFileRoute("/sante")({
  component: Sante,
});

const tabs = [
  { key: "heart", label: "Cœur", icon: Heart, unit: "bpm", color: "var(--heart)" },
  { key: "tension", label: "Tension", icon: Droplet, unit: "mmHg", color: "var(--secondary)" },
  { key: "weight", label: "Poids", icon: Activity, unit: "kg", color: "var(--primary)" },
];

const series: Record<string, { d: string; v: number }[]> = {
  heart: [{d:"L",v:72},{d:"M",v:75},{d:"M",v:70},{d:"J",v:78},{d:"V",v:74},{d:"S",v:73},{d:"D",v:76}],
  tension: [{d:"L",v:118},{d:"M",v:120},{d:"M",v:122},{d:"J",v:119},{d:"V",v:121},{d:"S",v:120},{d:"D",v:120}],
  weight: [{d:"L",v:72.5},{d:"M",v:72.3},{d:"M",v:72.1},{d:"J",v:72.0},{d:"V",v:71.9},{d:"S",v:71.8},{d:"D",v:72.0}],
};

function Sante() {
  const [tab, setTab] = useState("heart");
  const active = tabs.find(t => t.key === tab)!;
  const data = series[tab];
  const last = data[data.length - 1].v;

  return (
    <AppShell>
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-2xl font-bold">Suivi santé</h1>
        <p className="text-sm text-muted-foreground">Vos mesures et tendances</p>
      </header>

      <div className="px-6 flex gap-2 overflow-x-auto pb-2">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition shrink-0 ${
              tab === t.key ? "bg-foreground text-background" : "bg-muted text-muted-foreground"
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      <section className="mx-6 mt-3 bg-card rounded-3xl p-5 shadow-card border border-border">
        <p className="text-sm text-muted-foreground">Dernière mesure</p>
        <div className="flex items-end gap-2 mt-1">
          <span className="text-4xl font-bold">{last}</span>
          <span className="text-sm text-muted-foreground mb-1.5">{active.unit}</span>
        </div>
        <div className="h-40 -mx-3 mt-2">
          <ResponsiveContainer>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={active.color} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={active.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "currentColor", opacity: 0.5 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
              <Area type="monotone" dataKey="v" stroke={active.color} strokeWidth={2.5} fill="url(#area)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="px-6 mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Historique</h2>
        <ul className="space-y-2">
          {data.slice().reverse().map((p, i) => (
            <li key={i} className="bg-card border border-border rounded-2xl p-3 flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">{p.v} {active.unit}</p>
                <p className="text-xs text-muted-foreground">Il y a {i + 1} jour{i ? "s" : ""}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Normal</span>
            </li>
          ))}
        </ul>
      </section>

      <button className="fixed md:absolute bottom-24 right-6 h-14 w-14 rounded-full gradient-primary text-primary-foreground shadow-glow flex items-center justify-center active:scale-95 transition">
        <Plus className="h-6 w-6" />
      </button>
    </AppShell>
  );
}
