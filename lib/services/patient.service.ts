import { patientRepository } from "@/lib/repositories/patient.repository";
import type {
  Patient,
  PatientProfile,
  CreatePatientInput,
} from "@/lib/types/patient";

/**
 * Service de pacientes (OSCARE).
 *
 * Capa de lógica de negocio. La UI SOLO debe consumir services, nunca el
 * repository ni Supabase directamente. Trabaja sobre el esquema real
 * (patients.id bigint → number; contacto en patient_profile).
 */
export const patientService = {
  listPatients(): Promise<Patient[]> {
    return patientRepository.listPatients();
  },

  searchPatients(query: string): Promise<Patient[]> {
    return patientRepository.searchPatients(query);
  },

  getById(id: number): Promise<Patient | null> {
    return patientRepository.getPatientById(id);
  },

  /** Perfil secundario (contacto, etc.) desde patient_profile. */
  getProfile(patientId: number): Promise<PatientProfile | null> {
    return patientRepository.getPatientProfile(patientId);
  },

  createPatient(input: CreatePatientInput): Promise<Patient> {
    const firstName = input.first_name?.trim();
    const lastName = input.last_name?.trim();
    if (!firstName || !lastName) {
      throw new Error("El nombre y el apellido del paciente son obligatorios.");
    }
    return patientRepository.createPatient({
      ...input,
      first_name: firstName,
      last_name: lastName,
    });
  },
};
