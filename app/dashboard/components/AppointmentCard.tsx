"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AppointmentStatusBadge,
  PreconsultStatusBadge,
} from "./AppointmentStatusBadge";
import { formatTime } from "@/lib/date-utils";
import {
  APPOINTMENT_TYPE_LABELS,
  APPOINTMENT_MODALITY_LABELS,
  type AppointmentWithPatient,
} from "@/lib/types/appointment";
import { patientFullName } from "@/lib/types/patient";
import { User, Video, MapPin, ExternalLink } from "lucide-react";

/**
 * Tarjeta de una cita en la Agenda.
 * Muestra: hora, paciente, tipo, modalidad, estado y estado de preconsulta.
 * Al hacer clic abre el detalle; incluye enlace directo al paciente.
 */
export function AppointmentCard({
  appointment,
  onOpen,
}: {
  appointment: AppointmentWithPatient;
  onOpen: (appointment: AppointmentWithPatient) => void;
}) {
  const { patient } = appointment;
  return (
    <Card
      className="cursor-pointer transition-colors hover:ring-foreground/20"
      onClick={() => onOpen(appointment)}
    >
      <div className="flex items-start gap-4 px-4">
        {/* Hora */}
        <div className="flex w-16 shrink-0 flex-col items-center">
          <span className="text-lg font-bold text-slate-900 tabular-nums">
            {formatTime(appointment.scheduled_at)}
          </span>
        </div>

        {/* Separador */}
        <div className="mt-1 h-12 w-px shrink-0 bg-slate-200" />

        {/* Datos */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <User className="size-4 shrink-0 text-slate-400" />
            <span className="truncate font-semibold text-slate-900">
              {patientFullName(patient)}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="h-6">
              {APPOINTMENT_TYPE_LABELS[appointment.appointment_type]}
            </Badge>
            <Badge variant="outline" className="h-6 gap-1">
              {appointment.modality === "virtual" ? (
                <Video className="size-3" />
              ) : (
                <MapPin className="size-3" />
              )}
              {APPOINTMENT_MODALITY_LABELS[appointment.modality]}
            </Badge>
            <AppointmentStatusBadge status={appointment.status} />
            <PreconsultStatusBadge status={appointment.preconsult_status} />
          </div>
        </div>

        {/* Enlace al paciente */}
        {patient && (
          <Link
            href={`/dashboard/patients/${patient.id}`}
            onClick={(e) => e.stopPropagation()}
            className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
            aria-label="Abrir paciente"
          >
            Paciente
            <ExternalLink className="size-3" />
          </Link>
        )}
      </div>
    </Card>
  );
}
