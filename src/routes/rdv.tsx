import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Plus, MapPin, Clock, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/rdv")({
  component: Rdv,
});

const days = ["L","M","M","J","V","S","D"];
const today = 3;

const appts = [
  { date: "Demain · 10h00", doctor: "Dr. Aminata Diop", spec: "Cardiologue", place: "Clinique Pasteur" },
  { date: "12 Mai · 14h30", doctor: "Dr. Moussa Faye", spec: "Généraliste", place: "Centre médical Plateau" },
  { date: "20 Mai · 09h15", doctor: "Dr. Fatou Sow", spec: "Dentiste", place: "Cabinet Almadies" },
];

function Rdv() {
  return (
    <AppShell>
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-2xl font-bold">Rendez-vous</h1>
        <p className="text-sm text-muted-foreground">Mai 2026</p>
      </header>

      <section className="px-6">
        <div className="bg-card rounded-3xl p-4 border border-border shadow-card">
          <div className="grid grid-cols-7 gap-1 text-center">
            {days.map((d, i) => (
              <div key={i} className="text-[10px] font-semibold text-muted-foreground py-1">{d}</div>
            ))}
            {Array.from({ length: 7 }).map((_, i) => {
              const day = i + 5;
              const active = i === today;
              const dot = [1, 5].includes(i);
              return (
                <button
                  key={i}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition ${
                    active ? "gradient-primary text-primary-foreground shadow-glow" : "hover:bg-muted"
                  }`}
                >
                  {day}
                  {dot && <span className={`h-1 w-1 rounded-full mt-0.5 ${active ? "bg-white" : "bg-primary"}`} />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">À venir</h2>
        <ul className="space-y-3">
          {appts.map((a, i) => (
            <li key={i} className="bg-card border border-border rounded-2xl p-4 shadow-card">
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-secondary font-medium">
                    <Clock className="h-3 w-3" /> {a.date}
                  </div>
                  <p className="font-semibold mt-0.5">{a.doctor}</p>
                  <p className="text-xs text-muted-foreground">{a.spec}</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
                    <MapPin className="h-3 w-3" /> {a.place}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <button className="fixed md:absolute bottom-24 right-6 h-14 px-5 rounded-full gradient-primary text-primary-foreground shadow-glow flex items-center gap-2 font-semibold active:scale-95 transition">
        <Plus className="h-5 w-5" /> Prendre RDV
      </button>
    </AppShell>
  );
}
