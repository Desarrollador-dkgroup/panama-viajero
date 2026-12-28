"use client";

import { useState } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { formatDateLong, parseISODate, toISODate } from "@/lib/booking";

const WEEKDAYS = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"];

type Props = {
  value: string;
  min: string;
  onSelect: (iso: string) => void;
};

// Calendario mensual de la marca. Los días antes de `min` no se pueden elegir.
export function DateCalendar({ value, min, onSelect }: Props) {
  const today = toISODate(new Date());
  const minDate = parseISODate(min) ?? new Date();
  const [view, setView] = useState(() => {
    // Sin fecha elegida abre en el mes mínimo (p. ej. el de la entrada al elegir la salida).
    const base = parseISODate(value) ?? minDate;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const year = view.getFullYear();
  const month = view.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array<null>(view.getDay()).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  const canGoBack = new Date(year, month, 0) >= minDate;
  const monthName = view.toLocaleDateString("es-PA", { month: "long", year: "numeric" });

  return (
    <div className="rounded-2xl bg-[var(--surface)] p-4 shadow-[0_8px_24px_rgba(15,27,51,0.18)]">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Mes anterior"
          disabled={!canGoBack}
          onClick={() => setView(new Date(year, month - 1, 1))}
          className="grid h-9 w-9 place-items-center rounded-full text-[var(--indigo)]
            hover:bg-[var(--pill)] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <IoChevronBack size={18} aria-hidden />
        </button>
        <p className="text-[15px] font-bold text-[var(--text-strong)] first-letter:uppercase">{monthName}</p>
        <button
          type="button"
          aria-label="Mes siguiente"
          onClick={() => setView(new Date(year, month + 1, 1))}
          className="grid h-9 w-9 place-items-center rounded-full text-[var(--indigo)]
            hover:bg-[var(--pill)]"
        >
          <IoChevronForward size={18} aria-hidden />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1 text-xs font-semibold text-[var(--text-muted)]">
            {day}
          </span>
        ))}
        {cells.map((day, index) => {
          if (day === null) return <span key={`vacio-${index}`} />;
          const iso = toISODate(new Date(year, month, day));
          const disabled = iso < min;
          const selected = iso === value;
          const isToday = iso === today;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              aria-label={formatDateLong(iso)}
              aria-pressed={selected}
              onClick={() => onSelect(iso)}
              className={`mx-auto grid h-9 w-9 place-items-center rounded-full text-sm
                font-semibold disabled:cursor-not-allowed
                ${selected ? "bg-[var(--indigo)] text-white" : ""}
                ${disabled ? "text-[var(--placeholder)]" : ""}
                ${!selected && !disabled ? "text-[var(--text-strong)] hover:bg-[var(--pill)]" : ""}
                ${isToday && !selected ? "ring-1 ring-[var(--coral)]" : ""}`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex justify-between text-sm font-semibold">
        <button
          type="button"
          onClick={() => onSelect("")}
          className="px-2 py-1 text-[var(--coral)]"
        >
          Borrar
        </button>
        <button
          type="button"
          disabled={today < min}
          onClick={() => onSelect(today)}
          className="px-2 py-1 text-[var(--indigo)] disabled:opacity-40"
        >
          Hoy
        </button>
      </div>
    </div>
  );
}
