"use client";

import { useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { formatDateLong } from "@/lib/booking";
import { DateCalendar } from "./date-calendar";

type Props = {
  label: string;
  value: string;
  min: string;
  onChange: (iso: string) => void;
};

// Campo de fecha con el calendario de la marca; reemplaza al selector nativo del navegador.
export function DateField({ label, value, min, onChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center gap-2.5 rounded-[14px] bg-[var(--pill)] p-3.5
          text-left"
      >
        <IoCalendarOutline size={20} color="var(--indigo)" aria-hidden />
        <span
          className={`text-[15px] font-bold ${value ? "text-[var(--text-strong)]"
            : "text-[var(--placeholder)]"}`}
        >
          {value ? formatDateLong(value) : "Elegir fecha"}
        </span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" aria-hidden onClick={() => setOpen(false)} />
          <div role="dialog" aria-label={label} className="absolute inset-x-0 top-full z-30 mt-2">
            <DateCalendar
              value={value}
              min={min}
              onSelect={(iso) => {
                onChange(iso);
                setOpen(false);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
