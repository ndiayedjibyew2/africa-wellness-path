import { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[420px] min-h-screen bg-background relative overflow-hidden md:my-6 md:rounded-[2.5rem] md:border md:shadow-glow md:min-h-[860px] md:max-h-[860px]">
      {children}
    </div>
  );
}
