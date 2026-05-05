import { Link, useLocation } from "@tanstack/react-router";
import { Home, Activity, Calendar, Bell, User } from "lucide-react";

const items = [
  { to: "/dashboard", icon: Home, label: "Accueil" },
  { to: "/sante", icon: Activity, label: "Santé" },
  { to: "/rdv", icon: Calendar, label: "RDV" },
  { to: "/notifications", icon: Bell, label: "Alertes" },
  { to: "/profil", icon: User, label: "Profil" },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-xl border-t border-border px-2 py-2 pb-3">
      <ul className="flex items-center justify-between">
        {items.map(({ to, icon: Icon, label }) => {
          const active = pathname === to;
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "stroke-[2.5]" : ""}`} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
