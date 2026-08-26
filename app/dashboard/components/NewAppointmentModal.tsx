"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { patientService } from "@/lib/services/patient.service";
import { appointmentService } from "@/lib/services/appointment.service";
import { combineDateTimeToIso } from "@/lib/date-utils";
import { patientFullName, type Patient } from "@/lib/types/patient";
import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_STATUS_FLOW,
  type AppointmentType,
  type AppointmentModality,
  type AppointmentStatus,
} from "@/lib/types/appointment";
import { Search, UserPlus, Loader2 } from "lucide-react";

/**
 * Modal para crear una nueva cita.
 * Permite seleccionar un paciente existente (sin duplicar) o crear uno nuevo,
 * y define fecha, hora, tipo, modalidad, notas y estado inicial.
 */

const selectClass =
  "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm text-slate-700 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function NewAppointmentModal({
  open,
  onOpenChange,
  defaultDate,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultDate: string;
  onCreated: () => void;
}) {
  const [mode, setMode] = useState<"existing" | "new">("existing");

  // Selección de paciente existente
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Patient[]>([]);
  const [patientId, setPatientId] = useState<number | null>(null);

  // Nuevo paciente (tabla real `patients`: first_name, last_name, sex, birth_date)
  const [newFirstName, setNewFirstName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newSex, setNewSex] = useState("femenino");
  const [newBirthDate, setNewBirthDate] = useState("");

  // Datos de la cita. El componente se remonta al abrir (key en el padre),
  // por lo que estos valores iniciales actúan como reseteo del formulario.
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState("09:00");
  const [type, setType] = useState<AppointmentType>("primera_consulta");
  const [modality, setModality] = useState<AppointmentModality>("presencial");
  const [status, setStatus] = useState<AppointmentStatus>("solicitada");
  const [notes, setNotes] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Búsqueda de pacientes (debounced simple).
  useEffect(() => {
    if (!open || mode !== "existing") return;
    let active = true;
    const t = setTimeout(async () => {
      try {
        const list = await patientService.searchPatients(query);
        if (active) setResults(list);
      } catch {
        if (active) setResults([]);
      }
    }, 200);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [query, open, mode]);

  async function handleSubmit() {
    setError(null);
    setSaving(true);
    try {
      let finalPatientId = patientId;

      if (mode === "new") {
        if (!newFirstName.trim() || !newLastName.trim()) {
          throw new Error("Ingrese nombre y apellido del nuevo paciente.");
        }
        const created = await patientService.createPatient({
          first_name: newFirstName,
          last_name: newLastName,
          sex: newSex,
          birth_date: newBirthDate || null,
        });
        finalPatientId = created.id;
      }

      if (!finalPatientId) {
        throw new Error("Seleccione un paciente existente o cree uno nuevo.");
      }

      await appointmentService.createAppointment({
        patient_id: finalPatientId,
        scheduled_at: combineDateTimeToIso(date, time),
        appointment_type: type,
        modality,
        status,
        notes: notes || null,
      });

      onCreated();
      onOpenChange(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo crear la cita.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nueva cita</DialogTitle>
          <DialogDescription>
            Agenda una cita para un paciente existente o registra uno nuevo.
          </DialogDescription>
        </DialogHeader>

        <div className="flex max-h-[60vh] flex-col gap-4 overflow-y-auto pr-1">
          {/* Selector de modo de paciente */}
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={mode === "existing" ? "default" : "outline"}
              onClick={() => setMode("existing")}
            >
              <Search className="size-3.5" /> Paciente existente
            </Button>
            <Button
              type="button"
              size="sm"
              variant={mode === "new" ? "default" : "outline"}
              onClick={() => setMode("new")}
            >
              <UserPlus className="size-3.5" /> Nuevo paciente
            </Button>
          </div>

          {mode === "existing" ? (
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-600">
                Buscar paciente
              </label>
              <Input
                placeholder="Nombre, apellido o número de expediente…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="max-h-40 overflow-y-auto rounded-lg border border-slate-200">
                {results.length === 0 ? (
                  <p className="p-3 text-sm text-slate-400">
                    Sin resultados.
                  </p>
                ) : (
                  results.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setPatientId(p.id)}
                      className={`flex w-full flex-col items-start border-b border-slate-100 px-3 py-2 text-left text-sm last:border-b-0 hover:bg-slate-50 ${
                        patientId === p.id ? "bg-blue-50" : ""
                      }`}
                    >
                      <span className="font-medium text-slate-800">
                        {patientFullName(p)}
                      </span>
                      <span className="text-xs text-slate-500">
                        Exp. {p.medical_record_number}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Nombre *
                  </label>
                  <Input
                    value={newFirstName}
                    onChange={(e) => setNewFirstName(e.target.value)}
                    placeholder="Nombre"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Apellido *
                  </label>
                  <Input
                    value={newLastName}
                    onChange={(e) => setNewLastName(e.target.value)}
                    placeholder="Apellido"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Sexo
                  </label>
                  <select
                    className={selectClass}
                    value={newSex}
                    onChange={(e) => setNewSex(e.target.value)}
                  >
                    <option value="femenino">Femenino</option>
                    <option value="masculino">Masculino</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Fecha de nacimiento
                  </label>
                  <Input
                    type="date"
                    value={newBirthDate}
                    onChange={(e) => setNewBirthDate(e.target.value)}
                  />
                </div>
              </div>
              <p className="text-xs text-slate-400">
                Los datos de contacto (correo, teléfono) se gestionan en el
                perfil del paciente.
              </p>
            </div>
          )}

          {/* Fecha y hora */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Fecha</label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Hora</label>
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          {/* Tipo y modalidad */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Tipo</label>
              <select
                className={selectClass}
                value={type}
                onChange={(e) => setType(e.target.value as AppointmentType)}
              >
                <option value="primera_consulta">Primera consulta</option>
                <option value="seguimiento">Seguimiento</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">
                Modalidad
              </label>
              <select
                className={selectClass}
                value={modality}
                onChange={(e) =>
                  setModality(e.target.value as AppointmentModality)
                }
              >
                <option value="presencial">Presencial</option>
                <option value="virtual">Virtual</option>
              </select>
            </div>
          </div>

          {/* Estado inicial */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">
              Estado inicial
            </label>
            <select
              className={selectClass}
              value={status}
              onChange={(e) => setStatus(e.target.value as AppointmentStatus)}
            >
              {APPOINTMENT_STATUS_FLOW.map((s) => (
                <option key={s} value={s}>
                  {APPOINTMENT_STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </div>

          {/* Notas */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Notas</label>
            <textarea
              className="min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm text-slate-700 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Motivo de la cita, indicaciones…"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving && <Loader2 className="size-4 animate-spin" />}
            Crear cita
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
