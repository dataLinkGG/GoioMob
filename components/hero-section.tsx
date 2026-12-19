import Image from "next/image"
import { Star, ArrowDown } from "lucide-react"
import { asset } from "@/lib/site"

const WHATSAPP_BOT_URL = "https://wa.me/554497299191"

function HeroRating({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-sm text-muted-foreground ${className ?? ""}`}>
      <span className="flex items-center gap-1">
        <span className="font-semibold text-foreground">5.0</span>
        <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
      </span>
      <span className="h-4 w-px bg-border" aria-hidden="true" />
      <span>
        Mais de <span className="font-semibold text-foreground">1.000</span> downloads
      </span>
    </div>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 pt-12 pb-20 lg:flex-row lg:gap-16 lg:px-8 lg:py-28">
        {/* Text content */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Disponível em Goioerê, PR
          </span>

          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            A mobilidade que{" "}
            <span className="text-accent">Goioerê</span> merece.
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Viagens seguras com motoristas locais em Goioerê.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://play.google.com/store/apps/details?id=br.com.goiomob.passenger.drivermachine"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <ArrowDown className="h-4 w-4" />
              Baixar App Passageiro
            </a>
            <a
              href="#motoristas"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Quero ser Motorista
            </a>
          </div>

          <a
            href={WHATSAPP_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pedir pelo WhatsApp →
          </a>

          <HeroRating className="mt-8 hidden lg:flex" />
        </div>

        {/* Phone mockup — LCP element */}
        <div className="relative flex w-full flex-1 items-center justify-center">
          <div className="relative w-full max-w-[16rem] sm:max-w-[18rem] lg:max-w-[20rem] [contain:layout]">
            <Image
              src={asset("/print_phone.png")}
              alt="Mapa e confirmação de viagem no app Goio Mob"
              width={320}
              height={640}
              className="h-auto w-full object-contain"
              sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
              priority
              fetchPriority="high"
            />
          </div>
          <div className="absolute -z-10 h-72 w-72 rounded-full border border-accent/20 lg:h-96 lg:w-96" aria-hidden="true" />
          <div
            className="absolute -z-10 h-96 w-96 rounded-full border border-accent/10 lg:h-[28rem] lg:w-[28rem]"
            aria-hidden="true"
          />
        </div>

        <HeroRating className="lg:hidden" />
      </div>
    </section>
  )
}
