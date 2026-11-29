import Link from "next/link";
import { Hero } from "@/features/home/Hero";
import { AboutSection } from "@/features/profile/AboutSection";
import { TechnologySection } from "@/features/technologies/TechnologySection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { ProjectList } from "@/features/projects/ProjectList";
import { projects } from "@/features/projects/projects.data";
import { ContactSection } from "@/features/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="proyectos" className="border-t border-slate-200 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">Proyectos destacados</h2>
          <Link href="/projects" className="text-sm font-semibold text-brand hover:underline">Ver todos →</Link>
        </div>
        <ProjectList projects={projects.slice(0, 3)} />
      </section>
      <TechnologySection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
