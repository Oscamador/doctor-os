export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Doctor Os
          </h1>

          <p className="text-sm text-slate-500">
            Endocrinología · Medicina Metabólica
          </p>
        </div>

        <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#">Inicio</a>
          <a href="#">Servicios</a>
          <a href="#">Tecnología</a>
          <a href="#">Podcast</a>
          <a href="#">Contacto</a>
        </nav>

        <button className="rounded-xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700">
          Agendar cita
        </button>

      </div>
    </header>
  )
}