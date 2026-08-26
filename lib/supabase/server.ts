import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase para el SERVIDOR (Supabase Auth + SSR).
 *
 * Úsalo SOLO en Server Components y Route Handlers del App Router. Lee y
 * escribe la sesión en las cookies de `next/headers`, compartiéndolas con el
 * cliente de navegador (`getAuthClient`) y el middleware (`updateSession`).
 *
 * NOTA de seguridad: aquí SOLO se usa la anon key pública. La protección de las
 * tablas clínicas sigue dependiendo de las políticas RLS de Supabase. NUNCA se
 * usa la service_role key en el frontend.
 */
export async function getServerSupabaseClient(): Promise<SupabaseClient> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase no está configurado. Define NEXT_PUBLIC_SUPABASE_URL y " +
        "NEXT_PUBLIC_SUPABASE_ANON_KEY para habilitar la autenticación."
    );
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // `setAll` puede fallar si se invoca desde un Server Component (donde
          // las cookies son de solo lectura). Es seguro ignorarlo: el
          // middleware se encarga de refrescar la sesión en cada request.
        }
      },
    },
  });
}

/** Indica si hay una conexión real a Supabase configurada (lado servidor). */
export function isSupabaseConfiguredServer(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
