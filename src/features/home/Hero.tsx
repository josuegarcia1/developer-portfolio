import Link from "next/link";
import { profile } from "@/features/profile/profile.data";
import { ResumeLink } from "@/features/resume/ResumeLink";

export function Hero() {
  return (
    <section className="max-w-3xl py-16 sm:py-24" aria-labelledby="intro-title">
      <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">{profile.title}</p>
      <h1 id="intro-title" className="mb-5 text-4xl font-bold tracking-tight sm:text-6xl">Hola, soy {profile.name}.</h1>
      <p className="mb-7 max-w-2xl text-lg leading-8 text-slate-600">{profile.introduction}</p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/projects" className="rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800">Ver proyectos</Link>
        <ResumeLink />
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
        <a href={profile.github} className="font-medium hover:text-brand">GitHub</a>
        <a href={profile.linkedin} className="font-medium hover:text-brand">LinkedIn</a>
        <span>{profile.location}</span>
      </div>
    </section>
  );
}
