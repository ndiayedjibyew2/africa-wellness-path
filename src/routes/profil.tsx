import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ChevronRight, Settings, Heart, Shield, HelpCircle, LogOut, Moon } from "lucide-react";

export const Route = createFileRoute("/profil")({
  component: Profil,
});

function Profil() {
  return (
    <AppShell>
      <header className="px-6 pt-8 pb-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Profil</h1>
        <button className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
          <Settings className="h-5 w-5" />
        </button>
      </header>

      <section className="mx-6 mt-4 gradient-hero rounded-3xl p-5 text-primary-foreground shadow-glow flex items-center gap-4">
        <div className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-bold">
          DD
        </div>
        <div className="flex-1">
          <p className="font-bold text-lg">Djiby Diallo</p>
          <p className="text-sm opacity-90">djiby@example.com</p>
        </div>
      </section>

      <section className="px-6 mt-5 grid grid-cols-3 gap-3">
        <Stat label="Mesures" value="142" />
        <Stat label="RDV" value="8" />
        <Stat label="Score" value="86" />
      </section>

      <section className="px-6 mt-6 space-y-2">
        <Row icon={Heart} label="Mes données santé" />
        <Row icon={Moon} label="Mode sombre" toggle />
        <Row icon={Shield} label="Confidentialité" />
        <Row icon={HelpCircle} label="Aide & support" />
        <Link to="/" className="block">
          <Row icon={LogOut} label="Se déconnecter" tone="text-destructive" />
        </Link>
      </section>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-3 text-center shadow-card">
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}

function Row({ icon: Icon, label, tone, toggle }: any) {
  return (
    <div className={`bg-card border border-border rounded-2xl p-4 flex items-center gap-3 ${tone || ""}`}>
      <div className="h-9 w-9 rounded-xl bg-muted flex items-center justify-center">
        <Icon className="h-4 w-4" />
      </div>
      <span className="flex-1 text-sm font-medium">{label}</span>
      {toggle ? (
        <span className="h-6 w-11 rounded-full bg-muted relative">
          <span className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-card shadow" />
        </span>
      ) : (
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      )}
    </div>
  );
}
