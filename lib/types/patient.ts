/**
 * Tipos del paciente (OSCARE).
 *
 * Representa la tabla `patients` en Supabase. Se reutiliza `patients.id` como
 * clave para relacionar citas (appointments) y consultas (consultations).
 */

export interface Patient {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  birth_date: string | null; // YYYY-MM-DD
  sex: "masculino" | "femenino" | "otro" | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

/** Datos necesarios para crear un paciente nuevo. */
export interface CreatePatientInput {
  full_name: string;
  email?: string | null;
  phone?: string | null;
  birth_date?: string | null;
  sex?: Patient["sex"];
  notes?: string | null;
}
