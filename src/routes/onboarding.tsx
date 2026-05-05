import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, Bell, Calendar, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/onboarding")({
  component: Onboarding,
});

const steps = [
  {
    icon: Activity,
    title: "Suivez votre santé",
    desc: "Poids, tension, fréquence cardiaque — visualisez tout en un coup d'œil.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Bell,
    title: "Rappels intelligents",
    desc: "Ne manquez jamais une prise de médicament grâce à nos rappels.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Calendar,
    title: "Vos rendez-vous",
    desc: "Prenez et gérez vos rendez-vous médicaux facilement.",
    color: "bg-warning/15 text-warning-foreground",
  },
];

function Onboarding() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const Current = steps[step];
  const Icon = Current.icon;
  const last = step === steps.length - 1;

  return (
    <div className="min-h-screen bg-muted/40 flex items-center justify-center p-4">
      <div className="mx-auto w-full max-w-[420px] min-h-screen md:min-h-[860px] md:max-h-[860px] md:rounded-[2.5rem] md:border md:shadow-glow bg-background relative overflow-hidden flex flex-col">
        <div className="flex justify-end p-6">
          <button
            onClick={() => navigate({ to: "/auth" })}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Passer
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center" key={step}>
          <div className={`h-32 w-32 rounded-3xl ${Current.color} flex items-center justify-center mb-10 animate-fade-up shadow-soft`}>
            <Icon className="h-16 w-16" strokeWidth={1.8} />
          </div>
          <h2 className="text-2xl font-bold mb-3 animate-fade-up">{Current.title}</h2>
          <p className="text-muted-foreground leading-relaxed animate-fade-up">{Current.desc}</p>
        </div>

        <div className="px-8 pb-10">
          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === step ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => (last ? navigate({ to: "/auth" }) : setStep(step + 1))}
            className="w-full gradient-primary text-primary-foreground font-semibold py-4 rounded-2xl shadow-glow flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            {last ? "Commencer" : "Suivant"} <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
