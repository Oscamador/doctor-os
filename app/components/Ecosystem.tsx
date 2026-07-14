"use client";

import { motion } from "framer-motion";
import {
  IconBrain,
  IconStethoscope,
  IconMicrophone,
  IconBook,
  IconDeviceMobile,
  IconChartLine,
} from "@tabler/icons-react";

const items = [
  {
    title: "Consulta Especializada",
    text: "Diagnóstico preciso y tratamiento personalizado.",
    icon: IconStethoscope,
  },
  {
    title: "OSCARE IA",
    text: "Seguimiento inteligente entre consultas.",
    icon: IconBrain,
  },
  {
    title: "Podcast",
    text: "Educación médica basada en evidencia.",
    icon: IconMicrophone,
  },
  {
    title: "Biblioteca",
    text: "Videos y recursos personalizados.",
    icon: IconBook,
  },
  {
    title: "Seguimiento",
    text: "Recordatorios y acompañamiento continuo.",
    icon: IconDeviceMobile,
  },
  {
    title: "Dashboard",
    text: "Toda la evolución clínica en un solo lugar.",
    icon: IconChartLine,
  },
];

export default function Ecosystem() {
  return (
    <section className="bg-slate-950 py-32">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <span className="rounded-full bg-sky-500/20 px-5 py-2 text-sm font-semibold text-sky-300">
            Ecosistema Doctor OS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Todo está conectado.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-400">
            La consulta es solo el comienzo.
          </p>

        </motion.div>

        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {items.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group rounded-3xl border border-slate-800 bg-slate-900 p-10 transition-all hover:border-sky-500/40 hover:shadow-2xl"
              >

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500/10">

                  <Icon
                    size={34}
                    className="text-sky-400"
                    stroke={1.8}
                  />

                </div>

                <h3 className="text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-400">
                  {item.text}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}