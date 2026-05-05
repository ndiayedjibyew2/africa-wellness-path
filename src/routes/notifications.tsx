import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Pill, Calendar, AlertTriangle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/notifications")({
  component: Notifications,
});

const items = [
  { icon: Pill, tone: "bg-primary/10 text-primary", title: "Rappel : Paracétamol", time: "Dans 30 min", desc: "1 comprimé après le repas" },
  { icon: AlertTriangle, tone: "bg-warning/15 text-warning-foreground", title: "Tension élevée", time: "Hier", desc: "Pensez à vous reposer et à mesurer à nouveau." },
  { icon: Calendar, tone: "bg-secondary/10 text-secondary", title: "RDV demain", time: "10:00", desc: "Dr. Aminata Diop · Clinique Pasteur" },
  { icon: CheckCircle2, tone: "bg-primary/10 text-primary", title: "Objectif atteint 🎉", time: "2 jours", desc: "10 000 pas effectués !" },
];

function Notifications() {
  return (
    <AppShell>
      <header className="px-6 pt-8 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-muted-foreground">4 nouvelles</p>
        </div>
        <button className="text-xs text-secondary font-medium">Tout marquer lu</button>
      </header>

      <ul className="px-6 space-y-3">
        {items.map((n, i) => (
          <li key={i} className="bg-card border border-border rounded-2xl p-4 shadow-card flex gap-3">
            <div className={`h-11 w-11 rounded-xl ${n.tone} flex items-center justify-center shrink-0`}>
              <n.icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">{n.title}</p>
                <span className="text-[10px] text-muted-foreground">{n.time}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{n.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
