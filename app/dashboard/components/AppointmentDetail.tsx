"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AppointmentStatusBadge,
  PreconsultStatusBadge,
} from "./AppointmentStatusBadge";
import { appointmentService } from "@/lib/services/appointment.service";
import { formatTime } from "@/lib/date-utils";
import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_STATUS_FLOW,
  APPOINTMENT_TYPE_LABELS,
  APPOINTMENT_MODALITY_LABELS,
  type AppointmentWithPatient,
  type AppointmentStatus,
} from "@/lib/types/appointment";
import { patientFullName } from "@/lib/types/patient";
import { User, ExternalLink, Loader2, ArrowRight, XCircle } from "lucide-react";

/**
 * Detalle de una cita. Muestra toda la información, permite cambiar el estado
 * (avanzar en el flujo o elegir cualquier estado) y enlaza al perfil del paciente.
 */
export function AppointmentDetail({
  appointment,
  open,
  onOpenChange,
  onUpdated,
}: {
  appointment: AppointmentWithPatient | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!appointment) return null;
  const { patient } = appointment;

  const currentIndex = APPOINTMENT_STATUS_FLOW.indexOf(appointment.status);
  const nextStatus =
    currentIndex >= 0 && currentIndex < APPOINTMENT_STATUS_FLOW.length - 1
      ? APPOINTMENT_STATUS_FLOW[currentIndex + 1]
      : null;

  async function changeStatus(status: AppointmentStatus) {
    if (!appointment) return;
    setError(null);
    setSaving(true);
    try {
      await appointmentService.updateStatus(appointment.id, status);
      onUpdated();
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo actualizar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-lg font-bold tabular-nums text-slate-900">
              {formatTime(appointment.scheduled_at)}
            </span>
            <span className="text-slate-400">·</span>
            <span className="flex items-center gap-1.5">
              <User className="size-4 text-slate-400" />
              {patientFullName(patient)}
            </span>
          </DialogTitle>
          <DialogDescription>Detalle de la cita clínica.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="h-6">
              {APPOINTMENT_TYPE_LABELS[appointment.appointment_type]}
            </Badge>
            <Badge variant="outline" className="h-6">
              {APPOINTMENT_MODALITY_LABELS[appointment.modality]}
            </Badge>
            <AppointmentStatusBadge status={appointment.status} />
            <PreconsultStatusBadge status={appointment.preconsult_status} />
          </div>

          {appointment.notes && (
            <div className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600 ring-1 ring-slate-200">
              {appointment.notes}
            </div>
          )}

          {patient && (
            <Link
              href={`/dashboard/patients/${patient.id}`}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline"
            >
              Abrir perfil del paciente
              <ExternalLink className="size-3.5" />
            </Link>
          )}

          {/* Cambio de estado */}
          <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
            <span className="text-xs font-medium text-slate-600">
              Estado de la cita
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {nextStatus && (
                <Button
                  size="sm"
                  onClick={() => changeStatus(nextStatus)}
                  disabled={saving}
                >
                  {saving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ArrowRight className="size-4" />
                  )}
                  Avanzar a: {APPOINTMENT_STATUS_LABELS[nextStatus]}
                </Button>
              )}
              {appointment.status !== "cancelada" && (
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => changeStatus("cancelada")}
                  disabled={saving}
                >
                  <XCircle className="size-4" />
                  Cancelar cita
                </Button>
              )}
            </div>

            <label className="mt-1 text-xs font-medium text-slate-600">
              O selecciona un estado específico
            </label>
            <select
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm text-slate-700 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              value={appointment.status}
              onChange={(e) => changeStatus(e.target.value as AppointmentStatus)}
              disabled={saving}
            >
              {(
                [...APPOINTMENT_STATUS_FLOW, "cancelada"] as AppointmentStatus[]
              ).map((s) => (
                <option key={s} value={s}>
                  {APPOINTMENT_STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cerrar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
