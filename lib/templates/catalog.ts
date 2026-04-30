export type Template = {
  slug: string
  name: string
  industry: string
  tagline: string
  highlights: string[]
  idealFor: string[]
  deliverables: string[]
  image: string
}

export const templates: Template[] = [
  {
    slug: "restaurante-pro",
    name: "Restaurante Pro",
    industry: "Restauración",
    tagline: "Carta + reservas + mapas, diseñada para convertir.",
    highlights: ["Secciones pensadas para pedidos/reservas", "Velocidad y SEO local", "Copy orientado a acción"],
    idealFor: ["Restaurantes", "Cafeterías", "Take away"],
    deliverables: ["Landing + carta", "Integración reservas", "SEO local básico"],
    image: "/projects/web-toscana.png",
  },
  {
    slug: "servicios-locales",
    name: "Servicios Locales",
    industry: "Servicios",
    tagline: "Captación de leads para reformas, clínicas, asesorías y más.",
    highlights: ["Formulario de captación optimizado", "WhatsApp/llamada en 1 click", "Sección de confianza (reviews)"],
    idealFor: ["Reformas", "Clínicas", "Asesorías", "Servicios a domicilio"],
    deliverables: ["Landing + servicios", "Formulario + email", "Sección reviews"],
    image: "/projects/musevi.png",
  },
  {
    slug: "marca-personal",
    name: "Marca Personal",
    industry: "Profesionales",
    tagline: "Portfolio + captación para cerrar clientes por entrevista.",
    highlights: ["Sección de casos/portfolio", "Propuesta clara en 10 segundos", "CTA a reservas con Cal.com"],
    idealFor: ["Consultores", "Freelancers", "Agencias pequeñas"],
    deliverables: ["Portfolio", "Servicios", "Reservas"],
    image: "/projects/boilerplate.png",
  },
]

export function getTemplateBySlug(slug: string): Template | undefined {
  return templates.find((t) => t.slug === slug)
}

