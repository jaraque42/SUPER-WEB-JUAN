import Link from "next/link"
import { templates } from "@/lib/templates/catalog"

export const metadata = {
  title: "Plantillas | Juan Araque",
  description: "Elige una plantilla lista para vender: diseñada para conversión, rápida y escalable.",
}

export default function PlantillasPage() {
  const industries = Array.from(new Set(templates.map((t) => t.industry))).sort()

  return (
    <main className="min-h-screen px-6 pb-24 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">
            Plantillas
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-white">
            Webs tipo plantilla listas para convertir
          </h1>
          <p className="mt-3 max-w-3xl text-white/60">
            Elige una plantilla por sector, rellena un brief express en 2–3 minutos y agenda
            una entrevista. Te llevas una web moderna con foco en ventas, sin empezar desde cero.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/60">
            Sectores:
          </span>
          {industries.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/70"
            >
              {industry}
            </span>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <Link
              key={t.slug}
              href={`/plantillas/${t.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 transition-all hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-white/5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                  {t.industry}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-white transition-colors group-hover:text-emerald-300">
                      {t.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                      {t.tagline}
                    </p>
                  </div>
                  <div className="rounded-full bg-white/5 p-2 text-white/40 transition-all group-hover:bg-emerald-400 group-hover:text-black">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {t.highlights.slice(0, 3).map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/65"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-r from-emerald-300/15 via-cyan-300/10 to-transparent p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">¿No sabes cuál elegir?</h2>
              <p className="mt-2 text-sm text-white/65">
                Agenda una entrevista y te recomiendo la mejor opción según tu negocio.
              </p>
            </div>
            <Link
              href="/reservas"
              className="inline-flex items-center justify-center rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200 hover:translate-y-[-1px]"
            >
              Agendar entrevista
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

