import { NextResponse } from "next/server"
import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "contacto@rentbyte.cl"
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "RentByte <onboarding@resend.dev>"
const MIN_EQUIPMENT_QUANTITY = 5
const ALLOWED_TERMS = new Set(["6 a 12 meses", "Más de 12 meses"])

type ContactPayload = {
  nombre?: string
  empresa?: string
  email?: string
  telefono?: string
  tipo?: string
  cantidad?: string
  plazo?: string
  comuna?: string
  requerimientos?: string
}

function normalize(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value)
  }

  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null

  if (!body) {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 })
  }

  const nombre = normalize(body.nombre)
  const empresa = normalize(body.empresa)
  const email = normalize(body.email)
  const telefono = normalize(body.telefono)
  const tipo = normalize(body.tipo)
  const cantidad = normalize(body.cantidad)
  const plazo = normalize(body.plazo)
  const comuna = normalize(body.comuna)
  const requerimientos = normalize(body.requerimientos)

  if (!nombre || !empresa || !email || !tipo || !cantidad || !plazo || !comuna || !requerimientos) {
    return NextResponse.json({ error: "Completa todos los campos obligatorios." }, { status: 400 })
  }

  const cantidadNumber = Number(cantidad)

  if (!Number.isInteger(cantidadNumber) || cantidadNumber < MIN_EQUIPMENT_QUANTITY) {
    return NextResponse.json({ error: "Ingresa una cantidad válida desde 5 equipos." }, { status: 400 })
  }

  if (!ALLOWED_TERMS.has(plazo)) {
    return NextResponse.json({ error: "Selecciona un plazo de arriendo desde 6 meses." }, { status: 400 })
  }

  const traceContext = { nombre, email }

  console.info("Contact form completed", traceContext)

  if (!resend) {
    console.error("Contact email send result", { ...traceContext, emailSent: false, reason: "Missing RESEND_API_KEY" })
    return NextResponse.json({ error: "Falta configurar RESEND_API_KEY." }, { status: 500 })
  }

  try {
    const emailResult = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      replyTo: email,
      subject: `Cotización RentByte - ${tipo} - ${empresa}`,
      text: [
        "Nueva solicitud de cotización desde rentbyte.cl",
        "",
        `Nombre: ${nombre}`,
        `Empresa: ${empresa}`,
        `Email: ${email}`,
        `Teléfono: ${telefono || "No informado"}`,
        `Tipo de equipo: ${tipo}`,
        `Cantidad estimada: ${cantidad}`,
        `Plazo: ${plazo}`,
        `Comuna o ciudad: ${comuna}`,
        "",
        "Requerimientos:",
        requerimientos,
      ].join("\n"),
    })

    if (emailResult.error) {
      console.error("Contact email send result", { ...traceContext, emailSent: false, error: emailResult.error.message })
      return NextResponse.json({ error: "No se pudo enviar la solicitud." }, { status: 500 })
    }

    console.info("Contact email send result", { ...traceContext, emailSent: true, emailId: emailResult.data?.id })

    return NextResponse.json({ ok: true })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)

    console.error("Contact email send result", { ...traceContext, emailSent: false, error: errorMessage })
    return NextResponse.json({ error: "No se pudo enviar la solicitud." }, { status: 500 })
  }
}
