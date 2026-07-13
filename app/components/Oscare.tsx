"use client";
import { motion } from "framer-motion";
export default function Oscare() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-blue-600/20 px-4 py-2 text-sm font-semibold text-blue-300">
            Plataforma OSCARE
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Mucho más que una consulta médica.
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Una plataforma desarrollada para acompañar al paciente antes,
            durante y después de cada consulta.
          </p>
        </div>

      </div>
    </section>
  );
}