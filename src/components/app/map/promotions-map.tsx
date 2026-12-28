"use client";

import { useState } from "react";
import { IoListOutline, IoMapOutline } from "react-icons/io5";
import type { Place } from "./place";
import { PlacesMap } from "./places-map";

// Botón para mostrar en un mapa los locales que tienen promoción.
export function PromotionsMap({ places }: { places: Place[] }) {
  const [open, setOpen] = useState(false);
  const Icon = open ? IoListOutline : IoMapOutline;

  return (
    <div className="mb-3">
      <button
        type="button"
        aria-pressed={open}
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-1.5 rounded-full bg-[var(--pill)] px-4 py-2.5 text-xs
          font-bold text-[var(--indigo)]"
      >
        <Icon size={16} aria-hidden />
        {open ? "Ocultar mapa" : "Ver en mapa"}
      </button>
      {open && <PlacesMap places={places} className="mt-3 h-[60dvh] min-h-[320px]" />}
    </div>
  );
}
