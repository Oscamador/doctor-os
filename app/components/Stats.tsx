export default function Stats() {
  const stats = [
    {
      value: "20+",
      label: "Años de experiencia",
    },
    {
      value: "1000+",
      label: "Pacientes atendidos",
    },
    {
      value: "100%",
      label: "Medicina basada en evidencia",
    },
    {
      value: "24/7",
      label: "Contenido educativo",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-8 pb-24">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-4xl font-black text-slate-900">
              {item.value}
            </h3>

            <p className="mt-3 text-slate-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}