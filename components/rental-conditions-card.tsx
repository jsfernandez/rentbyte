import type { LucideIcon } from "lucide-react"
import { Building2, CalendarClock, ClipboardCheck, FileText, ShieldCheck, Wrench } from "lucide-react"

import { cn } from "@/lib/utils"

const rentalConditions: Array<{
  icon: LucideIcon
  title: string
  description: string
}> = [
  {
    icon: Building2,
    title: "Desde 5 equipos",
    description: "Soluciones de arriendo orientadas a empresas e instituciones.",
  },
  {
    icon: CalendarClock,
    title: "Desde 6 meses",
    description: "Contratos con un período mínimo de seis meses.",
  },
  {
    icon: ClipboardCheck,
    title: "Evaluación comercial",
    description: "Contratación sujeta a validación de antecedentes comerciales.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía de arriendo",
    description:
      "Boleta bancaria, depósito en garantía, pagaré notarial u otro instrumento aceptado, según evaluación comercial y características del proyecto.",
  },
  {
    icon: FileText,
    title: "Contrato formal",
    description: "Condiciones y responsabilidades establecidas antes de la entrega.",
  },
  {
    icon: Wrench,
    title: "Respaldo técnico",
    description: "Reemplazo de equipos ante defectos de fabricación.",
  },
]

type RentalConditionsCardProps = {
  className?: string
}

export function RentalConditionsCard({ className }: RentalConditionsCardProps) {
  return (
    <section
      aria-labelledby="rental-conditions-heading"
      className={cn("rounded-2xl border border-[#24324c] bg-[#12203a] p-5", className)}
    >
      <div>
        <h3 id="rental-conditions-heading" className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-white">
          Condiciones de contratación
        </h3>
        <p className="mt-2 text-[14px] leading-[1.55] text-[#b9c5da]">
          Requisitos para garantizar un servicio seguro, confiable y continuo.
        </p>
      </div>

      <ul className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2" aria-label="Condiciones comerciales de arriendo">
        {rentalConditions.map((condition) => {
          const Icon = condition.icon

          return (
            <li key={condition.title} className="flex gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1656c9]/15 text-[#7fa8f5]">
                <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div>
                <h4 className="text-[14px] font-bold leading-snug text-white">{condition.title}</h4>
                <p className="mt-1 text-[13px] leading-[1.5] text-[#b9c5da]">{condition.description}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-5 border-t border-[#2a3954] pt-5">
        <div className="rounded-xl bg-[#0f1a2e] px-4 py-4 ring-1 ring-[#24324c]/80">
          <p className="text-[14px] font-bold text-white">¿Necesitas 50 equipos o más?</p>
          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#cdd8ea]">
            Coordinamos la disponibilidad, preparación y despliegue de proyectos de gran escala. Los plazos de implementación dependerán de los
            requerimientos y disponibilidad.
          </p>
        </div>
      </div>
    </section>
  )
}
