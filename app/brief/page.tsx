"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { getTemplateBySlug, templates } from "@/lib/templates/catalog"

type StepId = "template" | "about" | "details" | "contact" | "done"
type SendState = "idle" | "sending" | "sent" | "error"

type BriefData = {
  templateSlug: string
  industry: string
  goal: string
  mustHave: string
  colors: string
  domainStatus: "tengo" | "necesito" | "no_se"
  timeline: string
  budgetRange: string
  nombre: string
  email: string
  phone: string
}

type UTM = {
  source: string | null
  medium: string | null
  campaign: string | null
  content: string | null
  term: string | null
}

const budgetOptions = ["< 800€", "800€–1.500€", "1.500€–3.000€", "3.000€+"] as const

function StepShell({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {description ? <p className="mt-2 text-sm text-white/60">{description}</p> : null}
      </div>
      {children}
    </div>
  )
}

export default function BriefPage() {
  const [initialTemplateSlug, setInitialTemplateSlug] = useState<string>("")
  const [utm, setUtm] = useState<UTM>({
    source: null,
    medium: null,
    campaign: null,
    content: null,
    term: null,
  })

  useEffect(() => {
    const search = new URLSearchParams(window.location.search)
    const template = (search.get("template") ?? "").trim()
    setInitialTemplateSlug(template)
    setUtm({
      source: search.get("utm_source"),
      medium: search.get("utm_medium"),
      campaign: search.get("utm_campaign"),
      content: search.get("utm_content"),
      term: search.get("utm_term"),
    })
  }, [])

  const templateFromCatalog = useMemo(() => {
    if (!initialTemplateSlug) return undefined
    return getTemplateBySlug(initialTemplateSlug)
  }, [initialTemplateSlug])

  const [step, setStep] = useState<StepId>("template")
  const [sendState, setSendState] = useState<SendState>("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [data, setData] = useState<BriefData>(() => ({
    templateSlug: templateFromCatalog?.slug ?? "",
    industry: templateFromCatalog?.industry ?? "",
    goal: "",
    mustHave: "",
    colors: "",
    domainStatus: "no_se",
    timeline: "",
    budgetRange: "800€–1.500€",
    nombre: "",
    email: "",
    phone: "",
  }))

  useEffect(() => {
    if (!templateFromCatalog) return
    setData((prev) => ({
      ...prev,
      templateSlug: prev.templateSlug || templateFromCatalog.slug,
      industry: prev.industry || templateFromCatalog.industry,
    }))
    setStep((prev) => (prev === "template" ? "about" : prev))
  }, [templateFromCatalog])

  const chosenTemplate = useMemo(
    () => (data.templateSlug ? getTemplateBySlug(data.templateSlug) : undefined),
    [data.templateSlug]
  )

  const canGoNext = useMemo(() => {
    if (step === "template") return Boolean(data.templateSlug)
    if (step === "about") return Boolean(data.industry) && Boolean(data.goal)
    if (step === "details") return Boolean(data.timeline) && Boolean(data.budgetRange)
    if (step === "contact") return Boolean(data.nombre.trim()) && Boolean(data.email.trim())
    return true
  }, [data, step])

  const goNext = () => {
    if (!canGoNext) return
    setErrorMessage(null)
    if (step === "template") setStep("about")
    else if (step === "about") setStep("details")
    else if (step === "details") setStep("contact")
  }

  const goBack = () => {
    setErrorMessage(null)
    if (step === "contact") setStep("details")
    else if (step === "details") setStep("about")
    else if (step === "about") setStep("template")
  }

  async function submit() {
    if (!canGoNext || sendState === "sending") return
    setSendState("sending")
    setErrorMessage(null)

    try {
      const referrer = typeof document !== "undefined" ? document.referrer || null : null
      const payload = {
        nombre: data.nombre.trim(),
        email: data.email.trim(),
        phone: data.phone.trim() || null,
        templateSlug: data.templateSlug,
        industry: data.industry,
        goal: data.goal,
        mustHave: data.mustHave || null,
        colors: data.colors || null,
        domainStatus: data.domainStatus,
        timeline: data.timeline,
        budgetRange: data.budgetRange,
        utm,
        referrer,
      }

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null

      if (!res.ok || !json?.ok) {
        throw new Error(json?.error ?? "No se pudo enviar el brief")
      }

      setSendState("sent")
      setStep("done")
    } catch (err) {
      setSendState("error")
      setErrorMessage(err instanceof Error ? err.message : "Error desconocido")
    }
  }

  return (
    <main className="min-h-screen px-6 pb-24 pt-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">Brief express</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">En 2–3 minutos</h1>
          <p className="mt-3 text-white/60">
            Cuanto mejor sea el brief, más rápida será la entrega.
          </p>
        </div>

        {step === "template" ? (
          <StepShell
            title="Elige tu plantilla"
            description="Selecciona la base y la adaptamos a tu negocio."
          >
            <div className="grid gap-4">
              <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                Plantilla
              </label>
              <select
                value={data.templateSlug}
                onChange={(e) => {
                  const slug = e.target.value
                  const t = getTemplateBySlug(slug)
                  setData((prev) => ({
                    ...prev,
                    templateSlug: slug,
                    industry: t?.industry ?? prev.industry,
                  }))
                }}
                className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-emerald-300/50"
              >
                <option value="" className="bg-black">
                  Selecciona una plantilla…
                </option>
                {templates.map((t) => (
                  <option key={t.slug} value={t.slug} className="bg-black">
                    {t.name} · {t.industry}
                  </option>
                ))}
              </select>

              {chosenTemplate ? (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white/70">
                  <div className="text-sm font-semibold text-white">{chosenTemplate.name}</div>
                  <div className="mt-2 text-sm text-white/60">{chosenTemplate.tagline}</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {chosenTemplate.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/65"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <Link
                href="/plantillas"
                className="text-xs text-white/40 hover:text-white transition"
              >
                ← Volver a plantillas
              </Link>
              <button
                type="button"
                onClick={goNext}
                disabled={!canGoNext}
                className="rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200 disabled:opacity-50"
              >
                Continuar
              </button>
            </div>
          </StepShell>
        ) : step === "about" ? (
          <StepShell
            title="Tu negocio"
            description="Esto define el enfoque de conversión y la estructura."
          >
            <div className="grid gap-5">
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Sector
                </label>
                <input
                  value={data.industry}
                  onChange={(e) => setData((p) => ({ ...p, industry: e.target.value }))}
                  placeholder="Restaurante, reformas, clínica…"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Objetivo principal
                </label>
                <input
                  value={data.goal}
                  onChange={(e) => setData((p) => ({ ...p, goal: e.target.value }))}
                  placeholder="Reservas, llamadas, formularios, ventas…"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Imprescindible (opcional)
                </label>
                <textarea
                  rows={4}
                  value={data.mustHave}
                  onChange={(e) => setData((p) => ({ ...p, mustHave: e.target.value }))}
                  placeholder="Ej: WhatsApp, reseñas Google, carta, galerías, SEO local…"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goBack}
                className="text-xs text-white/40 hover:text-white transition"
              >
                ← Atrás
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canGoNext}
                className="rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200 disabled:opacity-50"
              >
                Continuar
              </button>
            </div>
          </StepShell>
        ) : step === "details" ? (
          <StepShell
            title="Detalles rápidos"
            description="Nos ayuda a estimar plazos y priorizar."
          >
            <div className="grid gap-5">
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Colores / estilo (opcional)
                </label>
                <input
                  value={data.colors}
                  onChange={(e) => setData((p) => ({ ...p, colors: e.target.value }))}
                  placeholder="Ej: verde + negro, minimalista, elegante…"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                />
              </div>

              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Dominio
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {[
                    { id: "tengo", label: "Ya tengo" },
                    { id: "necesito", label: "Necesito dominio" },
                    { id: "no_se", label: "No lo sé" },
                  ].map((x) => (
                    <button
                      key={x.id}
                      type="button"
                      onClick={() =>
                        setData((p) => ({ ...p, domainStatus: x.id as BriefData["domainStatus"] }))
                      }
                      className={[
                        "rounded-2xl border px-4 py-3 text-sm transition",
                        data.domainStatus === x.id
                          ? "border-emerald-200/40 bg-emerald-400/10 text-emerald-100"
                          : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
                      ].join(" ")}
                    >
                      {x.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Plazo deseado
                  </label>
                  <input
                    value={data.timeline}
                    onChange={(e) => setData((p) => ({ ...p, timeline: e.target.value }))}
                    placeholder="Ej: 2 semanas, 1 mes…"
                    className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Presupuesto
                  </label>
                  <select
                    value={data.budgetRange}
                    onChange={(e) => setData((p) => ({ ...p, budgetRange: e.target.value }))}
                    className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-emerald-300/50"
                  >
                    {budgetOptions.map((b) => (
                      <option key={b} value={b} className="bg-black">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goBack}
                className="text-xs text-white/40 hover:text-white transition"
              >
                ← Atrás
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canGoNext}
                className="rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-200 disabled:opacity-50"
              >
                Continuar
              </button>
            </div>
          </StepShell>
        ) : step === "contact" ? (
          <StepShell
            title="Datos de contacto"
            description="Te envío un resumen y el enlace de agenda."
          >
            <div className="grid gap-5">
              <div className="grid gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Nombre
                </label>
                <input
                  value={data.nombre}
                  onChange={(e) => setData((p) => ({ ...p, nombre: e.target.value }))}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))}
                    className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Teléfono (opcional)
                  </label>
                  <input
                    value={data.phone}
                    onChange={(e) => setData((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+34…"
                    className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-emerald-300/50"
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white/70">
                <div className="text-sm font-semibold text-white">Resumen</div>
                <div className="mt-2 text-sm text-white/60">
                  Plantilla:{" "}
                  <span className="text-white/80">
                    {chosenTemplate?.name ?? data.templateSlug}
                  </span>
                  <br />
                  Sector: <span className="text-white/80">{data.industry}</span>
                  <br />
                  Objetivo: <span className="text-white/80">{data.goal}</span>
                  <br />
                  Plazo: <span className="text-white/80">{data.timeline}</span>
                  <br />
                  Presupuesto: <span className="text-white/80">{data.budgetRange}</span>
                </div>
              </div>

              {sendState === "error" ? (
                <p className="text-sm text-red-200">
                  {errorMessage ?? "No se pudo enviar. Intenta de nuevo."}
                </p>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                className="text-xs text-white/40 hover:text-white transition"
              >
                ← Atrás
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={!canGoNext || sendState === "sending"}
                className="rounded-full bg-emerald-300 px-8 py-4 text-sm font-semibold text-black transition hover:bg-emerald-200 disabled:opacity-50"
              >
                {sendState === "sending" ? "Enviando…" : "Enviar y continuar"}
              </button>
            </div>
          </StepShell>
        ) : (
          <StepShell
            title="Listo"
            description="Te envié un resumen por email. Ahora agenda tu entrevista."
          >
            <div className="space-y-4">
              <Link
                href={`/reservas?name=${encodeURIComponent(data.nombre)}&email=${encodeURIComponent(data.email)}&notes=${encodeURIComponent(
                  `Plantilla: ${chosenTemplate?.name ?? data.templateSlug}\nSector: ${data.industry}\nObjetivo: ${data.goal}\nPlazo: ${data.timeline}\nPresupuesto: ${data.budgetRange}`
                )}`}
                className="inline-flex w-full items-center justify-center rounded-full bg-emerald-300 px-8 py-4 text-sm font-semibold text-black transition hover:bg-emerald-200"
              >
                Agendar entrevista
              </Link>
              <Link
                href="/plantillas"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white/80 transition hover:bg-white/10"
              >
                Ver más plantillas
              </Link>
            </div>
          </StepShell>
        )}

        <div className="mx-auto mt-6 max-w-2xl text-center text-xs text-white/40">
          Al enviar aceptas ser contactado para continuar el proceso.
        </div>
      </div>
    </main>
  )
}

