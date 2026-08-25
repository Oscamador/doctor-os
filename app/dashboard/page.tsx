import type { Metadata } from "next";
import { AgendaView } from "./components/AgendaView";

export const metadata: Metadata = {
  title: "Agenda OSCARE · Dr. Oscar Amador",
  description: "Agenda clínica de la plataforma OSCARE.",
};

/**
 * Ruta principal del panel clínico de OSCARE: la Agenda Clínica.
 */
export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <AgendaView />
    </main>
  );
}
