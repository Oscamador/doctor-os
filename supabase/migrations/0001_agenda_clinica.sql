-- ============================================================================
-- OSCARE · Migración NO DESTRUCTIVA · Agenda Clínica
-- ----------------------------------------------------------------------------
-- Esta migración SOLO crea tablas/columnas nuevas de forma idempotente.
-- NO contiene DROP, DELETE, TRUNCATE ni modificaciones destructivas.
-- Es segura de ejecutar varias veces (IF NOT EXISTS / IF NOT EXISTS ADD COLUMN).
--
-- Si las tablas `patients` o `appointments` ya existieran en el proyecto,
-- esta migración únicamente AGREGA las columnas que falten para la Agenda,
-- sin tocar las columnas existentes.
-- ============================================================================

-- Extensión para UUIDs (idempotente).
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Tabla: patients
-- ----------------------------------------------------------------------------
create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text,
  birth_date date,
  sex text check (sex in ('masculino','femenino','otro')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Asegurar columnas nuevas si la tabla ya existía (no destructivo).
alter table public.patients add column if not exists email text;
alter table public.patients add column if not exists phone text;
alter table public.patients add column if not exists birth_date date;
alter table public.patients add column if not exists sex text;
alter table public.patients add column if not exists notes text;
alter table public.patients add column if not exists created_at timestamptz not null default now();
alter table public.patients add column if not exists updated_at timestamptz not null default now();

-- ----------------------------------------------------------------------------
-- Tabla: appointments (Agenda)
-- ----------------------------------------------------------------------------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  scheduled_at timestamptz not null,
  appointment_type text not null default 'primera_consulta'
    check (appointment_type in ('primera_consulta','seguimiento')),
  modality text not null default 'presencial'
    check (modality in ('presencial','virtual')),
  status text not null default 'solicitada'
    check (status in (
      'solicitada','pendiente_pago','confirmada','preconsulta_enviada',
      'preconsulta_completada','lista_para_consulta','en_consulta',
      'finalizada','cancelada'
    )),
  preconsult_status text not null default 'no_aplica'
    check (preconsult_status in (
      'no_aplica','pendiente','enviada','en_progreso','completada'
    )),
  -- Referencias de integración con la Preconsulta (patient-pre-consult).
  -- Nullable: solo se rellenan cuando se genera/vincula un formulario de preconsulta.
  preconsult_token text,
  preconsult_form_id text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Asegurar columnas nuevas si la tabla ya existía (no destructivo).
alter table public.appointments add column if not exists patient_id uuid;
alter table public.appointments add column if not exists scheduled_at timestamptz;
alter table public.appointments add column if not exists appointment_type text not null default 'primera_consulta';
alter table public.appointments add column if not exists modality text not null default 'presencial';
alter table public.appointments add column if not exists status text not null default 'solicitada';
alter table public.appointments add column if not exists preconsult_status text not null default 'no_aplica';
-- Columnas de integración con la Preconsulta (idempotentes, nullable, no destructivas).
alter table public.appointments add column if not exists preconsult_token text;
alter table public.appointments add column if not exists preconsult_form_id text;
alter table public.appointments add column if not exists notes text;
alter table public.appointments add column if not exists created_at timestamptz not null default now();
alter table public.appointments add column if not exists updated_at timestamptz not null default now();

-- Índices para consultas por día y por paciente.
create index if not exists idx_appointments_scheduled_at on public.appointments (scheduled_at);
create index if not exists idx_appointments_patient_id on public.appointments (patient_id);

-- ----------------------------------------------------------------------------
-- Tabla: consultations (estructura preparatoria — separación paciente/médico)
-- ----------------------------------------------------------------------------
create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id),
  patient_id uuid references public.patients(id),
  status text not null default 'no_iniciada'
    check (status in ('no_iniciada','revisando_preconsulta','en_progreso','finalizada')),
  -- Información proporcionada por el paciente (preconsulta). Separada del médico.
  patient_provided jsonb,
  -- Información introducida por el médico.
  physician_assessment jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.consultations add column if not exists patient_provided jsonb;
alter table public.consultations add column if not exists physician_assessment jsonb;

create index if not exists idx_consultations_appointment_id on public.consultations (appointment_id);
create index if not exists idx_consultations_patient_id on public.consultations (patient_id);

-- ----------------------------------------------------------------------------
-- Trigger para mantener updated_at (idempotente).
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_patients_updated_at on public.patients;
create trigger trg_patients_updated_at before update on public.patients
  for each row execute function public.set_updated_at();

drop trigger if exists trg_appointments_updated_at on public.appointments;
create trigger trg_appointments_updated_at before update on public.appointments
  for each row execute function public.set_updated_at();

drop trigger if exists trg_consultations_updated_at on public.consultations;
create trigger trg_consultations_updated_at before update on public.consultations
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- SEGURIDAD: Row Level Security. Las tablas clínicas NO son públicas.
-- Se habilita RLS y se crean políticas SOLO para usuarios autenticados.
-- (Idempotente: se recrean las políticas de esta migración.)
-- ----------------------------------------------------------------------------
alter table public.patients enable row level security;
alter table public.appointments enable row level security;
alter table public.consultations enable row level security;

-- Políticas para usuarios autenticados (personal clínico).
drop policy if exists "auth_full_access_patients" on public.patients;
create policy "auth_full_access_patients" on public.patients
  for all to authenticated using (true) with check (true);

drop policy if exists "auth_full_access_appointments" on public.appointments;
create policy "auth_full_access_appointments" on public.appointments
  for all to authenticated using (true) with check (true);

drop policy if exists "auth_full_access_consultations" on public.consultations;
create policy "auth_full_access_consultations" on public.consultations
  for all to authenticated using (true) with check (true);
