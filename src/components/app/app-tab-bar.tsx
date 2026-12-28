import Link from "next/link";
import { useRef } from "react";
import { isActive, TABS } from "./app-nav";
import { indicatorStyle, useSlidingIndicator } from "./use-sliding-indicator";

// Barra inferior de pestañas en celular y tableta (menos de 1024 px). La pastilla se desliza.
export function AppTabBar({ pathname }: { pathname: string }) {
  const navRef = useRef<HTMLElement>(null);
  const activeIndex = TABS.findIndex((tab) => isActive(tab, pathname));
  const box = useSlidingIndicator(navRef, activeIndex);

  return (
    <nav
      ref={navRef}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t-[0.5px]
        border-[var(--line)] bg-[var(--surface)] pb-[env(safe-area-inset-bottom)] lg:hidden
        h-[calc(var(--tab-bar-height)_+_env(safe-area-inset-bottom))]"
      aria-label="Pestañas"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute rounded-2xl bg-[var(--pill)]
          transition-[left,top,width,height,opacity] duration-300 ease-out"
        style={indicatorStyle(box, activeIndex >= 0)}
      />
      {TABS.map((tab) => {
        const active = isActive(tab, pathname);
        const Icon = active ? tab.activeIcon : tab.icon;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`relative z-10 flex flex-col items-center justify-center gap-0.5
              text-[11px] font-medium transition-colors duration-300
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
