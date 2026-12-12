"use client"

import type { FormEvent } from "react"
import { useState } from "react"

const equipmentOptions = [
  "Computadores",
  "Notebooks",
  "Servidores",
  "Infraestructura TI",
  "Capacitaciones",
  "Licitación",
  "Proyecto",
  "Otro",
]

const MIN_EQUIPMENT_QUANTITY = 5

const termOptions = [
  "6 a 12 meses",
  "Más de 12 meses",
]

type QuoteFormProps = {
  defaultEquipmentType?: string
  title?: string
}

export function QuoteForm({ defaultEquipmentType = "Computadores", title = "Solicita una cotización" }: QuoteFormProps) {
  const initialEquipmentType = equipmentOptions.includes(defaultEquipmentType) ? defaultEquipmentType : "Computadores"
  const [equipmentType, setEquipmentType] = useState(initialEquipmentType)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState<{ type: "success" | "error"; message: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const nombre = String(formData.get("nombre") ?? "").trim()
    const empresa = String(formData.get("empresa") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const telefono = String(formData.get("telefono") ?? "").trim()
    const tipo = String(formData.get("tipo") ?? equipmentType).trim()
    const cantidad = String(formData.get("cantidad") ?? "").trim()
    const plazo = String(formData.get("plazo") ?? "").trim()
    const comuna = String(formData.get("comuna") ?? "").trim()
    const requerimientos = String(formData.get("requerimientos") ?? "").trim()
    const cantidadNumber = Number(cantidad)

    if (!Number.isInteger(cantidadNumber) || cantidadNumber < MIN_EQUIPMENT_QUANTITY) {
      setSubmitState({
        type: "error",
        message: "Ingresa una cantidad válida desde 5 equipos.",
      })
      return
    }

    if (!termOptions.includes(plazo)) {
      setSubmitState({
        type: "error",
        message: "Selecciona un plazo de arriendo desde 6 meses.",
      })
      return
    }

    setIsSubmitting(true)
    setSubmitState(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          empresa,
          email,
          telefono,
          tipo,
          cantidad,
          plazo,
          comuna,
          requerimientos,
        }),
      })

      const result = (await response.json().catch(() => null)) as { error?: string } | null

      if (!response.ok) {
        throw new Error(result?.error || "No se pudo enviar la solicitud.")
      }

      form.reset()
      setEquipmentType(initialEquipmentType)
      setSubmitState({
        type: "success",
        message: "Solicitud enviada. Te contactaremos con una propuesta inicial.",
      })
    } catch (error) {
      setSubmitState({
        type: "error",
        message: error instanceof Error ? error.message : "No se pudo enviar la solicitud.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[22px] border border-[#24324c] bg-[#12203a] p-6 sm:p-7">
      <div>
        <h3 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-white">{title}</h3>
        <p className="mt-2 text-[14.5px] leading-[1.6] text-[#9fabc2]">
          Envía tu solicitud y nuestro equipo comercial la recibirá directamente para preparar la cotización.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Nombre</span>
          <input
            name="nombre"
            required
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Empresa</span>
          <input
            name="empresa"
            required
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Email</span>
          <input
            type="email"
            name="email"
            required
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Teléfono</span>
          <input
            name="telefono"
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Tipo de equipo</span>
          <select
            name="tipo"
            value={equipmentType}
            onChange={(event) => setEquipmentType(event.target.value)}
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          >
            {equipmentOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Cantidad estimada</span>
          <input
            type="number"
            name="cantidad"
            required
            min={MIN_EQUIPMENT_QUANTITY}
            step={1}
            inputMode="numeric"
            placeholder="Ej.: 25"
            onInvalid={(event) => event.currentTarget.setCustomValidity("Ingresa una cantidad válida desde 5 equipos.")}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Plazo</span>
          <select
            name="plazo"
            required
            defaultValue=""
            onInvalid={(event) => event.currentTarget.setCustomValidity("Selecciona un plazo de arriendo desde 6 meses.")}
            onChange={(event) => event.currentTarget.setCustomValidity("")}
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          >
            <option value="" disabled>
              Selecciona un plazo
            </option>
            {termOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#d6deed]">Comuna o ciudad</span>
          <input
            name="comuna"
            required
            placeholder="Ej: Las Condes"
            className="mt-2 h-11 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-sm font-medium text-[#d6deed]">Requerimientos técnicos o contexto</span>
        <textarea
          name="requerimientos"
          required
          rows={5}
          placeholder="Ej.: 25 notebooks para incorporación de personal, Microsoft 365, entrega en Santiago y soporte durante el período de arriendo"
          className="mt-2 w-full rounded-[10px] border border-[#31405c] bg-[#0f1a2e] px-3 py-3 text-sm text-white outline-none transition-colors focus:border-[#7fa8f5]"
        />
      </label>

      <p className="mt-4 text-[12.5px] leading-[1.5] text-[#9fabc2]">
        El envío de esta solicitud no implica un compromiso de contratación. Las condiciones comerciales y garantías serán definidas durante el proceso de
        cotización.
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 inline-flex items-center justify-center rounded-[10px] bg-[#1656c9] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2f6fe0]"
      >
        {isSubmitting ? "Enviando solicitud..." : "Enviar solicitud de cotización"}
      </button>

      {submitState ? (
        <p className={`mt-4 text-sm ${submitState.type === "success" ? "text-[#8fd6a6]" : "text-[#ffb4b4]"}`}>
          {submitState.message}
        </p>
      ) : null}
    </form>
  )
}
