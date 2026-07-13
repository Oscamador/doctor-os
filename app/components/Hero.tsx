import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100">

      <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-16 px-8 lg:grid-cols-2">

        {/* IZQUIERDA */}

        <div>

          <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            Medicina basada en evidencia
          </span>

          <h1 className="mt-8 text-6xl font-black leading-tight tracking-tight text-slate-900 xl:text-7xl">
            La endocrinología
            <br />
            hecha para
            <br />
            las personas.
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">
            Atención especializada en diabetes,
            obesidad, enfermedades tiroideas
            y trastornos hormonales.
          </p>

          <div className="mt-12 flex gap-5">

            <button className="rounded-2xl bg-slate-900 px-8 py-4 text-white hover:bg-slate-700 transition">
              Agendar consulta
            </button>

            <button className="rounded-2xl border border-slate-300 px-8 py-4 hover:bg-slate-100 transition">
              Escuchar Podcast
            </button>

          </div>

          <div className="mt-14 space-y-5">

            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-sky-500"></div>
              <span>Más de 20 años de experiencia.</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-sky-500"></div>
              <span>Diagnóstico basado en evidencia científica.</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-sky-500"></div>
              <span>Atención personalizada.</span>
            </div>

          </div>

        </div>

        {/* DERECHA */}

        <div className="relative">

          <div className="absolute inset-0 rounded-full bg-sky-100 blur-3xl opacity-60"></div>

          <Image
            src="/images/doctor-os-hero.png"
            alt="Dr Oscar Amador"
            width={900}
            height={1200}
            priority
            className="relative z-10 rounded-[40px]"
          />

        </div>

      </div>

    </section>
  );
}