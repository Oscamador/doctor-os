"use client";

import { motion } from "framer-motion";
import {
  IconActivityHeartbeat,
  IconBarbell,
  IconButterfly,
  IconDna2,
  IconWoman,
  IconMan,
  IconArrowRight,
} from "@tabler/icons-react";

const services = [
  {
    title: "Diabetes",
    description:
      "Diagnóstico, tratamiento y seguimiento integral de diabetes tipo 1, tipo 2 y prediabetes.",
    icon: IconActivityHeartbeat,
  },
  {
    title: "Obesidad",
    description:
      "Tratamiento moderno basado en evidencia científica y medicina de precisión.",
    icon: IconBarbell,
  },
  {
    title: "Tiroides",
    description:
      "Hipotiroidismo, hipertiroidismo, nódulos y enfermedades tiroideas.",
    icon: IconButterfly,
  },
  {
    title: "Endocrinología General",
    description:
      "Evaluación integral de enfermedades hormonales y metabólicas.",
    icon: IconDna2,
  },
  {
    title: "Salud Hormonal Femenina",
    description:
      "PMOS, menopausia, alteraciones menstruales y endocrinología ginecológica.",
    icon: IconWoman,
  },
  {
    title: "Salud Hormonal Masculina",
    description:
      "Hipogonadismo, testosterona baja y salud hormonal del hombre.",
    icon: IconMan,
  },
];

export default function Services() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-32">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1e3a8a22,transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="rounded-full bg-blue-600/20 px-4 py-2 text-sm font-semibold text-blue-300">
            Áreas de Especialidad
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Atención especializada
            <br />
            para enfermedades endocrinas
            <br />
            y metabólicas.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-400">
            Diagnóstico preciso, tratamiento individualizado y seguimiento
            continuo apoyado por tecnología y medicina basada en evidencia.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group rounded-3xl border border-slate-800 bg-slate-900/80 p-8 backdrop-blur-xl transition-all duration-300 hover:border-blue-500 hover:shadow-[0_20px_60px_rgba(37,99,235,.20)]"
              >

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20">

                  <Icon
                    size={34}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="text-2xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-400">
                  {service.description}
                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-blue-400 transition group-hover:gap-4">
                  Conocer más
                  <IconArrowRight size={18} />
                </button>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}