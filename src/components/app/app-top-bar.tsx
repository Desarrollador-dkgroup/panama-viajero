import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { isActive, TABS } from "./app-nav";
import { indicatorStyle, useSlidingIndicator } from "./use-sliding-indicator";

// Barra superior de escritorio (desde 1024 px): logo y pestañas; la pastilla se desliza al activo.
export function AppTopBar({ pathname }: { pathname: string }) {
  const navRef = useRef<HTMLElement>(null);
  const activeIndex = TABS.findIndex((tab) => isActive(tab, pathname));
  const box = useSlidingIndicator(navRef, activeIndex);

  return (
    <header
      className="sticky top-0 z-40 hidden border-b-[0.5px] border-[var(--line)]
        bg-[var(--surface)] lg:block"
    >
      <div
        className="mx-auto flex h-[68px] max-w-[var(--content-max)] items-center
          justify-between px-6"
      >
        <Link href="/" className="flex items-center" aria-label="Panamá Viajero, inicio">
          <Image
            src="/app/brand/logo-rectangular.svg"
            alt="Panamá Viajero"
            width={151}
            height={50}
            unoptimized
            className="h-10 w-auto"
            priority
          />
        </Link>
        <nav ref={navRef} className="relative flex gap-1.5" aria-label="Principal">
          <span
            aria-hidden
            className="pointer-events-none absolute rounded-full bg-[var(--pill)]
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
                className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2.5
                  text-sm font-semibold transition-colors duration-300
                  ${active ? "text-[var(--indigo)]" : "text-[var(--coral)]"}`}
                aria-current={active ? "page" : undefined}
              >
                <Icon size={20} aria-hidden />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
