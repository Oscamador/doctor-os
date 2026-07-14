
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Podcast() {
  return (
    <section className="bg-white py-32">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >

          <span className="rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700">
            Podcast
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Aprende endocrinología donde quieras.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            Conversaciones basadas en evidencia científica sobre diabetes,
            obesidad, tiroides y salud metabólica para pacientes y profesionales.
          </p>

        </motion.div>

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">
        <motion.div
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>

  <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">

    <Image
      src="/images/podcast-cover.jpg"
      alt="Podcast Doctor Os"
      width={700}
      height={700}
      className="w-full"
    />

  </div>

</motion.div>

<motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>

  <p className="text-sm font-semibold uppercase tracking-widest text-sky-600">
    Doctor Os Podcast
  </p>

  <h3 className="mt-4 text-4xl font-bold text-slate-900">
    Ciencia médica explicada de forma clara.
  </h3>

  <p className="mt-6 leading-8 text-slate-600">
    Episodios diseñados para ayudar a pacientes y profesionales a comprender
    las enfermedades metabólicas con información actualizada, práctica y basada
    en evidencia.
  </p>

  <div className="mt-10 flex flex-wrap gap-4">

    <button className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700">
      Spotify
    </button>

    <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
      Apple Podcasts
    </button>

    <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
      YouTube
    </button>

  </div>

</motion.div>
        </div>

      </div>
    </section>
  );
}