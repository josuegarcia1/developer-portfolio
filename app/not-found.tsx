import Link from "next/link";

export default function NotFound() {
  return <section className="py-20"><h1 className="mb-4 text-3xl font-semibold">Página no encontrada</h1><p className="mb-6 text-muted">El contenido solicitado no está disponible.</p><Link href="/" className="font-semibold text-brand hover:underline">Volver al inicio</Link></section>;
}
