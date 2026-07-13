"use client";

import { motion } from "framer-motion";
import {
  IconBrain,
  IconHeartHandshake,
  IconDeviceLaptop,
  IconSchool,
} from "@tabler/icons-react";

const features = [
  {
    icon: IconBrain,
    title: "Medicina basada en evidencia",
    text: "Cada decisión clínica se fundamenta en evidencia científica actualizada y en la experiencia médica.",
  },
  {
    icon: IconHeartHandshake,
    title: "Atención personalizada",
    text: "Cada paciente tiene una historia distinta. El tratamiento también debe ser diferente.",
  },
  {
    icon: IconDeviceLaptop,
    title: "Tecnología que acompaña",
    text: "OSCARE complementa la consulta para brindar seguimiento y educación continua.",
  },
  {
    icon: IconSchool,
    title: "Educación para el paciente",
    text: "Comprender la enfermedad permite tomar mejores decisiones y obtener mejores resultados.",
  },
];

export default function WhyDoctor() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            ¿Por qué Doctor OS?
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            Mucho más que una consulta.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-slate-600">
            Medicina especializada, educación, tecnología y un acompañamiento
            continuo para ayudarte a comprender y cuidar tu salud metabólica.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  transition: { duration: .2 },
                }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100">

                  <Icon
                    size={30}
                    className="text-sky-700"
                    stroke={1.8}
                  />

                </div>

                <h3 className="text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {feature.text}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}