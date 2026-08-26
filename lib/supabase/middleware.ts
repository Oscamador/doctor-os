import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Refresca la sesión de Supabase en CADA request y aplica la protección de
 * rutas del App Router (patrón oficial de @supabase/ssr para Next.js).
 *
 * - Refresca el token de sesión y reescribe las cookies en la respuesta.
 * - Protege las rutas privadas (p.ej. /dashboard): si no hay usuario, redirige
 *   a /login.
 * - Si el usuario ya autenticado visita /login, lo redirige a /dashboard.
 *
 * Si Supabase NO está configurado (previews/modo demo), NO se protege nada: la
 * app sigue funcionando con datos en memoria y sin autenticación.
 */

/** Prefijos de ruta que requieren sesión válida. */
const PROTECTED_PREFIXES = ["/dashboard"];

/** Rutas de autenticación (accesibles sin sesión). */
const AUTH_ROUTES = ["/login"];

export async function updateSession(
  request: NextRequest
): Promise<NextResponse> {
  let supabaseResponse = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Sin credenciales => modo demo: no hay autenticación que aplicar.
  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  // IMPORTANTE: usar getUser() (valida el token contra Supabase), no getSession().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // Ruta protegida sin sesión => enviar a /login.
  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Ya autenticado y en /login => enviar al panel.
  if (isAuthRoute && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
