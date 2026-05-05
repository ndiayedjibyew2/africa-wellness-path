import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Pill, Plus, Clock, Trash2, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Rappels — Sant'App" }] }),
  component: Notifications,
});

type Reminder = {
  id: string;
  name: string;
  dose: string;
  time: string; // HH:mm
  active: boolean;
};

const initial: Reminder[] = [
  { id: "1", name: "Paracétamol", dose: "1 comprimé après le repas", time: "08:00", active: true },
  { id: "2", name: "Vitamine D", dose: "1 gélule", time: "13:00", active: true },
  { id: "3", name: "Amoxicilline", dose: "2 comprimés", time: "20:00", active: false },
];

function Notifications() {
  const [reminders, setReminders] = useState<Reminder[]>(initial);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [time, setTime] = useState("08:00");

  const toggle = (id: string) =>
    setReminders((r) => r.map((x) => (x.id === id ? { ...x, active: !x.active } : x)));

  const remove = (id: string) => {
    setReminders((r) => r.filter((x) => x.id !== id));
    toast.success("Rappel supprimé");
  };

  const create = () => {
    if (!name.trim()) return toast.error("Indiquez le nom du médicament");
    if (!/^\d{2}:\d{2}$/.test(time)) return toast.error("Heure invalide");
    const r: Reminder = {
      id: crypto.randomUUID(),
      name: name.trim().slice(0, 60),
      dose: dose.trim().slice(0, 80) || "1 prise",
      time,
      active: true,
    };
    setReminders((prev) => [r, ...prev]);
    setName(""); setDose(""); setTime("08:00");
    setOpen(false);
    toast.success(`Rappel activé à ${r.time}`);
  };

  const activeCount = reminders.filter((r) => r.active).length;

  return (
    <AppShell>
      <header className="px-6 pt-8 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Rappels</h1>
          <p className="text-sm text-muted-foreground">
            {activeCount} actif{activeCount > 1 ? "s" : ""} · {reminders.length} au total
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="h-11 w-11 rounded-full gradient-primary text-primary-foreground flex items-center justify-center shadow-glow active:scale-95 transition"
          aria-label="Nouveau rappel"
        >
          <Plus className="h-5 w-5" />
        </button>
      </header>

      {reminders.length === 0 ? (
        <div className="px-6 mt-10 text-center">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <Pill className="h-7 w-7" />
          </div>
          <p className="mt-4 font-semibold">Aucun rappel</p>
          <p className="text-sm text-muted-foreground">Ajoutez votre premier rappel de médicament.</p>
        </div>
      ) : (
        <ul className="px-6 space-y-3">
          {reminders.map((r) => (
            <li
              key={r.id}
              className={`bg-card border border-border rounded-2xl p-4 shadow-card flex items-center gap-3 transition ${
                r.active ? "" : "opacity-60"
              }`}
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex flex-col items-center justify-center shrink-0">
                <Clock className="h-4 w-4" />
                <span className="text-[10px] font-semibold mt-0.5">{r.time}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{r.name}</p>
                <p className="text-xs text-muted-foreground truncate">{r.dose}</p>
              </div>
              <Switch checked={r.active} onCheckedChange={() => toggle(r.id)} />
              <button
                onClick={() => remove(r.id)}
                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive flex items-center justify-center"
                aria-label="Supprimer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <div className="absolute inset-0 z-30 flex items-end justify-center bg-foreground/40 animate-fade-in">
          <div className="w-full bg-card rounded-t-3xl p-6 pb-8 shadow-glow animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Nouveau rappel</h2>
              <button
                onClick={() => setOpen(false)}
                className="h-8 w-8 rounded-full bg-muted flex items-center justify-center"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Médicament</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Paracétamol"
                  maxLength={60}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Dose / instruction</label>
                <Input
                  value={dose}
                  onChange={(e) => setDose(e.target.value)}
                  placeholder="Ex. 1 comprimé après le repas"
                  maxLength={80}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Heure</label>
                <Input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            <Button onClick={create} className="w-full mt-5 gradient-primary text-primary-foreground h-12 rounded-xl font-semibold">
              Activer le rappel
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
