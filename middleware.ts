import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * Middleware de Next.js (App Router) para OSCARE.
 *
 * Refresca la sesión de Supabase en cada request y protege el panel clínico:
 *   - /dashboard (y subrutas): requieren sesión válida, si no => /login.
 *   - /login: si ya hay sesión => /dashboard.
 *
 * El matcher se limita a /dashboard y /login, de modo que:
 *   - La landing page (/) y demás rutas públicas NO se ven afectadas.
 *   - Se excluyen automáticamente _next/static, _next/image, favicon.ico y
 *     cualquier recurso estático (no coinciden con el matcher).
 */
export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
