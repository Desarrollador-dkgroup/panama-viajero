import Link from "next/link";
import { isActive, TABS } from "./app-nav";

// Barra inferior de pestañas en celular y tableta (menos de 1024 px).
export function AppTabBar({ pathname }: { pathname: string }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t-[0.5px]
        border-[var(--line)] bg-[var(--surface)] pb-[env(safe-area-inset-bottom)] lg:hidden
        h-[calc(var(--tab-bar-height)_+_env(safe-area-inset-bottom))]"
      aria-label="Pestañas"
    >
      {TABS.map((tab) => {
        const active = isActive(tab, pathname);
        const Icon = active ? tab.activeIcon : tab.icon;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px]
              font-medium transition-colors duration-200
              ${active ? "text-[var(--indigo)]" : "text-[var(--coral)]"}`}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={24} aria-hidden />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
