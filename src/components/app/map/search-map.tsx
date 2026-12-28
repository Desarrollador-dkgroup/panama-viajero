"use client";

import { useMemo, useState } from "react";
import type { CatalogCategory, CatalogItem } from "@/lib/catalog";
import { PlacesMap } from "./places-map";
import { servicePlace } from "./service-place";

const ALL = "todos";

type Props = { categories: CatalogCategory[]; services: CatalogItem[] };

// Mapa de Buscar: todos los lugares, con un botón por categoría para filtrar.
export function SearchMap({ categories, services }: Props) {
  const [selected, setSelected] = useState(ALL);
  // Solo se ofrecen las categorías que tienen lugares publicados.
  const options = [
    { id: ALL, label: "Todos" },
    ...categories.filter((category) =>
      services.some((item) => item.categoryId === category.id)),
  ];
  const active = options.some((option) => option.id === selected) ? selected : ALL;
  const places = useMemo(
    () => services
      .filter((item) => active === ALL || item.categoryId === active)
      .map((item) => servicePlace(item)),
    [services, active],
  );

  return (
    <section
      aria-label="Mapa de lugares"
      className="mx-auto w-full px-[var(--page-padding)] pb-4 md:max-w-[760px]
        lg:max-w-[var(--content-max)] lg:px-6"
    >
      <div className="no-scrollbar mb-2.5 flex gap-2 overflow-x-auto">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === active}
            onClick={() => setSelected(option.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors
              ${option.id === active
                ? "bg-[var(--indigo)] text-white"
                : "bg-[var(--pill)] text-[var(--indigo)]"}`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <PlacesMap places={places} className="h-[45dvh] min-h-[280px] lg:h-[420px]" />
    </section>
  );
}
