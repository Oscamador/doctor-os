/**
 * Tipos del paciente (OSCARE).
 *
 * Reflejan el esquema REAL de Supabase de OSCARE:
 *
 *   patients          → datos clínicos base del paciente (id bigint)
 *   patient_profile   → perfil secundario (contacto, foto, etc.) 1:1 por patient_id
 *
 * IMPORTANTE:
 * - Los IDs son `bigint` en Supabase → se modelan como `number` en TypeScript.
 * - `patient_profile` NO sustituye a `patients`; es información adicional
 *   relacionada por `patient_profile.patient_id = patients.id`.
 * - Se reutiliza `patients.id` como clave para relacionar citas (appointments)
 *   y consultas (consultations).
 */

/** Tabla real `patients`. */
export interface Patient {
  id: number; // bigint
  medical_record_number: string;
  first_name: string;
  last_name: string;
  birth_date: string | null; // date (YYYY-MM-DD)
  sex: string;
  active: boolean;
  created_at?: string;
  updated_at?: string;
}

/** Tabla real `patient_profile` (perfil secundario 1:1 con patients). */
export interface PatientProfile {
  id: number; // bigint
  patient_id: number; // bigint → patients.id
  profile_photo: string | null;
  profession: string | null;
  marital_status: string | null;
  nationality: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  emergency_contact: string | null;
  emergency_phone: string | null;
  notes: string | null;
  created_at?: string;
  updated_at?: string;
}

/**
 * Datos necesarios para crear un paciente nuevo en `patients`.
 * Los campos de contacto (email/phone/etc.) pertenecen a `patient_profile` y
 * se gestionan por separado; no se piden aquí para la Agenda.
 */
export interface CreatePatientInput {
  first_name: string;
  last_name: string;
  sex?: string;
  /** Si no se provee, el repository genera uno único. */
  medical_record_number?: string;
  birth_date?: string | null;
}

/** Nombre completo legible del paciente. */
export function patientFullName(
  patient: Pick<Patient, "first_name" | "last_name"> | null | undefined
): string {
  if (!patient) return "Paciente sin asignar";
  return `${patient.first_name} ${patient.last_name}`.trim();
}
