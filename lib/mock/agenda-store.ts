import type { Patient, PatientProfile } from "@/lib/types/patient";
import type { Appointment } from "@/lib/types/appointment";

/**
 * Almacén de respaldo EN MEMORIA para la Agenda Clínica.
 *
 * Se usa ÚNICAMENTE cuando no hay credenciales de Supabase configuradas
 * (previews, build, desarrollo local sin BD). Permite que la Agenda cargue,
 * cree citas y actualice estados de forma funcional para demostración.
 *
 * Con Supabase configurado, este almacén NO se utiliza: los repositories van
 * directo a la base de datos real.
 *
 * Refleja el esquema REAL: `patients` (id bigint → number) y `patient_profile`.
 * Los datos viven a nivel de módulo, por lo que persisten durante la sesión
 * del navegador pero se reinician al recargar la app.
 */

function iso(dateOffsetDays: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dateOffsetDays);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

const now = new Date().toISOString();

export const mockPatients: Patient[] = [
  {
    id: 1,
    medical_record_number: "MRN-0001",
    first_name: "María",
    last_name: "González Herrera",
    birth_date: "1985-04-12",
    sex: "femenino",
    active: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: 2,
    medical_record_number: "MRN-0002",
    first_name: "Carlos",
    last_name: "Rodríguez Peña",
    birth_date: "1979-09-30",
    sex: "masculino",
    active: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: 3,
    medical_record_number: "MRN-0003",
    first_name: "Ana Lucía",
    last_name: "Martínez",
    birth_date: "1992-01-18",
    sex: "femenino",
    active: true,
    created_at: now,
    updated_at: now,
  },
];

export const mockPatientProfiles: PatientProfile[] = [
  {
    id: 1,
    patient_id: 1,
    profile_photo: null,
    profession: "Docente",
    marital_status: null,
    nationality: null,
    phone: "+503 7000 1111",
    email: "maria.gonzalez@example.com",
    address: null,
    city: null,
    country: null,
    emergency_contact: null,
    emergency_phone: null,
    notes: "Paciente con hipotiroidismo en control.",
    created_at: now,
    updated_at: now,
  },
  {
    id: 2,
    patient_id: 2,
    profile_photo: null,
    profession: null,
    marital_status: null,
    nationality: null,
    phone: "+503 7000 2222",
    email: "carlos.rodriguez@example.com",
    address: null,
    city: null,
    country: null,
    emergency_contact: null,
    emergency_phone: null,
    notes: "Diabetes tipo 2, primera valoración.",
    created_at: now,
    updated_at: now,
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 1,
    patient_id: 1,
    scheduled_at: iso(0, 9, 0),
    appointment_type: "seguimiento",
    modality: "presencial",
    status: "confirmada",
    preconsult_status: "completada",
    preconsult_token: null,
    preconsult_form_id: null,
    notes: "Revisión de perfil tiroideo.",
    created_at: now,
    updated_at: now,
  },
  {
    id: 2,
    patient_id: 2,
    scheduled_at: iso(0, 10, 30),
    appointment_type: "primera_consulta",
    modality: "presencial",
    status: "preconsulta_enviada",
    preconsult_status: "enviada",
    preconsult_token: null,
    preconsult_form_id: null,
    notes: "Primera valoración por diabetes.",
    created_at: now,
    updated_at: now,
  },
  {
    id: 3,
    patient_id: 3,
    scheduled_at: iso(0, 15, 0),
    appointment_type: "seguimiento",
    modality: "virtual",
    status: "pendiente_pago",
    preconsult_status: "pendiente",
    preconsult_token: null,
    preconsult_form_id: null,
    notes: null,
    created_at: now,
    updated_at: now,
  },
];

/** Secuencia para IDs numéricos en modo demo. */
let seq = 1000;
export function nextMockId(): number {
  seq += 1;
  return seq;
}
