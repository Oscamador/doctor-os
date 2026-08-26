import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { Stethoscope } from "lucide-react";

export const metadata: Metadata = {
  title: "Iniciar sesión · OSCARE",
  description: "Acceso al panel clínico de OSCARE — Dr. Oscar Amador.",
};

/**
 * Página de inicio de sesión de OSCARE (Server Component).
 *
 * Renderiza el formulario (Client Component) que usa Supabase Auth. La
 * protección de rutas y el redirect a /dashboard cuando ya hay sesión los
 * gestiona el middleware.
 */
export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-900 px-4 py-12">
      {/* Fondo decorativo con acentos teal/cyan. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/4 size-72 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -right-24 bottom-1/4 size-72 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Marca OSCARE */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-teal-600/15 ring-1 ring-teal-500/30">
            <Stethoscope className="size-7 text-teal-400" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            OSCARE
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Plataforma clínica · Dr. Oscar Amador
          </p>
        </div>

        {/* Tarjeta del formulario */}
        <div className="rounded-2xl border border-slate-700/60 bg-slate-800/40 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-medium text-white">
              Iniciar sesión
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Ingresa tus credenciales para acceder al panel clínico.
            </p>
          </div>

          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Acceso restringido al personal clínico autorizado.
        </p>
      </div>
    </main>
  );
}
