import { appointmentRepository } from "@/lib/repositories/appointment.repository";
import type {
  Appointment,
  AppointmentWithPatient,
  AppointmentStatus,
  CreateAppointmentInput,
  PreconsultStatus,
} from "@/lib/types/appointment";

/**
 * Service de la Agenda / citas (OSCARE).
 *
 * Capa de lógica de negocio. La UI SOLO debe consumir este service.
 * Arquitectura: UI -> Service -> Repository -> Supabase.
 */
export const appointmentService = {
  /** Citas de un día específico (YYYY-MM-DD). */
  getAppointmentsByDate(dateYmd: string): Promise<AppointmentWithPatient[]> {
    return appointmentRepository.getAppointmentsByDate(dateYmd);
  },

  /** Cita por id con datos del paciente. */
  getById(id: string): Promise<AppointmentWithPatient | null> {
    return appointmentRepository.getAppointmentById(id);
  },

  /** Crea una cita nueva. Valida datos mínimos. */
  createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
    if (!input.patient_id) {
      throw new Error("Debe seleccionar un paciente para la cita.");
    }
    if (!input.scheduled_at) {
      throw new Error("Debe indicar la fecha y hora de la cita.");
    }
    return appointmentRepository.createAppointment(input);
  },

  /** Cambia el estado de una cita. */
  updateStatus(id: string, status: AppointmentStatus): Promise<Appointment> {
    return appointmentRepository.updateAppointmentStatus(id, status);
  },

  /** Cambia el estado de la preconsulta de una cita (integración futura). */
  updatePreconsultStatus(
    id: string,
    status: PreconsultStatus
  ): Promise<Appointment> {
    return appointmentRepository.updatePreconsultStatus(id, status);
  },

  /**
   * Vincula una cita con un formulario de preconsulta (patient-pre-consult).
   * Punto de integración: guarda el token y/o el id del formulario generado.
   */
  updatePreconsultReference(
    id: string,
    ref: { preconsult_token?: string | null; preconsult_form_id?: string | null }
  ): Promise<Appointment> {
    return appointmentRepository.updatePreconsultReference(id, ref);
  },
};
