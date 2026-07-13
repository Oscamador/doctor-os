"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  IconBrain,
  IconHeartHandshake,
  IconDeviceLaptop,
  IconSchool,
  IconCircleCheckFilled,
} from "@tabler/icons-react";

const features = [
  {
    icon: IconBrain,
    title: "Medicina basada en evidencia",
    text: "Cada decisión clínica se fundamenta en guías internacionales y evidencia científica actualizada.",
  },
  {
    icon: IconHeartHandshake,
    title: "Atención personalizada",
    text: "Cada paciente recibe un plan individualizado según sus objetivos y condiciones clínicas.",
  },
  {
    icon: IconDeviceLaptop,
    title: "Tecnología que acompaña",
    text: "OSCARE extiende la consulta médica con educación, seguimiento y recordatorios.",
  },
  {
    icon: IconSchool,
    title: "Educación continua",
    text: "Comprender la enfermedad mejora la adherencia y los resultados a largo plazo.",
  },
];

export default function WhyDoctor() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-32">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#dbeafe,transparent_45%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* IZQUIERDA */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            ¿Por qué elegir al Dr. Oscar Amador?
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-slate-900">
            Experiencia médica,
            <br />
            evidencia científica
            <br />
            y tecnología.
          </h2>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Más de dos décadas dedicadas al diagnóstico y tratamiento de
            enfermedades endocrinológicas y metabólicas, integrando tecnología
            e inteligencia artificial para ofrecer una atención más cercana.
          </p>

          <div className="mt-10 space-y-5">

            {[
              "Más de 20 años de experiencia",
              "Especialista en Endocrinología",
              "Seguimiento continuo",
              "Plataforma OSCARE",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-4"
              >
                <IconCircleCheckFilled
                  size={22}
                  className="text-blue-600"
                />

                <span className="text-lg text-slate-700">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <div className="mt-12">

            <Image
              src="/images/doctor-os-hero.png"
              alt="Doctor Oscar Amador"
              width={560}
              height={700}
              className="rounded-3xl shadow-2xl"
            />

          </div>

        </motion.div>

        {/* DERECHA */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2"
        >

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl"
              >

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">

                  <Icon
                    size={34}
                    className="text-blue-700"
                  />

                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {feature.text}
                </p>

              </motion.div>

            );

          })}

        </motion.div>

      </div>

    </section>
  );
}