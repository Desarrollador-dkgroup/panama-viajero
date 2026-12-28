import Image from "next/image";
import Link from "next/link";
import { isActive, TABS } from "./app-nav";

// Barra superior de escritorio (desde 1024 px): logo y pestañas en horizontal.
export function AppTopBar({ pathname }: { pathname: string }) {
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
        <nav className="flex gap-1.5" aria-label="Principal">
          {TABS.map((tab) => {
            const active = isActive(tab, pathname);
            const Icon = active ? tab.activeIcon : tab.icon;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm
                  font-semibold transition-colors duration-200 hover:bg-[var(--pill)]
                  ${active ? "bg-[var(--pill)] text-[var(--indigo)]" : "text-[var(--coral)]"}`}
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
