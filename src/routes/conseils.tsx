import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Sparkles, Droplet, Apple, Moon, Footprints } from "lucide-react";

export const Route = createFileRoute("/conseils")({
  component: Conseils,
});

const tips = [
  { icon: Droplet, color: "bg-secondary/10 text-secondary", title: "Hydratez-vous", desc: "Buvez au moins 1,5L d'eau aujourd'hui pour soutenir votre cœur." },
  { icon: Apple, color: "bg-primary/10 text-primary", title: "Repas équilibré", desc: "Privilégiez les fruits et légumes locaux à chaque repas." },
  { icon: Footprints, color: "bg-warning/15 text-warning-foreground", title: "30 minutes de marche", desc: "Une marche quotidienne réduit le stress et la tension." },
  { icon: Moon, color: "bg-accent text-accent-foreground", title: "Sommeil réparateur", desc: "Visez 7 à 8h de sommeil pour une meilleure récupération." },
];

function Conseils() {
  return (
    <AppShell>
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-2xl font-bold">Conseils santé</h1>
        <p className="text-sm text-muted-foreground">Personnalisés pour vous</p>
      </header>

      <section className="mx-6 bg-card rounded-3xl p-5 border border-border shadow-card flex items-start gap-3">
        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="font-semibold text-sm">Conseil du jour</p>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
            Votre tension est stable cette semaine. Continuez ainsi en limitant le sel et en marchant chaque jour.
          </p>
        </div>
      </section>

      <ul className="px-6 mt-5 space-y-3">
        {tips.map((t, i) => (
          <li key={i} className="bg-card border border-border rounded-2xl p-4 flex gap-3 shadow-card">
            <div className={`h-11 w-11 rounded-xl ${t.color} flex items-center justify-center shrink-0`}>
              <t.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-sm">{t.title}</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{t.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
