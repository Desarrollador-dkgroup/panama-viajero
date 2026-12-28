import type { IconType } from "react-icons";
import {
  IoBriefcase,
  IoBriefcaseOutline,
  IoHome,
  IoHomeOutline,
  IoPerson,
  IoPersonOutline,
  IoSearch,
  IoSearchOutline,
} from "react-icons/io5";

export type Tab = { href: string; label: string; icon: IconType; activeIcon: IconType };

// Las cuatro pestañas de la app (src/components/app-tabs.tsx): activa índigo, inactiva coral.
export const TABS: Tab[] = [
  { href: "/", label: "Inicio", icon: IoHomeOutline, activeIcon: IoHome },
  { href: "/buscar", label: "Buscar", icon: IoSearchOutline, activeIcon: IoSearch },
  { href: "/mis-viajes", label: "Mis viajes", icon: IoBriefcaseOutline, activeIcon: IoBriefcase },
  { href: "/cuenta", label: "Cuenta", icon: IoPersonOutline, activeIcon: IoPerson },
];

// En la app, las fichas y los flujos de reserva tapan la barra; las pestañas y las
// categorías la dejan visible.
export function showsTabBar(pathname: string) {
  return (
    pathname === "/" ||
    pathname.startsWith("/buscar") ||
    pathname.startsWith("/categoria/") ||
    pathname === "/mis-viajes" ||
    pathname === "/cuenta"
  );
}

export function isActive(tab: Tab, pathname: string) {
  if (tab.href === "/") return pathname === "/" || pathname.startsWith("/categoria/");
  return pathname === tab.href || pathname.startsWith(`${tab.href}/`);
}
