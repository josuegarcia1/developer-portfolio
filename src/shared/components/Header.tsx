import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-5 sm:px-8">
        <Link href="/" aria-label="Josué García, inicio" className="text-2xl font-bold tracking-tight">JG<span className="text-brand">.</span></Link>
        <nav aria-label="Navegación principal" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
          <Link href="/" className="hover:text-brand">Inicio</Link>
          <Link href="/projects" className="hover:text-brand">Proyectos</Link>
          <Link href="/#sobre-mi" className="hover:text-brand">Sobre mí</Link>
          <Link href="/#contacto" className="hover:text-brand">Contacto</Link>
        </nav>
      </div>
    </header>
  );
}
