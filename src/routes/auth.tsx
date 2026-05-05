import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/auth")({
  component: Auth,
});

function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-muted/40 flex items-center justify-center p-4">
      <div className="mx-auto w-full max-w-[420px] min-h-screen md:min-h-[860px] md:max-h-[860px] md:rounded-[2.5rem] md:border md:shadow-glow bg-background relative overflow-hidden flex flex-col">
        <div className="p-6">
          <Link to="/onboarding" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>

        <div className="px-8 flex-1">
          <h1 className="text-3xl font-bold tracking-tight">
            {mode === "login" ? "Bon retour 👋" : "Créer un compte"}
          </h1>
          <p className="text-muted-foreground mt-2">
            {mode === "login" ? "Connectez-vous pour continuer" : "Quelques infos pour démarrer"}
          </p>

          <div className="mt-8 flex bg-muted rounded-xl p-1">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition ${
                  mode === m ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                {m === "login" ? "Connexion" : "Inscription"}
              </button>
            ))}
          </div>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/dashboard" });
            }}
          >
            {mode === "signup" && (
              <Field icon={User} placeholder="Votre prénom" type="text" />
            )}
            <Field icon={Mail} placeholder="Email" type="email" />
            <Field icon={Lock} placeholder="Mot de passe" type="password" />

            {mode === "login" && (
              <button type="button" className="text-sm text-secondary font-medium">
                Mot de passe oublié ?
              </button>
            )}

            <button
              type="submit"
              className="w-full gradient-primary text-primary-foreground font-semibold py-4 rounded-2xl shadow-glow active:scale-[0.98] transition mt-2"
            >
              {mode === "login" ? "Se connecter" : "Créer mon compte"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">ou</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <button className="w-full border border-border bg-card font-medium py-3.5 rounded-2xl flex items-center justify-center gap-2">
            Continuer avec Google
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground p-6">
          En continuant, vous acceptez nos conditions d'utilisation.
        </p>
      </div>
    </div>
  );
}

function Field({
  icon: Icon, ...props
}: { icon: typeof Mail } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <input
        {...props}
        className="w-full h-14 pl-12 pr-4 rounded-2xl bg-muted border border-transparent focus:border-primary focus:bg-card outline-none transition text-sm"
      />
    </div>
  );
}
