"use server";

import { redirect } from "next/navigation";
import { getServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Server Action de cierre de sesión.
 *
 * Invalida la sesión de Supabase (borra las cookies vía el cliente de servidor)
 * y redirige a /login. Es la forma más limpia en el App Router: se invoca desde
 * un <form action={logout}> sin necesidad de JavaScript del lado del cliente.
 */
export async function logout() {
  const supabase = await getServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/login");
}
