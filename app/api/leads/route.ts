import { NextResponse } from "next/server"
import { Resend } from "resend"
import { getSupabaseAdmin } from "@/lib/supabase/admin"

type LeadPayload = {
  nombre?: unknown
  email?: unknown
  phone?: unknown
  templateSlug?: unknown
  industry?: unknown
  goal?: unknown
  mustHave?: unknown
  colors?: unknown
  domainStatus?: unknown
  timeline?: unknown
  budgetRange?: unknown
  utm?: unknown
  referrer?: unknown
}

function safeText(value: unknown, max = 5000): string | null {
  if (value == null) return null
  const text = String(value).trim()
  if (!text) return null
  return text.length > max ? text.slice(0, max) : text
}

function formatUtm(utm: unknown): string | null {
  if (!utm || typeof utm !== "object") return null
  const u = utm as Record<string, unknown>
  const parts = [
    ["utm_source", u.source],
    ["utm_medium", u.medium],
    ["utm_campaign", u.campaign],
    ["utm_content", u.content],
    ["utm_term", u.term],
  ]
    .map(([k, v]) => {
      const t = safeText(v, 200)
      return t ? `${k}=${t}` : null
    })
    .filter(Boolean)
  return parts.length ? parts.join("&") : null
}

export async function POST(req: Request) {
  const payload = (await req.json().catch(() => null)) as LeadPayload | null
  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const nombre = safeText(payload.nombre, 200)
  const email = safeText(payload.email, 200)

  if (!nombre || !email) {
    return NextResponse.json({ error: "Missing nombre or email" }, { status: 400 })
  }

  const templateSlug = safeText(payload.templateSlug, 120)
  const industry = safeText(payload.industry, 120)
  const goal = safeText(payload.goal, 300)
  const mustHave = safeText(payload.mustHave, 1200)
  const colors = safeText(payload.colors, 300)
  const domainStatus = safeText(payload.domainStatus, 40)
  const timeline = safeText(payload.timeline, 120)
  const budgetRange = safeText(payload.budgetRange, 120)
  const phone = safeText(payload.phone, 80)
  const utmText = formatUtm(payload.utm)
  const referrer = safeText(payload.referrer, 500)

  let stored = false
  let emailed = false
  let storeError: string | null = null
  let emailError: string | null = null

  const objectiveLines = [
    "Brief plantilla",
    templateSlug ? `Plantilla: ${templateSlug}` : null,
    industry ? `Sector: ${industry}` : null,
    goal ? `Objetivo: ${goal}` : null,
    mustHave ? `Imprescindible: ${mustHave}` : null,
    colors ? `Colores/estilo: ${colors}` : null,
    domainStatus ? `Dominio: ${domainStatus}` : null,
    timeline ? `Plazo: ${timeline}` : null,
    budgetRange ? `Presupuesto: ${budgetRange}` : null,
    phone ? `Teléfono: ${phone}` : null,
    referrer ? `Referrer: ${referrer}` : null,
    utmText ? `UTM: ${utmText}` : null,
  ].filter(Boolean)

  try {
    const supabase = getSupabaseAdmin()
    const forwardedFor = req.headers.get("x-forwarded-for") ?? ""
    const ip = forwardedFor.split(",")[0]?.trim() || null
    const userAgent = req.headers.get("user-agent") || null

    const { error } = await supabase.from("leads").insert({
      nombre,
      email,
      tipo_negocio: "Plantilla",
      paginas: templateSlug,
      idioma: industry,
      objetivo: objectiveLines.join("\n"),
      plazo: timeline,
      presupuesto: budgetRange,
      source: "api/leads",
      user_agent: userAgent,
      ip,
    })

    if (error) throw error
    stored = true
  } catch (err) {
    storeError = err instanceof Error ? err.message : "Unknown error"
  }

  const apiKey = process.env.RESEND_API_KEY
  const calUrl = process.env.NEXT_PUBLIC_CAL_COM_URL ?? "https://cal.com/juan-araque"

  if (apiKey) {
    try {
      const resend = new Resend(apiKey)
      const toAddress = process.env.LEADS_TO ?? "kjaraquer@gmail.com"
      const fromAddress = process.env.RESEND_FROM ?? "onboarding@resend.dev"

      await resend.emails.send({
        from: fromAddress,
        to: toAddress,
        subject: `Brief plantilla: ${nombre} (${templateSlug ?? "sin plantilla"})`,
        text: objectiveLines.join("\n"),
      })

      // Confirmación al lead (si el dominio del from lo permite).
      await resend.emails.send({
        from: fromAddress,
        to: email,
        subject: "Recibido: tu brief express",
        text: [
          `Hola ${nombre},`,
          "",
          "He recibido tu brief. Siguiente paso: agenda una entrevista para aterrizar detalles.",
          "",
          `Agenda aquí: ${calUrl}`,
          "",
          "Resumen:",
          objectiveLines.join("\n"),
        ].join("\n"),
      })

      emailed = true
    } catch (err) {
      emailError = err instanceof Error ? err.message : "Unknown error"
    }
  }

  if (!stored && !emailed) {
    return NextResponse.json(
      { ok: false, stored, emailed, storeError, emailError },
      { status: 500 }
    )
  }

  return NextResponse.json({ ok: true, stored, emailed })
}
