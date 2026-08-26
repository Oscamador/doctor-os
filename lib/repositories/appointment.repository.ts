import { getSupabaseClient, SUPABASE_TABLES } from "@/lib/supabase/client";
import type {
  Appointment,
  AppointmentWithPatient,
  AppointmentStatus,
  CreateAppointmentInput,
  PreconsultStatus,
} from "@/lib/types/appointment";
import type { Patient } from "@/lib/types/patient";
import { mockAppointments, mockPatients } from "@/lib/mock/agenda-store";

/**
 * Repository de citas / Agenda (OSCARE).
 *
 * Capa de acceso a datos. Los services son los únicos que deben consumirlo.
 * Si Supabase no está configurado, opera sobre un almacén de respaldo en memoria.
 *
 * Los nombres reales de tabla se resuelven desde SUPABASE_TABLES para poder
 * adaptarse al esquema de producción (p. ej. `patient_profile`) por variables
 * de entorno, sin cambiar este código.
 */

const TABLE = SUPABASE_TABLES.appointments;

/**
 * Selección con el paciente embebido (join). Usa el nombre real de la tabla de
 * pacientes; el alias `patient` mantiene estable la forma AppointmentWithPatient.
 */
const SELECT_WITH_PATIENT = `*, patient:${SUPABASE_TABLES.patients}(*)`;

function genId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** Rango [inicio, fin) del día local para una fecha YYYY-MM-DD. */
function dayRange(dateYmd: string): { start: string; end: string } {
  const start = new Date(`${dateYmd}T00:00:00`);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start: start.toISOString(), end: end.toISOString() };
}

function attachPatient(appt: Appointment): AppointmentWithPatient {
  const patient = mockPatients.find((p) => p.id === appt.patient_id) ?? null;
  return { ...appt, patient };
}

export const appointmentRepository = {
  /** Obtiene las citas de un día específico (YYYY-MM-DD), con datos del paciente. */
  async getAppointmentsByDate(dateYmd: string): Promise<AppointmentWithPatient[]> {
    const { start, end } = dayRange(dateYmd);
    const supabase = getSupabaseClient();
    if (!supabase) {
      return mockAppointments
        .filter((a) => a.scheduled_at >= start && a.scheduled_at < end)
        .map(attachPatient)
        .sort((a, b) => a.scheduled_at.localeCompare(b.scheduled_at));
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select(SELECT_WITH_PATIENT)
      .gte("scheduled_at", start)
      .lt("scheduled_at", end)
      .order("scheduled_at", { ascending: true });
    if (error)
      throw new Error(`appointmentRepository.getAppointmentsByDate: ${error.message}`);
    return (data ?? []) as unknown as AppointmentWithPatient[];
  },

  /** Obtiene una cita por id, incluyendo los datos del paciente. */
  async getAppointmentById(id: string): Promise<AppointmentWithPatient | null> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const appt = mockAppointments.find((a) => a.id === id);
      return appt ? attachPatient(appt) : null;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select(SELECT_WITH_PATIENT)
      .eq("id", id)
      .maybeSingle();
    if (error)
      throw new Error(`appointmentRepository.getAppointmentById: ${error.message}`);
    return (data as unknown as AppointmentWithPatient) ?? null;
  },

  /** Crea una cita nueva. */
  async createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const nowIso = new Date().toISOString();
      const appt: Appointment = {
        id: genId(),
        patient_id: input.patient_id,
        scheduled_at: input.scheduled_at,
        appointment_type: input.appointment_type,
        modality: input.modality,
        status: input.status ?? "solicitada",
        preconsult_status: input.preconsult_status ?? "no_aplica",
        preconsult_token: input.preconsult_token ?? null,
        preconsult_form_id: input.preconsult_form_id ?? null,
        notes: input.notes ?? null,
        created_at: nowIso,
        updated_at: nowIso,
      };
      mockAppointments.push(appt);
      return appt;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .insert({
        patient_id: input.patient_id,
        scheduled_at: input.scheduled_at,
        appointment_type: input.appointment_type,
        modality: input.modality,
        status: input.status ?? "solicitada",
        preconsult_status: input.preconsult_status ?? "no_aplica",
        preconsult_token: input.preconsult_token ?? null,
        preconsult_form_id: input.preconsult_form_id ?? null,
        notes: input.notes ?? null,
      })
      .select("*")
      .single();
    if (error)
      throw new Error(`appointmentRepository.createAppointment: ${error.message}`);
    return data as Appointment;
  },

  /** Actualiza el estado de una cita. */
  async updateAppointmentStatus(
    id: string,
    status: AppointmentStatus
  ): Promise<Appointment> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const appt = mockAppointments.find((a) => a.id === id);
      if (!appt) throw new Error("Cita no encontrada");
      appt.status = status;
      appt.updated_at = new Date().toISOString();
      return appt;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .update({ status })
      .eq("id", id)
      .select("*")
      .single();
    if (error)
      throw new Error(`appointmentRepository.updateAppointmentStatus: ${error.message}`);
    return data as Appointment;
  },

  /** Actualiza el estado de la preconsulta de una cita (integración futura). */
  async updatePreconsultStatus(
    id: string,
    preconsultStatus: PreconsultStatus
  ): Promise<Appointment> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const appt = mockAppointments.find((a) => a.id === id);
      if (!appt) throw new Error("Cita no encontrada");
      appt.preconsult_status = preconsultStatus;
      appt.updated_at = new Date().toISOString();
      return appt;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .update({ preconsult_status: preconsultStatus })
      .eq("id", id)
      .select("*")
      .single();
    if (error)
      throw new Error(`appointmentRepository.updatePreconsultStatus: ${error.message}`);
    return data as Appointment;
  },

  /**
   * Vincula una cita con el formulario de preconsulta completado por el paciente
   * (integración con patient-pre-consult). Guarda token y/o id de formulario y
   * puede actualizar el estado de preconsulta. NO modifica la app de preconsulta
   * ni convierte datos del paciente en información médica.
   */
  async updatePreconsultReference(
    id: string,
    ref: {
      preconsult_token?: string | null;
      preconsult_form_id?: string | null;
      preconsult_status?: PreconsultStatus;
    }
  ): Promise<Appointment> {
    const patch: Record<string, unknown> = {};
    if (ref.preconsult_token !== undefined)
      patch.preconsult_token = ref.preconsult_token;
    if (ref.preconsult_form_id !== undefined)
      patch.preconsult_form_id = ref.preconsult_form_id;
    if (ref.preconsult_status !== undefined)
      patch.preconsult_status = ref.preconsult_status;

    const supabase = getSupabaseClient();
    if (!supabase) {
      const appt = mockAppointments.find((a) => a.id === id);
      if (!appt) throw new Error("Cita no encontrada");
      if (ref.preconsult_token !== undefined)
        appt.preconsult_token = ref.preconsult_token ?? null;
      if (ref.preconsult_form_id !== undefined)
        appt.preconsult_form_id = ref.preconsult_form_id ?? null;
      if (ref.preconsult_status !== undefined)
        appt.preconsult_status = ref.preconsult_status;
      appt.updated_at = new Date().toISOString();
      return appt;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .update(patch)
      .eq("id", id)
      .select("*")
      .single();
    if (error)
      throw new Error(
        `appointmentRepository.updatePreconsultReference: ${error.message}`
      );
    return data as Appointment;
  },
};

// Re-export por conveniencia de tipos usados por consumidores del repository.
export type { Patient };
