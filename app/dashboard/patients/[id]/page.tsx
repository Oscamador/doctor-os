"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { patientService } from "@/lib/services/patient.service";
import type { Patient } from "@/lib/types/patient";
import { ArrowLeft, Mail, Phone, Cake, User, Loader2 } from "lucide-react";

/**
 * Perfil del paciente. Accesible desde la Agenda (cada cita enlaza aquí).
 * Reutiliza patients.id y la relación existente. La sección clínica completa
 * (consultas, antropometría, etc.) se implementará en fases posteriores.
 */
export default function PatientProfilePage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let active = true;
    patientService
      .getById(id)
      .then((p) => {
        if (active) setPatient(p);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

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
                  {patient.full_name}
                </h1>
                <p className="text-sm text-slate-500">Perfil del paciente</p>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Datos de contacto</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <Mail className="size-4 text-slate-400" />
                  {patient.email ?? "Sin correo"}
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="size-4 text-slate-400" />
                  {patient.phone ?? "Sin teléfono"}
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Cake className="size-4 text-slate-400" />
                  {patient.birth_date ?? "Sin fecha de nacimiento"}
                </div>
              </CardContent>
            </Card>

            {patient.notes && (
              <Card>
                <CardHeader>
                  <CardTitle>Notas</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-700">
                  {patient.notes}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Historial clínico</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-500">
                El historial de consultas, antropometría, laboratorios y
                medicamentos se integrará en fases posteriores de OSCARE.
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
