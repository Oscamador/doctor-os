import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  APPOINTMENT_STATUS_LABELS,
  PRECONSULT_STATUS_LABELS,
  type AppointmentStatus,
  type PreconsultStatus,
} from "@/lib/types/appointment";

/**
 * Badge visual para el estado de una cita y de su preconsulta.
 */

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  solicitada: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
  pendiente_pago: "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
  confirmada: "bg-blue-100 text-blue-800 ring-1 ring-blue-200",
  preconsulta_enviada: "bg-indigo-100 text-indigo-800 ring-1 ring-indigo-200",
  preconsulta_completada:
    "bg-violet-100 text-violet-800 ring-1 ring-violet-200",
  lista_para_consulta: "bg-teal-100 text-teal-800 ring-1 ring-teal-200",
  en_consulta: "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200",
  finalizada: "bg-green-100 text-green-800 ring-1 ring-green-200",
  cancelada: "bg-red-100 text-red-800 ring-1 ring-red-200",
};

const PRECONSULT_STYLES: Record<PreconsultStatus, string> = {
  no_aplica: "bg-slate-50 text-slate-500 ring-1 ring-slate-200",
  pendiente: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  enviada: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
  en_progreso: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  completada: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
};

export function AppointmentStatusBadge({
  status,
  className,
}: {
  status: AppointmentStatus;
  className?: string;
}) {
  return (
    <Badge
      variant="ghost"
      className={cn("h-6 px-2.5", STATUS_STYLES[status], className)}
    >
      {APPOINTMENT_STATUS_LABELS[status]}
    </Badge>
  );
}

export function PreconsultStatusBadge({
  status,
  className,
}: {
  status: PreconsultStatus;
  className?: string;
}) {
  return (
    <Badge
      variant="ghost"
      className={cn("h-6 px-2.5", PRECONSULT_STYLES[status], className)}
    >
      {PRECONSULT_STATUS_LABELS[status]}
    </Badge>
  );
}
