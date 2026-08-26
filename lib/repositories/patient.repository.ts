import { getSupabaseClient, SUPABASE_TABLES } from "@/lib/supabase/client";
import type {
  Patient,
  PatientProfile,
  CreatePatientInput,
} from "@/lib/types/patient";
import { mockPatients, mockPatientProfiles, nextMockId } from "@/lib/mock/agenda-store";

/**
 * Repository de pacientes (OSCARE).
 *
 * Capa de acceso a datos. Los services son los únicos que deben consumirlo.
 * Si Supabase no está configurado, opera sobre un almacén de respaldo en memoria.
 *
 * Esquema REAL:
 *   patients        → id bigint, medical_record_number, first_name, last_name,
 *                     birth_date, sex, active, created_at, updated_at
 *   patient_profile → perfil secundario 1:1 por patient_id (contacto, etc.)
 *
 * Los nombres de tabla se resuelven desde SUPABASE_TABLES (configurables por
 * variables de entorno) sin cambiar este código.
 */

const TABLE = SUPABASE_TABLES.patients;
const PROFILE_TABLE = SUPABASE_TABLES.patientProfile;

export const patientRepository = {
  /** Lista todos los pacientes activos (orden alfabético por apellido/nombre). */
  async listPatients(): Promise<Patient[]> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return [...mockPatients].sort((a, b) =>
        `${a.last_name} ${a.first_name}`.localeCompare(
          `${b.last_name} ${b.first_name}`
        )
      );
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("last_name", { ascending: true })
      .order("first_name", { ascending: true });
    if (error) throw new Error(`patientRepository.listPatients: ${error.message}`);
    return (data ?? []) as Patient[];
  },

  /** Busca pacientes por nombre, apellido o número de expediente. */
  async searchPatients(query: string): Promise<Patient[]> {
    const q = query.trim();
    if (!q) return this.listPatients();
    const supabase = getSupabaseClient();
    if (!supabase) {
      const lower = q.toLowerCase();
      return mockPatients.filter(
        (p) =>
          p.first_name.toLowerCase().includes(lower) ||
          p.last_name.toLowerCase().includes(lower) ||
          `${p.first_name} ${p.last_name}`.toLowerCase().includes(lower) ||
          p.medical_record_number.toLowerCase().includes(lower)
      );
    }
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .or(
        `first_name.ilike.%${q}%,last_name.ilike.%${q}%,medical_record_number.ilike.%${q}%`
      )
      .order("last_name", { ascending: true });
    if (error) throw new Error(`patientRepository.searchPatients: ${error.message}`);
    return (data ?? []) as Patient[];
  },

  /** Obtiene un paciente por id (bigint). */
  async getPatientById(id: number): Promise<Patient | null> {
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

  /** Obtiene el perfil secundario (patient_profile) por patient_id. */
  async getPatientProfile(patientId: number): Promise<PatientProfile | null> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return mockPatientProfiles.find((p) => p.patient_id === patientId) ?? null;
    }
    const { data, error } = await supabase
      .from(PROFILE_TABLE)
      .select("*")
      .eq("patient_id", patientId)
      .maybeSingle();
    if (error)
      throw new Error(`patientRepository.getPatientProfile: ${error.message}`);
    return (data as PatientProfile) ?? null;
  },

  /** Crea un paciente nuevo en `patients`. */
  async createPatient(input: CreatePatientInput): Promise<Patient> {
    const mrn =
      input.medical_record_number?.trim() || `MRN-${Date.now()}`;
    const supabase = getSupabaseClient();
    if (!supabase) {
      const nowIso = new Date().toISOString();
      const patient: Patient = {
        id: nextMockId(),
        medical_record_number: mrn,
        first_name: input.first_name,
        last_name: input.last_name,
        birth_date: input.birth_date ?? null,
        sex: input.sex ?? "",
        active: true,
        created_at: nowIso,
        updated_at: nowIso,
      };
      mockPatients.push(patient);
      return patient;
    }
    const { data, error } = await supabase
      .from(TABLE)
      .insert({
        medical_record_number: mrn,
        first_name: input.first_name,
        last_name: input.last_name,
        birth_date: input.birth_date ?? null,
        sex: input.sex ?? "",
        active: true,
      })
      .select("*")
      .single();
    if (error) throw new Error(`patientRepository.createPatient: ${error.message}`);
    return data as Patient;
  },
};
