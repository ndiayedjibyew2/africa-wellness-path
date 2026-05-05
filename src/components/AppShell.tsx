import { ReactNode } from "react";
import { PhoneFrame } from "./PhoneFrame";
import { BottomNav } from "./BottomNav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/40">
      <PhoneFrame>
        <div className="pb-24 min-h-screen md:min-h-[860px] overflow-y-auto md:max-h-[860px]">
          {children}
        </div>
        <BottomNav />
      </PhoneFrame>
    </div>
  );
}
