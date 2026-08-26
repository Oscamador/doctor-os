import type { Patient } from "./patient";

/**
 * Tipos de la Consulta Médica (OSCARE).
 *
 * IMPORTANTE: Este archivo prepara la ESTRUCTURA del modelo de la consulta
 * médica. El flujo completo de consulta NO se implementa todavía en esta
 * entrega (Agenda Clínica).
 *
 * Regla clínica clave: la información proporcionada por el paciente (vía
 * preconsulta) se mantiene SEPARADA de la información introducida por el
 * médico. Nunca se convierten automáticamente las respuestas del paciente en
 * diagnósticos.
 */

/**
 * Sección "Información proporcionada por el paciente".
 *
 * Espacio reservado para recibir posteriormente los datos de la aplicación
 * patient-pre-consult. La app de preconsulta NO se modifica; OSCARE solo
 * queda preparado para recibir esta información.
 *
 * Los campos se dejan como registro genérico (clave/valor + texto libre) para
 * no acoplar OSCARE al esquema exacto de la preconsulta antes de integrarla.
 */
export interface PatientProvidedInformation {
  /** Indica si estos datos provienen de una preconsulta enviada por el paciente. */
  source: "preconsulta" | "manual" | null;
  /** Fecha en la que el paciente completó la preconsulta. */
  submitted_at: string | null;
  /** Motivo de consulta expresado por el paciente. */
  chief_complaint: string | null;
  /** Síntomas reportados por el paciente. */
  reported_symptoms: string | null;
  /** Antecedentes reportados por el paciente. */
  reported_history: string | null;
  /** Medicamentos que el paciente declara tomar. */
  reported_medications: string | null;
  /** Alergias declaradas por el paciente. */
  reported_allergies: string | null;
  /**
   * Respuestas estructuradas del cuestionario de preconsulta (clave/valor).
   * Se conservan tal cual las envía el paciente.
   */
  questionnaire: Record<string, unknown> | null;
  /** Notas libres adicionales del paciente. */
  free_text: string | null;
}

/**
 * Información introducida por el médico durante la consulta.
 * Se mantiene deliberadamente separada de PatientProvidedInformation.
 * (Estructura preparatoria — el detalle se implementará en la fase de Consulta.)
 */
export interface PhysicianAssessment {
  corroborated_history: string | null;
  anthropometry_id: number | null;
  physical_exam: string | null;
  diagnoses: string | null;
  medical_evaluation: string | null;
  clinical_summary: string | null;
  plan: string | null;
  medications: string | null;
  laboratories: string | null;
}

/** Estado del flujo de la consulta médica (referencia para fase futura). */
export type ConsultationStatus =
  | "no_iniciada"
  | "revisando_preconsulta"
  | "en_progreso"
  | "finalizada";

/**
 * Modelo de la consulta médica.
 *
 * Refleja la tabla REAL `consultations` de Supabase (id bigint, patient_id
 * bigint → patients.id). La fase completa de consulta médica NO se implementa
 * todavía; estos campos corresponden a la estructura existente en la base.
 *
 * Los campos `patient_provided` y `physician_assessment` son ESTRUCTURA
 * PREPARATORIA (en memoria / integración futura). La tabla real `consultations`
 * aún NO contiene columnas JSONB para ellos; se mantienen aquí como contrato de
 * la separación conceptual "información del paciente" vs "información del médico"
 * y NO deben usarse en queries reales hasta que exista la migración
 * correspondiente en la fase de Consulta.
 */
export interface Consultation {
  id: number; // bigint
  patient_id: number; // bigint → patients.id
  /** Cita asociada. Nullable hasta que exista la relación en la fase de Consulta. */
  appointment_id: number | null;
  doctor_id: number | null;
  consultation_date: string; // timestamptz
  consultation_type: string; // 'Control' por defecto en la BD real
  chief_complaint: string | null;
  assessment: string | null;
  plan: string | null;
  next_visit: string | null; // date
  status: string; // 'Draft' por defecto en la BD real
  /**
   * ESTRUCTURA PREPARATORIA (no persistida aún): información del paciente
   * proveniente de la preconsulta, separada de la evaluación del médico.
   */
  patient_provided?: PatientProvidedInformation | null;
  /** ESTRUCTURA PREPARATORIA (no persistida aún): información del médico. */
  physician_assessment?: PhysicianAssessment | null;
  created_at?: string;
  updated_at?: string;
}

export interface ConsultationWithPatient extends Consultation {
  patient: Patient | null;
}
