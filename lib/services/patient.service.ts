import { patientRepository } from "@/lib/repositories/patient.repository";
import type { Patient, CreatePatientInput } from "@/lib/types/patient";

/**
 * Service de pacientes (OSCARE).
 *
 * Capa de lógica de negocio. La UI SOLO debe consumir services, nunca el
 * repository ni Supabase directamente.
 */
export const patientService = {
  listPatients(): Promise<Patient[]> {
    return patientRepository.listPatients();
  },

  searchPatients(query: string): Promise<Patient[]> {
    return patientRepository.searchPatients(query);
  },

  getById(id: string): Promise<Patient | null> {
    return patientRepository.getPatientById(id);
  },

  createPatient(input: CreatePatientInput): Promise<Patient> {
    const fullName = input.full_name?.trim();
    if (!fullName) {
      throw new Error("El nombre del paciente es obligatorio.");
    }
    return patientRepository.createPatient({ ...input, full_name: fullName });
  },
};
