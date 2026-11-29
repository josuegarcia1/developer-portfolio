import { technologies } from "./technologies.data";

export function TechnologySection() {
  return (
    <section id="tecnologias" className="border-t border-slate-200 py-12">
      <h2 className="mb-2 text-2xl font-semibold">Tecnologías</h2>
      <p className="mb-6 text-sm text-muted">Conocimientos técnicos y herramientas de desarrollo.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map(({ area, items }) => (
          <article key={area} className="rounded-lg bg-panel p-5">
            <h3 className="mb-3 font-semibold">{area}</h3>
            <ul className="flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700">{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
