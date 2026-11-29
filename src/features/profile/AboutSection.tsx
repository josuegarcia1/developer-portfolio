import { profile } from "./profile.data";

export function AboutSection() {
  return (
    <section id="sobre-mi" className="border-t border-slate-200 py-12">
      <h2 className="mb-5 text-2xl font-semibold">Sobre mí</h2>
      <p className="mb-6 max-w-3xl leading-7 text-slate-600">{profile.about}</p>
      <h3 className="mb-2 font-semibold">Formación</h3>
      <p className="mb-2 text-slate-600">{profile.education}</p>
      <p className="text-slate-600">{profile.languages}</p>
    </section>
  );
}
