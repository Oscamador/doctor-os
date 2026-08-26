"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { patientService } from "@/lib/services/patient.service";
import {
  patientFullName,
  type Patient,
  type PatientProfile,
} from "@/lib/types/patient";
import {
  ArrowLeft,
  Mail,
  Phone,
  Cake,
  User,
  Loader2,
  IdCard,
  Briefcase,
  MapPin,
} from "lucide-react";

/**
 * Perfil del paciente. Accesible desde la Agenda (cada cita enlaza aquí).
 * Reutiliza patients.id (bigint) y la relación con patient_profile. La sección
 * clínica completa (consultas, antropometría, etc.) se implementará en fases
 * posteriores de OSCARE.
 */
export default function PatientProfilePage() {
  const params = useParams<{ id: string }>();
  const idParam = params?.id;
  const id = idParam ? Number(idParam) : NaN;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!idParam || Number.isNaN(id)) {
        if (active) setLoading(false);
        return;
      }
      const [p, prof] = await Promise.all([
        patientService.getById(id),
        patientService.getProfile(id),
      ]);
      if (active) {
        setPatient(p);
        setProfile(prof);
        setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [idParam, id]);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="size-4" />
          Volver a la Agenda
        </Link>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-slate-400">
            <Loader2 className="size-5 animate-spin" />
            Cargando paciente…
          </div>
        ) : !patient ? (
          <div className="rounded-xl bg-white px-4 py-16 text-center text-slate-500 ring-1 ring-slate-200">
            Paciente no encontrado.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 text-white">
                <User className="size-7" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">
                  {patientFullName(patient)}
                </h1>
                <p className="text-sm text-slate-500">
                  Expediente {patient.medical_record_number}
                </p>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Datos del paciente</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <IdCard className="size-4 text-slate-400" />
                  Expediente: {patient.medical_record_number}
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <User className="size-4 text-slate-400" />
                  Sexo: {patient.sex || "No especificado"}
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Cake className="size-4 text-slate-400" />
                  {patient.birth_date ?? "Sin fecha de nacimiento"}
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  Estado:{" "}
                  <span
                    className={
                      patient.active ? "text-emerald-600" : "text-slate-400"
                    }
                  >
                    {patient.active ? "Activo" : "Inactivo"}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información de contacto (perfil)</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                {profile ? (
                  <>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Mail className="size-4 text-slate-400" />
                      {profile.email ?? "Sin correo"}
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Phone className="size-4 text-slate-400" />
                      {profile.phone ?? "Sin teléfono"}
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Briefcase className="size-4 text-slate-400" />
                      {profile.profession ?? "Sin profesión registrada"}
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="size-4 text-slate-400" />
                      {[profile.address, profile.city, profile.country]
                        .filter(Boolean)
                        .join(", ") || "Sin dirección registrada"}
                    </div>
                    {profile.notes && (
                      <div className="rounded-lg bg-slate-50 px-3 py-2 text-slate-600 ring-1 ring-slate-200">
                        {profile.notes}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-slate-400">
                    Este paciente no tiene un perfil de contacto registrado.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Historial clínico</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-500">
                El historial de consultas, antropometría, laboratorios y
                medicamentos se integrará en fases posteriores de OSCARE,
                reutilizando las tablas clínicas existentes.
                <div className="mt-4">
                  <Button variant="outline" size="sm" disabled>
                    Ver consultas (próximamente)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  );
}
