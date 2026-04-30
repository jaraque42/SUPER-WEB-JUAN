"use client"

import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-16 lg:pt-24">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
              Studio de webs con IA
            </div>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Tu web moderna, lista para vender en semanas, no meses.
            </h1>
            <h2 className="text-xl text-white/80">
              Diseño premium + automatización con IA para que tu negocio tenga un
              sitio rápido, claro y con foco en conversión.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/plantillas"
                className="rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200 hover:translate-y-[-1px]"
              >
                Ver plantillas
              </Link>
              <Link
                href="/reservas"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/60"
              >
                Agendar entrevista
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-xs text-white/50">
              <span>Tiempo medio: 2-4 semanas</span>
              <span>Entrega por fases</span>
              <span>Soporte y mejoras</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-2 rounded-[32px] bg-[radial-gradient(circle_at_top,#5eead4,transparent_55%)] blur-2xl opacity-40" />
            <div className="relative rounded-[28px] border border-white/15 bg-white/5 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Mapa de proyecto
                </span>
                <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-[11px] text-emerald-200">
                  IA activa
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  "Discovery + posicionamiento",
                  "Wireframes y copy",
                  "Diseño UI moderno",
                  "Implementación Next.js",
                  "Optimización SEO y performance",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-300/20 via-cyan-300/10 to-transparent p-4 text-sm text-white/70">
                Entrega incremental y métricas desde el primer día.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Estrategia clara",
              text: "Definimos objetivos, contenido y propuesta antes de diseñar.",
            },
            {
              title: "Diseño premium",
              text: "UI moderna, tipografía cuidada y experiencia mobile-first.",
            },
            {
              title: "Automatización IA",
              text: "Propuestas, copy y soporte inteligente para tus clientes.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80"
            >
              <h3 className="text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-6xl">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Mis Proyectos</h2>
          <p className="mx-auto max-w-2xl text-white/60">
            Una selección de trabajos recientes enfocados en diseño premium, 
            experiencia de usuario y optimización para conversión.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Next.js Boilerplate",
              description: "Estructura profesional de Next.js optimizada para SEO y performance, con integración de Supabase.",
              url: "https://nextjs-boilerplate-ivory-theta-38.vercel.app/",
              image: "/projects/boilerplate.png",
              tag: "Development"
            },
            {
              title: "San Fernando Psicotécnico",
              description: "Landing page estratégica para centro médico, diseñada para maximizar la agenda de citas.",
              url: "https://landing-san-fernando-psicotecnico-s.vercel.app/",
              image: "/projects/san-fernando.png",
              tag: "Landing Page"
            },
            {
              title: "Helpdesk mitie",
              description: "Solución a medida para la gestión de incidencias IT, permitiendo un seguimiento eficiente de tickets.",
              url: "https://web-pruebas-hepldesk.vercel.app/",
              image: "/projects/helpdesk.png",
              tag: "Web App"
            },
            {
              title: "La Toscana Colmenar",
              description: "Web completa para restaurante italiano con carta digital y sistema de reservas.",
              url: "https://web-toscana-colmenar.vercel.app/",
              image: "/projects/web-toscana.png",
              tag: "Restaurante"
            },
            {
              title: "Akiba Art Madrid",
              description: "Tienda online de cultura japonesa y anime en Madrid, con catálogo de productos y experiencia de compra premium.",
              url: "https://akiba-art-madrid.vercel.app/",
              image: "/projects/akiba-art.png",
              tag: "E-commerce"
            },
            {
              title: "Musevi Obras y Reformas",
              description: "Web de servicios para empresa de reformas con portafolio de trabajos, solicitud de presupuestos y testimonios.",
              url: "https://obras-y-reformas-musevi.vercel.app/",
              image: "/projects/musevi.png",
              tag: "Servicios"
            },
          ].map((project) => (
            <a
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 transition-all hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className={`relative aspect-[16/10] overflow-hidden rounded-[24px] bg-white/5 flex items-center justify-center transition-transform duration-500`}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Tag */}
                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                  {project.tag}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>
                  <div className="rounded-full bg-white/5 p-2 text-white/40 transition-all group-hover:bg-emerald-400 group-hover:text-black">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/50 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-2xl text-center">
        <h2 className="text-3xl font-semibold text-white">¿Listo para empezar?</h2>
        <p className="mt-4 text-white/60">
          Hablemos sobre cómo podemos escalar tu negocio con una web de alto impacto.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/plantillas"
            className="rounded-full bg-emerald-300 px-8 py-4 text-sm font-semibold text-black transition hover:scale-[1.02]"
          >
            Empezar con una plantilla
          </Link>
        </div>
      </section>
    </main>
  )
}
