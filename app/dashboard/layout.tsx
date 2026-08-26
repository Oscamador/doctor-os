import { Stethoscope, LogOut, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getServerSupabaseClient,
  isSupabaseConfiguredServer,
} from "@/lib/supabase/server";
import { logout } from "./actions";

/**
 * Layout del panel clínico de OSCARE.
 *
 * Renderiza una barra superior con la marca, el correo del usuario autenticado
 * y el botón de cerrar sesión. El acceso a /dashboard ya está protegido por el
 * middleware; aquí solo se muestra la identidad de la sesión.
 *
 * En "modo demo" (sin credenciales de Supabase) no hay sesión: se muestra una
 * etiqueta indicándolo, sin botón de logout.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let userEmail: string | null = null;

  if (isSupabaseConfiguredServer()) {
    try {
      const supabase = await getServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      userEmail = user?.email ?? null;
    } catch {
      userEmail = null;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-teal-600/20 ring-1 ring-teal-500/30">
              <Stethoscope className="size-4 text-teal-400" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold">OSCARE</p>
              <p className="text-xs text-slate-400">Panel clínico</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {userEmail ? (
              <span className="hidden items-center gap-2 text-sm text-slate-300 sm:flex">
                <UserRound className="size-4 text-teal-400" />
                {userEmail}
              </span>
            ) : (
              <span className="hidden text-sm text-amber-300 sm:inline">
                Modo demostración
              </span>
            )}

            {userEmail && (
              <form action={logout}>
                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800 hover:text-white"
                >
                  <LogOut className="size-4" />
                  Cerrar sesión
                </Button>
              </form>
            )}
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
