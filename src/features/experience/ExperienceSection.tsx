import { experience } from "./experience.data";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="border-t border-slate-200 py-12">
      <h2 className="mb-6 text-2xl font-semibold">Experiencia profesional</h2>
      <div className="space-y-6 border-l-2 border-slate-200 pl-5">
        {experience.map((item) => <article key={item.company}><h3 className="font-semibold">{item.role}</h3><p className="mt-1 text-sm text-muted">{item.company} · {item.period}</p><p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p></article>)}
      </div>
    </section>
  );
}
