"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Inteligencia Artificial",
    text: "Apoya al médico con seguimiento inteligente y educación personalizada.",
  },
  {
    title: "Seguimiento",
    text: "Recordatorios, evolución clínica y acompañamiento continuo.",
  },
  {
    title: "Dashboard",
    text: "Toda la información del paciente en un solo lugar.",
  },
  {
    title: "Educación",
    text: "Contenido confiable para mejorar la adherencia al tratamiento.",
  },
];

export default function Oscare() {
  return (
    <section className="bg-slate-950 py-32">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full bg-blue-600/20 px-4 py-2 text-sm font-semibold text-blue-300">
            Plataforma OSCARE
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Mucho más que una consulta médica.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-400">
            Inteligencia artificial, seguimiento continuo y educación médica
            personalizada para acompañar al paciente antes, durante y después
            de cada consulta.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl"
            >
              <h3 className="text-xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 rounded-[32px] border border-slate-800 bg-slate-900 p-10 shadow-2xl"
        >
          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">
                Dashboard OSCARE
              </p>

              <h3 className="mt-4 text-3xl font-bold text-white">
                Tu consulta continúa después de salir del consultorio.
              </h3>

              <p className="mt-6 leading-8 text-slate-400">
                OSCARE integra inteligencia artificial, seguimiento clínico,
                recordatorios y educación para mantener al paciente conectado
                con su tratamiento.
              </p>

              <div className="mt-10 space-y-4">

                <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
                  <span className="text-slate-300">Glucosa</span>
                  <span className="font-bold text-green-400">
                    104 mg/dL
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
                  <span className="text-slate-300">Peso</span>
                  <span className="font-bold text-white">
                    82.3 kg
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
                  <span className="text-slate-300">Próxima cita</span>
                  <span className="font-bold text-sky-400">
                    15 Jul
                  </span>
                </div>

              </div>

            </div>
                        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8">

              <div className="mb-8 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>

                  <span className="text-sm text-slate-400">
                    IA activa
                  </span>

                </div>

                <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-300">
                  OSCARE AI
                </span>

              </div>

              <div className="space-y-5">

                <div className="rounded-2xl bg-slate-800 p-5">

                  <div className="flex justify-between">
                    <span className="text-slate-400">Glucosa</span>
                    <span className="font-bold text-green-400">
                      104 mg/dL
                    </span>
                  </div>

                  <div className="mt-4 h-2 rounded-full bg-slate-700">
                    <div className="h-2 w-3/4 rounded-full bg-green-500"></div>
                  </div>

                </div>

                <div className="rounded-2xl bg-slate-800 p-5">

                  <div className="flex justify-between">
                    <span className="text-slate-400">Peso</span>
                    <span className="font-bold text-white">
                      82.3 kg
                    </span>
                  </div>

                </div>

                <div className="rounded-2xl bg-slate-800 p-5">

                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Próxima cita
                    </span>

                    <span className="font-bold text-sky-400">
                      15 Jul · 9:30 AM
                    </span>
                  </div>

                </div>

                <div className="rounded-2xl border border-sky-500/20 bg-sky-500/10 p-5">

                  <p className="font-semibold text-sky-300">
                    IA recomienda
                  </p>

                  <p className="mt-3 leading-7 text-slate-300">
                    Paciente estable. Mantener tratamiento actual y reforzar
                    actividad física durante los próximos 30 días.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  );
}