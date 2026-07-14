"use client";

import { motion } from "framer-motion";

export default function Technology() {
  return (
    <section className="bg-black py-32">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center"
        >

          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
            Tecnología
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Una consulta que continúa
            incluso después de salir del consultorio.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-400">
            OSCARE conecta inteligencia artificial,
            educación médica y seguimiento clínico para mantener
            al paciente acompañado todos los días.
          </p>
<div className="mx-auto mt-24 max-w-4xl">

  {[
    "Paciente agenda consulta",
    "Evaluación médica especializada",
    "OSCARE analiza la información",
    "Educación personalizada",
    "Seguimiento inteligente",
    "Mejor control metabólico",
  ].map((step, index) => (

    <motion.div
      key={step}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.15,
        duration: 0.5,
      }}
      className="flex items-center"
    >

      <div className="mr-8 flex flex-col items-center">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-bold text-black">
          {index + 1}
        </div>

        {index !== 5 && (
          <div className="h-16 w-px bg-slate-700"></div>
        )}

      </div>

      <div className="mb-8 flex-1 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

        <h3 className="text-xl font-semibold text-white">
          {step}
        </h3>

      </div>

    </motion.div>

  ))}

</div>
        </motion.div>

      </div>
    </section>
  );
}