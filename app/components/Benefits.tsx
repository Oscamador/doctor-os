"use client";

import { motion } from "framer-motion";

const benefits = [
  "Recordatorios inteligentes",
  "Seguimiento entre consultas",
  "Educación personalizada",
  "Mayor adherencia al tratamiento",
  "Menor riesgo de complicaciones",
  "Comunicación continua con el especialista",
];

export default function Benefits() {
  return (
    <section className="bg-black py-32">
      <div className="mx-auto max-w-6xl px-6">

        <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:.6}}
          viewport={{once:true}}
          className="text-center"
        >

          <span className="rounded-full bg-sky-900 px-5 py-2 text-sky-300">
            Beneficios
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            ¿Qué obtiene el paciente con OSCARE?
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl text-slate-400 leading-9">
            La consulta médica deja de ser un evento aislado y se convierte
            en un acompañamiento continuo respaldado por inteligencia artificial.
          </p>

        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {benefits.map((item)=>(
            <motion.div
              key={item}
              whileHover={{x:8}}
              className="flex items-center gap-5 rounded-2xl bg-slate-900 p-6 border border-slate-800"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-xl font-bold text-black">
                ✓
              </div>

              <p className="text-xl text-white">
                {item}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}