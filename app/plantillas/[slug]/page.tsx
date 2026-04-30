import Link from "next/link"
import { notFound } from "next/navigation"
import { getTemplateBySlug, templates } from "@/lib/templates/catalog"

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const t = getTemplateBySlug(slug)
  if (!t) return {}
  return {
    title: `${t.name} | Plantillas`,
    description: t.tagline,
  }
}

export default async function PlantillaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const t = getTemplateBySlug(slug)
  if (!t) return notFound()

  return (
    <main className="min-h-screen px-6 pb-24 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/50">
              Plantilla · {t.industry}
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              {t.name}
            </h1>
            <p className="mt-4 max-w-2xl text-white/70">{t.tagline}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/brief?template=${encodeURIComponent(t.slug)}`}
                className="rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200 hover:translate-y-[-1px]"
              >
                Empezar brief express
              </Link>
              <Link
                href="/plantillas"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/60"
              >
                Ver todas
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {t.highlights.map((h) => (
                <div
                  key={h}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/70"
                >
                  <div className="flex items-center gap-2 text-white/85">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    <span className="font-semibold">Beneficio</span>
                  </div>
                  <p className="mt-2 text-white/60">{h}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-2 rounded-[32px] bg-[radial-gradient(circle_at_top,#5eead4,transparent_55%)] blur-2xl opacity-35" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-white/5 p-2 backdrop-blur">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-white/5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                  {t.industry}
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Incluye
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  {t.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl bg-white/5 p-4 text-sm text-white/65">
                  <div className="font-semibold text-white/80">Ideal para</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {t.idealFor.map((x) => (
                      <span
                        key={x}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/65"
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/brief?template=${encodeURIComponent(t.slug)}`}
                    className="inline-flex w-full items-center justify-center rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200"
                  >
                    Continuar con el brief
                  </Link>
                  <p className="mt-3 text-center text-xs text-white/40">
                    Te lleva 2–3 minutos. Después podrás agendar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
          <h2 className="text-xl font-semibold text-white">
            ¿Cómo funciona?
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "1) Brief express",
                text: "Definimos sector, objetivo y requisitos clave. Sin reuniones eternas.",
              },
              {
                title: "2) Entrevista + ajustes",
                text: "Aterrizamos detalles y adaptamos la plantilla a tu negocio.",
              },
              {
                title: "3) Entrega lista para vender",
                text: "Publicamos una web rápida, clara y medible desde el día 1.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80"
              >
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-white/60">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

