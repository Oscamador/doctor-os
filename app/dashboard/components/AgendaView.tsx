"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { DateNavigator } from "./DateNavigator";
import { AppointmentCard } from "./AppointmentCard";
import { NewAppointmentModal } from "./NewAppointmentModal";
import { AppointmentDetail } from "./AppointmentDetail";
import { appointmentService } from "@/lib/services/appointment.service";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { todayYmd } from "@/lib/date-utils";
import type { AppointmentWithPatient } from "@/lib/types/appointment";
import { Plus, CalendarX2, Loader2, Stethoscope } from "lucide-react";

/**
 * Vista principal de la Agenda Clínica de OSCARE.
 * Orquesta navegación por día, listado de citas, creación y detalle.
 * Toda la lógica de datos pasa por appointmentService (UI -> Service -> Repo).
 */
export function AgendaView() {
  const [selectedDate, setSelectedDate] = useState<string>(todayYmd());
  const [appointments, setAppointments] = useState<AppointmentWithPatient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newOpen, setNewOpen] = useState(false);
  const [detail, setDetail] = useState<AppointmentWithPatient | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Recarga usada por los handlers (crear cita, cambiar estado). Al invocarse
  // desde eventos de UI, las actualizaciones de estado están permitidas.
  const reload = useCallback(async () => {
    try {
      const list = await appointmentService.getAppointmentsByDate(selectedDate);
      setAppointments(list);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al cargar la agenda.");
    } finally {
      setLoading(false);
    }
  }, [selectedDate]);

  // Carga inicial y al cambiar de fecha. La actualización de estado ocurre
  // después del await (asíncrona), evitando renders en cascada.
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list =
          await appointmentService.getAppointmentsByDate(selectedDate);
        if (active) {
          setAppointments(list);
          setError(null);
        }
      } catch (e) {
        if (active)
          setError(
            e instanceof Error ? e.message : "Error al cargar la agenda."
          );
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [selectedDate]);

  function openDetail(appt: AppointmentWithPatient) {
    setDetail(appt);
    setDetailOpen(true);
  }

  function handleDateChange(dateYmd: string) {
    setLoading(true);
    setSelectedDate(dateYmd);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Encabezado */}
      <header className="mb-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Stethoscope className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900">
                AGENDA OSCARE
              </h1>
              <p className="text-sm text-slate-500">
                Agenda clínica del Dr. Oscar Amador
              </p>
            </div>
          </div>
          <Button onClick={() => setNewOpen(true)} className="shrink-0">
            <Plus className="size-4" />
            Nueva cita
          </Button>
        </div>

        {!isSupabaseConfigured() && (
          <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800 ring-1 ring-amber-200">
            Modo demostración: Supabase no está configurado. Se muestran datos
            de ejemplo en memoria. Configura las variables{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> y{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> para conectar la base de
            datos real.
          </p>
        )}
      </header>

      {/* Navegación por fecha */}
      <div className="mb-6 rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <DateNavigator
          selectedDate={selectedDate}
          onChange={handleDateChange}
        />
      </div>

      {/* Listado de citas */}
      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-slate-400">
          <Loader2 className="size-5 animate-spin" />
          Cargando agenda…
        </div>
      ) : error ? (
        <div className="rounded-xl bg-red-50 px-4 py-6 text-center text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      ) : appointments.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 py-16 text-center">
          <CalendarX2 className="size-10 text-slate-300" />
          <div>
            <p className="font-medium text-slate-700">
              No hay citas para este día
            </p>
            <p className="text-sm text-slate-400">
              Crea una nueva cita para comenzar.
            </p>
          </div>
          <Button variant="outline" onClick={() => setNewOpen(true)}>
            <Plus className="size-4" />
            Nueva cita
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-slate-500">
            {appointments.length}{" "}
            {appointments.length === 1 ? "cita" : "citas"} programadas
          </p>
          {appointments.map((appt) => (
            <AppointmentCard
              key={appt.id}
              appointment={appt}
              onOpen={openDetail}
            />
          ))}
        </div>
      )}

      {/* Modales */}
      <NewAppointmentModal
        key={`new-appointment-${newOpen}`}
        open={newOpen}
        onOpenChange={setNewOpen}
        defaultDate={selectedDate}
        onCreated={reload}
      />
      <AppointmentDetail
        appointment={detail}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onUpdated={() => {
          reload();
          // Refresca el detalle abierto con el estado más reciente.
          if (detail) {
            appointmentService.getById(detail.id).then((updated) => {
              if (updated) setDetail(updated);
            });
          }
        }}
      />
    </div>
  );
}
