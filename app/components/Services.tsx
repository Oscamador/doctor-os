"use client";

import { motion } from "framer-motion";
import {
  IconActivityHeartbeat,
  IconBarbell,
  IconButterfly,
  IconDna2,
  IconWoman,
  IconMan,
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
      "Tratamiento basado en evidencia con cambios de estilo de vida y terapias farmacológicas modernas.",
    icon: IconBarbell,
  },
  {
    title: "Tiroides",
    description:
      "Evaluación de hipotiroidismo, hipertiroidismo, nódulos y enfermedades tiroideas.",
    icon: IconButterfly,
  },
  {
    title: "Endocrinología General",
    description:
      "Diagnóstico y manejo de enfermedades hormonales complejas en adultos.",
    icon: IconDna2,
  },
  {
    title: "Salud Hormonal Femenina",
    description:
      "PMOS, menopausia, alteraciones menstruales y trastornos hormonales femeninos.",
    icon: IconWoman,
  },
  {
    title: "Salud Hormonal Masculina",
    description:
      "Hipogonadismo, testosterona baja y alteraciones hormonales masculinas.",
    icon: IconMan,
  },
];

export default function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            Servicios
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            Atención especializada
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Atención médica basada en evidencia científica con un enfoque
            humano, personalizado y orientado a resultados.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 transition-colors group-hover:bg-sky-600">
                  <Icon
                    size={30}
                    className="text-sky-700 transition-colors group-hover:text-white"
                  />
                </div>

                <h3 className="mb-4 text-2xl font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}