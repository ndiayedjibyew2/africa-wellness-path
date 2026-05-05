import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Activity } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sant'App — Votre santé, simplement" },
      { name: "description", content: "Suivez votre santé, vos rendez-vous et rappels au quotidien." },
    ],
  }),
  component: Splash,
});

function Splash() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-muted/40 flex items-center justify-center p-4">
      <div className="mx-auto w-full max-w-[420px] min-h-screen md:min-h-[860px] md:max-h-[860px] md:rounded-[2.5rem] md:border md:shadow-glow gradient-hero relative overflow-hidden flex flex-col items-center justify-center text-primary-foreground">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 -left-10 h-48 w-48 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-32 -right-10 h-56 w-56 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 animate-fade-up">
          <div className="relative">
            <div className="h-24 w-24 rounded-3xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl">
              <div className="relative">
                <Heart className="h-12 w-12 fill-white text-white" />
                <Activity className="h-6 w-6 absolute -bottom-1 -right-1 text-white bg-primary rounded-full p-1" />
              </div>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight">Sant'App</h1>
            <p className="mt-2 text-sm text-white/80">Votre santé, en toute simplicité</p>
          </div>
        </div>

        {show && (
          <div className="absolute bottom-12 left-0 right-0 px-8 animate-fade-up">
            <button
              onClick={() => navigate({ to: "/onboarding" })}
              className="w-full bg-white text-primary font-semibold py-4 rounded-2xl shadow-xl hover:scale-[0.98] active:scale-95 transition-transform"
            >
              Commencer
            </button>
            <p className="text-center text-xs text-white/70 mt-4">
              Déjà inscrit ?{" "}
              <Link to="/auth" className="underline font-medium">Se connecter</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
