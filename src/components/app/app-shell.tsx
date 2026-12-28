"use client";

import { usePathname } from "next/navigation";
import { AppTabBar } from "@/components/app/app-tab-bar";
import { AppTopBar } from "@/components/app/app-top-bar";
import { showsTabBar } from "@/components/app/app-nav";
import { SessionGate } from "@/components/app/session-gate";
import { isAccessRoute } from "@/lib/session-gate";

// Marco común: barra superior en escritorio y barra inferior de pestañas en celular y tableta.
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const withTabs = showsTabBar(pathname);

  if (isAccessRoute(pathname)) return <>{children}</>;

  return (
    <div className="min-h-dvh bg-[var(--surface)]">
      <SessionGate />
      <AppTopBar pathname={pathname} />

      <main
        key={pathname}
        id="contenido"
        className={`min-h-dvh lg:min-h-[calc(100dvh-68px)] max-md:animate-page-enter
          motion-reduce:animate-none
          ${withTabs ? "pb-[calc(var(--tab-bar-height)_+_env(safe-area-inset-bottom))] lg:pb-0" : ""}`}
      >
        {children}
      </main>

      {withTabs && <AppTabBar pathname={pathname} />}
    </div>
  );
}
