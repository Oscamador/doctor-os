/**
 * Utilidades de fecha para la Agenda (OSCARE). Trabaja en hora local.
 */

/** Convierte una fecha a formato YYYY-MM-DD en hora local. */
export function toYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** YYYY-MM-DD de hoy (hora local). */
export function todayYmd(): string {
  return toYmd(new Date());
}

/** Suma (o resta) días a una fecha YYYY-MM-DD y devuelve YYYY-MM-DD. */
export function addDaysYmd(dateYmd: string, days: number): string {
  const d = new Date(`${dateYmd}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toYmd(d);
}

/** Etiqueta larga en español, p. ej. "martes, 25 de agosto de 2026". */
export function formatLongDate(dateYmd: string): string {
  const d = new Date(`${dateYmd}T00:00:00`);
  return d.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Hora HH:MM a partir de un timestamp ISO (hora local). */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Combina fecha YYYY-MM-DD y hora HH:MM en un ISO string (hora local). */
export function combineDateTimeToIso(dateYmd: string, timeHm: string): string {
  return new Date(`${dateYmd}T${timeHm}:00`).toISOString();
}

/** true si el YMD corresponde a hoy. */
export function isToday(dateYmd: string): boolean {
  return dateYmd === todayYmd();
}
