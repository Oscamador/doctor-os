import type { Patient } from "./patient";

/**
 * Tipos de la Agenda Clínica (OSCARE).
 *
 * Representa la tabla `appointments` en Supabase.
 */

/** Tipo de consulta. */
export type AppointmentType = "primera_consulta" | "seguimiento";

/** Modalidad de la cita. */
export type AppointmentModality = "presencial" | "virtual";

/**
 * Estados de la cita. Flujo esperado:
 * solicitada → pendiente_pago → confirmada → preconsulta_enviada →
 * preconsulta_completada → lista_para_consulta → en_consulta → finalizada
 * (cancelada es un estado terminal alterno)
 */
export type AppointmentStatus =
  | "solicitada"
  | "pendiente_pago"
  | "confirmada"
  | "preconsulta_enviada"
  | "preconsulta_completada"
  | "lista_para_consulta"
  | "en_consulta"
  | "finalizada"
  | "cancelada";

/**
 * Estado de la preconsulta. Se prepara para la integración futura con la
 * aplicación patient-pre-consult. NO se implementa la preconsulta aquí, solo
 * se rastrea su estado dentro de la cita.
 */
export type PreconsultStatus =
  | "no_aplica"
  | "pendiente"
  | "enviada"
  | "en_progreso"
  | "completada";

/** Cita tal como se almacena en la base de datos (tabla `appointments`, id bigint). */
export interface Appointment {
  id: number; // bigint
  patient_id: number; // bigint → patients.id
  scheduled_at: string; // timestamptz ISO — fecha y hora de la cita
  appointment_type: AppointmentType;
  modality: AppointmentModality;
  status: AppointmentStatus;
  preconsult_status: PreconsultStatus;
  /**
   * Referencia (token) al formulario de preconsulta que el paciente completó
   * en la app patient-pre-consult. Nullable: se rellena cuando existe una
   * preconsulta asociada. OSCARE NO modifica la app de preconsulta; solo guarda
   * esta referencia para vincularla.
   */
  preconsult_token: string | null;
  /** Id del formulario/registro de preconsulta, si la integración lo provee. */
  preconsult_form_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

/** Cita con los datos del paciente resueltos (join). */
export interface AppointmentWithPatient extends Appointment {
  patient: Patient | null;
}

/** Datos para crear una cita nueva. */
export interface CreateAppointmentInput {
  patient_id: number;
  scheduled_at: string;
  appointment_type: AppointmentType;
  modality: AppointmentModality;
  status?: AppointmentStatus;
  preconsult_status?: PreconsultStatus;
  preconsult_token?: string | null;
  preconsult_form_id?: string | null;
  notes?: string | null;
}

/** Orden canónico del flujo de estados de una cita. */
export const APPOINTMENT_STATUS_FLOW: AppointmentStatus[] = [
  "solicitada",
  "pendiente_pago",
  "confirmada",
  "preconsulta_enviada",
  "preconsulta_completada",
  "lista_para_consulta",
  "en_consulta",
  "finalizada",
];

/** Etiquetas legibles (ES) para los estados de la cita. */
export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  solicitada: "Solicitada",
  pendiente_pago: "Pendiente de pago",
  confirmada: "Confirmada",
  preconsulta_enviada: "Preconsulta enviada",
  preconsulta_completada: "Preconsulta completada",
  lista_para_consulta: "Lista para consulta",
  en_consulta: "En consulta",
  finalizada: "Finalizada",
  cancelada: "Cancelada",
};

/** Etiquetas legibles (ES) para el estado de la preconsulta. */
export const PRECONSULT_STATUS_LABELS: Record<PreconsultStatus, string> = {
  no_aplica: "No aplica",
  pendiente: "Preconsulta pendiente",
  enviada: "Preconsulta enviada",
  en_progreso: "Preconsulta en progreso",
  completada: "Preconsulta completada",
};

export const APPOINTMENT_TYPE_LABELS: Record<AppointmentType, string> = {
  primera_consulta: "Primera consulta",
  seguimiento: "Seguimiento",
};

export const APPOINTMENT_MODALITY_LABELS: Record<AppointmentModality, string> = {
  presencial: "Presencial",
  virtual: "Virtual",
};
