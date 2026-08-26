import type { Patient } from "@/lib/types/patient";
import type { Appointment } from "@/lib/types/appointment";

/**
 * Almacén de respaldo EN MEMORIA para la Agenda Clínica.
 *
 * Se usa ÚNICAMENTE cuando no hay credenciales de Supabase configuradas
 * (previews, build, desarrollo local sin BD). Permite que la Agenda cargue,
 * cree citas y actualice estados de forma funcional para demostración.
 *
 * Con Supabase configurado, este almacén NO se utiliza: los repositories van
 * directo a la base de datos.
 *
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
    id: "11111111-1111-1111-1111-111111111111",
    full_name: "María González Herrera",
    email: "maria.gonzalez@example.com",
    phone: "+503 7000 1111",
    birth_date: "1985-04-12",
    sex: "femenino",
    notes: "Paciente con hipotiroidismo en control.",
    created_at: now,
    updated_at: now,
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    full_name: "Carlos Rodríguez Peña",
    email: "carlos.rodriguez@example.com",
    phone: "+503 7000 2222",
    birth_date: "1979-09-30",
    sex: "masculino",
    notes: "Diabetes tipo 2, primera valoración.",
    created_at: now,
    updated_at: now,
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    full_name: "Ana Lucía Martínez",
    email: "ana.martinez@example.com",
    phone: "+503 7000 3333",
    birth_date: "1992-01-18",
    sex: "femenino",
    notes: null,
    created_at: now,
    updated_at: now,
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: "aaaaaaa1-0000-0000-0000-000000000001",
    patient_id: "11111111-1111-1111-1111-111111111111",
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
    id: "aaaaaaa1-0000-0000-0000-000000000002",
    patient_id: "22222222-2222-2222-2222-222222222222",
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
    id: "aaaaaaa1-0000-0000-0000-000000000003",
    patient_id: "33333333-3333-3333-3333-333333333333",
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
