import { profile } from "@/features/profile/profile.data";

export function ContactSection() {
  return (
    <section id="contacto" className="border-t border-slate-200 py-12">
      <h2 className="mb-3 text-2xl font-semibold">Contacto</h2>
      <p className="mb-5 text-slate-600">Disponible para oportunidades de desarrollo de software junior.</p>
      <div className="flex flex-wrap gap-4 text-sm font-semibold text-brand">
        <a className="hover:underline" href={profile.github}>GitHub</a>
        <a className="hover:underline" href={profile.linkedin}>LinkedIn</a>
        <a className="hover:underline" href={`mailto:${profile.email}`}>Correo profesional</a>
      </div>
    </section>
  );
}
