"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "María G.",
    disease: "Diabetes tipo 2",
    text: "El seguimiento del Dr. Oscar cambió completamente mi forma de cuidar mi salud.",
  },
  {
    name: "Carlos R.",
    disease: "Obesidad",
    text: "No solo bajé de peso. Aprendí a entender mi enfermedad.",
  },
  {
    name: "Ana L.",
    disease: "Hipotiroidismo",
    text: "Explica todo con claridad y siempre me siento acompañada.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-950 py-32">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full bg-yellow-500/20 px-5 py-2 text-yellow-300">
            Testimonios
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Lo que dicen nuestros pacientes.
          </h2>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (

            <motion.div
              key={item.name}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8"
            >

              <div className="mb-6 flex">

                {"★★★★★".split("").map((star, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    {star}
                  </span>
                ))}

              </div>

              <p className="leading-8 text-slate-300 italic">
                "{item.text}"
              </p>

              <div className="mt-8">

                <h4 className="font-bold text-white">
                  {item.name}
                </h4>

                <p className="text-sky-400">
                  {item.disease}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}