import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Activity, Heart, Droplet, Plus, Calendar, Sparkles, Bell, TrendingUp } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Tableau de bord — Sant'App" }] }),
  component: Dashboard,
});

const heartData = [
  { d: "Lun", v: 72 }, { d: "Mar", v: 75 }, { d: "Mer", v: 70 },
  { d: "Jeu", v: 78 }, { d: "Ven", v: 74 }, { d: "Sam", v: 73 }, { d: "Dim", v: 76 },
];

function Dashboard() {
  return (
    <AppShell>
      <header className="px-6 pt-8 pb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Bonjour 👋</p>
          <h1 className="text-2xl font-bold">Djiby</h1>
        </div>
        <Link to="/notifications" className="relative h-11 w-11 rounded-full bg-muted flex items-center justify-center">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-destructive" />
        </Link>
      </header>

      <section className="mx-6 mt-2 rounded-3xl gradient-hero p-5 text-primary-foreground shadow-glow relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="flex items-center gap-2 text-xs font-medium opacity-90">
          <Sparkles className="h-4 w-4" /> Score santé
        </div>
        <div className="mt-2 flex items-end gap-2">
          <span className="text-5xl font-bold tracking-tight">86</span>
          <span className="text-sm opacity-80 mb-2">/ 100</span>
        </div>
        <p className="text-sm opacity-90 mt-1">Excellent travail cette semaine !</p>
      </section>

      <section className="px-6 mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Résumé santé</h2>
        <div className="grid grid-cols-3 gap-3">
          <Metric icon={Heart} label="Cœur" value="74" unit="bpm" tone="text-heart bg-heart/10" />
          <Metric icon={Droplet} label="Tension" value="120/80" unit="" tone="text-secondary bg-secondary/10" />
          <Metric icon={Activity} label="Poids" value="72" unit="kg" tone="text-primary bg-primary/10" />
        </div>
      </section>

      <section className="mx-6 mt-5 bg-card rounded-3xl p-5 shadow-card border border-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold">Fréquence cardiaque</h3>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-primary" /> +2% vs semaine dernière
            </p>
          </div>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">7j</span>
        </div>
        <div className="h-32 -mx-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={heartData}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="oklch(0.72 0.18 150)" />
                  <stop offset="100%" stopColor="oklch(0.65 0.18 220)" />
                </linearGradient>
              </defs>
              <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "currentColor", opacity: 0.5 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
              <Line type="monotone" dataKey="v" stroke="url(#g)" strokeWidth={3} dot={{ r: 3, fill: "var(--primary)" }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="px-6 mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Actions rapides</h2>
        <div className="grid grid-cols-3 gap-3">
          <QuickAction to="/sante" icon={Plus} label="Ajouter" tone="gradient-primary text-primary-foreground" />
          <QuickAction to="/rdv" icon={Calendar} label="RDV" tone="bg-secondary/10 text-secondary" />
          <QuickAction to="/conseils" icon={Sparkles} label="Conseils" tone="bg-warning/15 text-warning-foreground" />
        </div>
      </section>

      <section className="mx-6 mt-6 mb-4 bg-card rounded-3xl p-5 shadow-card border border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Prochains rappels</h3>
          <Link to="/notifications" className="text-xs text-secondary font-medium">Voir tout</Link>
        </div>
        <ul className="space-y-3">
          <ReminderRow time="08:00" title="Paracétamol" sub="1 comprimé · matin" />
          <ReminderRow time="13:00" title="Vitamine D" sub="1 gélule · midi" />
        </ul>
      </section>
    </AppShell>
  );
}

function Metric({ icon: Icon, label, value, unit, tone }: any) {
  return (
    <div className="bg-card rounded-2xl p-3 shadow-card border border-border">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${tone}`}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-xs text-muted-foreground mt-2">{label}</p>
      <p className="font-bold text-base leading-tight">{value}<span className="text-xs font-normal text-muted-foreground ml-0.5">{unit}</span></p>
    </div>
  );
}

function QuickAction({ to, icon: Icon, label, tone }: any) {
  return (
    <Link to={to} className={`rounded-2xl p-4 flex flex-col items-center gap-2 shadow-card active:scale-95 transition ${tone}`}>
      <Icon className="h-5 w-5" />
      <span className="text-xs font-semibold">{label}</span>
    </Link>
  );
}

function ReminderRow({ time, title, sub }: { time: string; title: string; sub: string }) {
  return (
    <li className="flex items-center gap-3">
      <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex flex-col items-center justify-center">
        <span className="text-[10px] font-medium">{time.split(":")[0]}h</span>
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs text-muted-foreground">{sub}</p>
      </div>
      <button className="h-7 w-7 rounded-full border-2 border-muted-foreground/30" />
    </li>
  );
}
