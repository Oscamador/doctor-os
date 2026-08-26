"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAuthClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Lock, Mail, Stethoscope } from "lucide-react";

/**
 * Formulario de inicio de sesión (Client Component).
 *
 * Usa Supabase Auth (`signInWithPassword`) a través del cliente de navegador
 * de @supabase/ssr, de modo que la sesión queda en cookies compartidas con el
 * servidor y el middleware. En éxito redirige a /dashboard.
 */
export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }

    setLoading(true);
    try {
      const supabase = getAuthClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        // Mensajes claros en español según el tipo de error.
        const msg = signInError.message?.toLowerCase() ?? "";
        if (msg.includes("invalid login credentials")) {
          setError("Credenciales incorrectas. Verifica tu correo y contraseña.");
        } else if (msg.includes("email not confirmed")) {
          setError("Tu correo aún no ha sido confirmado.");
        } else {
          setError("No se pudo iniciar sesión. Inténtalo de nuevo.");
        }
        setLoading(false);
        return;
      }

      // Éxito: refrescar y navegar al panel. `refresh()` asegura que el
      // Server Component del dashboard lea la nueva sesión de las cookies.
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError(
        "Error de conexión con el servidor de autenticación. Revisa tu conexión e inténtalo de nuevo."
      );
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-sm font-medium text-slate-300"
        >
          Correo electrónico
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="doctor@oscare.clinic"
            disabled={loading}
            className="border-slate-700 bg-slate-800/60 pl-10 text-slate-100 placeholder:text-slate-500 focus-visible:border-teal-500 focus-visible:ring-teal-500/30"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-sm font-medium text-slate-300"
        >
          Contraseña
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            disabled={loading}
            className="border-slate-700 bg-slate-800/60 pl-10 text-slate-100 placeholder:text-slate-500 focus-visible:border-teal-500 focus-visible:ring-teal-500/30"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-teal-600 text-white hover:bg-teal-500 focus-visible:ring-teal-500/40"
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Iniciando sesión…
          </>
        ) : (
          <>
            <Stethoscope className="size-4" />
            Iniciar sesión
          </>
        )}
      </Button>
    </form>
  );
}
