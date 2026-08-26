import { getSupabaseClient, SUPABASE_TABLES } from "@/lib/supabase/client";
import type { Patient, CreatePatientInput } from "@/lib/types/patient";
import { mockPatients } from "@/lib/mock/agenda-store";

/**
 * Repository de pacientes (OSCARE).
 *
 * Capa de acceso a datos. Los services son los únicos que deben consumirlo.
 * Si Supabase no está configurado, opera sobre un almacén de respaldo en memoria.
 *
 * El nombre real de la tabla se resuelve desde SUPABASE_TABLES, de modo que si
 * el Supabase de producción usa `patient_profile` (u otro nombre), basta con
 * configurar la variable de entorno correspondiente — sin cambiar este código.
 */

const TABLE = SUPABASE_TABLES.patients;

function genId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const patientRepository = {
  /** Lista todos los pacientes (orden alfabético). */
  async listPatients(): Promise<Patient[]> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return [...mockPatients].sort((a, b) =>
        a.full_name.localeCompare(b.full_name)
      );
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("full_name", { ascending: true });
    if (error) throw new Error(`patientRepository.listPatients: ${error.message}`);
    return (data ?? []) as Patient[];
  },

  /** Busca pacientes por nombre, email o teléfono. */
  async searchPatients(query: string): Promise<Patient[]> {
    const q = query.trim();
    if (!q) return this.listPatients();
    const supabase = getSupabaseClient();
    if (!supabase) {
      const lower = q.toLowerCase();
      return mockPatients.filter(
        (p) =>
          p.full_name.toLowerCase().includes(lower) ||
          (p.email ?? "").toLowerCase().includes(lower) ||
          (p.phone ?? "").toLowerCase().includes(lower)
      );
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .or(`full_name.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%`)
      .order("full_name", { ascending: true });
    if (error) throw new Error(`patientRepository.searchPatients: ${error.message}`);
    return (data ?? []) as Patient[];
  },

  /** Obtiene un paciente por id. */
  async getPatientById(id: string): Promise<Patient | null> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return mockPatients.find((p) => p.id === id) ?? null;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(`patientRepository.getPatientById: ${error.message}`);
    return (data as Patient) ?? null;
  },

  /** Crea un paciente nuevo. */
  async createPatient(input: CreatePatientInput): Promise<Patient> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const nowIso = new Date().toISOString();
      const patient: Patient = {
        id: genId(),
        full_name: input.full_name,
        email: input.email ?? null,
        phone: input.phone ?? null,
        birth_date: input.birth_date ?? null,
        sex: input.sex ?? null,
        notes: input.notes ?? null,
        created_at: nowIso,
        updated_at: nowIso,
      };
      mockPatients.push(patient);
      return patient;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .insert({
        full_name: input.full_name,
        email: input.email ?? null,
        phone: input.phone ?? null,
        birth_date: input.birth_date ?? null,
        sex: input.sex ?? null,
        notes: input.notes ?? null,
      })
      .select("*")
      .single();
    if (error) throw new Error(`patientRepository.createPatient: ${error.message}`);
    return data as Patient;
  },
};
