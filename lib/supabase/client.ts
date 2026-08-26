import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase para el navegador (OSCARE).
 *
 * Arquitectura: UI -> Service -> Repository -> Supabase.
 * Este módulo expone el cliente Supabase que consumen los repositories.
 *
 * Si las variables de entorno de Supabase no están configuradas, el cliente
 * será `null`. En ese caso los repositories utilizan un almacén local de
 * respaldo (mock) para que la Agenda siga funcionando en entornos sin
 * conexión a la base de datos (previews, build, desarrollo local).
 *
 * NOTA de seguridad: aquí SOLO se usa la anon key pública. Las tablas clínicas
 * deben permanecer protegidas por RLS en Supabase.
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Nombres REALES de las tablas en el Supabase de OSCARE.
 *
 * El proyecto Supabase de producción puede usar nombres distintos a los
 * predeterminados (por ejemplo `patient_profile` en lugar de `patients`).
 * Para adaptarse SIN cambiar código, cada nombre de tabla se puede sobreescribir
 * mediante variables de entorno. Si no se definen, se usan los valores por
 * defecto que crea la migración `0001_agenda_clinica.sql`.
 *
 * Ejemplo en `.env.local`:
 *   NEXT_PUBLIC_SUPABASE_PATIENTS_TABLE=patient_profile
 */
export const SUPABASE_TABLES = {
  patients:
    process.env.NEXT_PUBLIC_SUPABASE_PATIENTS_TABLE?.trim() || "patients",
  patientProfile:
    process.env.NEXT_PUBLIC_SUPABASE_PATIENT_PROFILE_TABLE?.trim() ||
    "patient_profile",
  appointments:
    process.env.NEXT_PUBLIC_SUPABASE_APPOINTMENTS_TABLE?.trim() ||
    "appointments",
  consultations:
    process.env.NEXT_PUBLIC_SUPABASE_CONSULTATIONS_TABLE?.trim() ||
    "consultations",
} as const;

let browserClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!browserClient) {
    browserClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return browserClient;
}

/** Indica si hay una conexión real a Supabase configurada. */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}
