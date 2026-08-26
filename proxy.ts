import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * Proxy de Next.js 16 (App Router) para OSCARE.
 *
 * Refresca la sesión de Supabase en cada request y protege el panel clínico:
 *   - /dashboard (y subrutas): requieren sesión válida, si no => /login.
 *   - /login: si ya hay sesión => /dashboard.
 *
 * El matcher se limita a /dashboard y /login, de modo que:
 *   - La landing page (/) y demás rutas públicas NO se ven afectadas.
 *   - Se excluyen automáticamente _next/static, _next/image, favicon.ico y
 *     cualquier recurso estático (no coinciden con el matcher).
 *
 * NOTA: Next.js 16 renombró middleware.ts a proxy.ts para clarificar su rol
 * como capa de red que intercepta requests antes de la lógica de aplicación.
 */
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
