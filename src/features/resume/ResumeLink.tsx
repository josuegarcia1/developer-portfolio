// Enable this link only after selecting and approving the public CV.
const resumeUrl: string | null = null;

export function ResumeLink() {
  if (!resumeUrl) return <span className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-muted">CV próximamente disponible</span>;
  return <div className="flex flex-wrap gap-3"><a href={resumeUrl} className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold hover:bg-panel">Ver CV</a><a href={resumeUrl} download className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold hover:bg-panel">Descargar CV</a></div>;
}
