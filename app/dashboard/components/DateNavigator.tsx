"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { addDaysYmd, formatLongDate, isToday, todayYmd } from "@/lib/date-utils";

/**
 * Navegación entre días de la Agenda: día anterior, Hoy, día siguiente,
 * y la fecha seleccionada. También permite elegir una fecha con el input.
 */
export function DateNavigator({
  selectedDate,
  onChange,
}: {
  selectedDate: string;
  onChange: (dateYmd: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          aria-label="Día anterior"
          onClick={() => onChange(addDaysYmd(selectedDate, -1))}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant={isToday(selectedDate) ? "default" : "secondary"}
          size="sm"
          onClick={() => onChange(todayYmd())}
        >
          Hoy
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Día siguiente"
          onClick={() => onChange(addDaysYmd(selectedDate, 1))}
        >
          <ChevronRight />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <CalendarDays className="size-4 text-slate-400" />
        <span className="text-sm font-medium capitalize text-slate-700">
          {formatLongDate(selectedDate)}
        </span>
      </div>

      <input
        type="date"
        value={selectedDate}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        className="ml-auto h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm text-slate-700 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-label="Seleccionar fecha"
      />
    </div>
  );
}
