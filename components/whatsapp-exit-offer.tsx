"use client"

import { useEffect, useId, useRef, useState } from "react"
import { X } from "lucide-react"

const WHATSAPP_BOT_URL = "https://wa.me/554497299191"
const SESSION_KEY = "goiomob-whatsapp-exit-offer"
const DESKTOP_ARM_MS = 4000
const MOBILE_IDLE_MS = 10000
const DESKTOP_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 768px)"

const CONVERSION_SELECTOR = [
  'a[href*="play.google.com"]',
  'a[href*="apps.apple.com"]',
  'a[href="#motoristas"]',
  `a[href="${WHATSAPP_BOT_URL}"]`,
].join(",")

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function hasSeenOffer() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1"
  } catch {
    return false
  }
}

function markOfferSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1")
  } catch {
    // Ignore private-mode storage failures; the offer still works for this page view.
  }
}

export function WhatsAppExitOffer() {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    if (hasSeenOffer()) return

    const desktopMedia = window.matchMedia(DESKTOP_QUERY)
    const syncDesktop = () => setIsDesktop(desktopMedia.matches)
    syncDesktop()
    desktopMedia.addEventListener("change", syncDesktop)

    let converted = false
    let shown = false
    let armed = false
    let idleTimer = 0
    let armTimer = 0

    const showOffer = () => {
      if (shown || converted || hasSeenOffer()) return
      shown = true
      markOfferSeen()
      setIsDesktop(desktopMedia.matches)
      setVisible(true)
    }

    const onConversionClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (!target.closest(CONVERSION_SELECTOR)) return
      converted = true
      markOfferSeen()
      window.clearTimeout(idleTimer)
    }

    const onDesktopLeave = (event: MouseEvent) => {
      if (!armed || !desktopMedia.matches) return
      if (event.clientY > 0) return
      showOffer()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVisible(false)
    }

    document.addEventListener("click", onConversionClick, true)
    document.addEventListener("keydown", onKeyDown)

    if (desktopMedia.matches) {
      armTimer = window.setTimeout(() => {
        armed = true
      }, DESKTOP_ARM_MS)
      document.documentElement.addEventListener("mouseleave", onDesktopLeave)
    } else {
      idleTimer = window.setTimeout(showOffer, MOBILE_IDLE_MS)
    }

    return () => {
      desktopMedia.removeEventListener("change", syncDesktop)
      document.removeEventListener("click", onConversionClick, true)
      document.removeEventListener("keydown", onKeyDown)
      document.documentElement.removeEventListener("mouseleave", onDesktopLeave)
      window.clearTimeout(idleTimer)
      window.clearTimeout(armTimer)
    }
  }, [])

  useEffect(() => {
    if (visible && isDesktop) closeRef.current?.focus()
  }, [visible, isDesktop])

  if (!visible) return null

  const dismiss = () => setVisible(false)

  if (isDesktop) {
    return (
      <div className="pointer-events-none fixed inset-x-0 top-20 z-40 flex justify-center px-4">
        <div
          role="dialog"
          aria-labelledby={titleId}
          className="pointer-events-auto w-full max-w-md rounded-xl border border-border bg-background p-4 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p id={titleId} className="text-sm font-medium text-foreground">
                Prefere pedir pelo WhatsApp em vez de baixar o app agora?
              </p>
              <a
                href={WHATSAPP_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Pedir pelo WhatsApp →
              </a>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={dismiss}
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Fechar convite do WhatsApp"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="mt-3 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Agora não
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[5.75rem] left-4 right-4 z-40 rounded-xl border border-border bg-background p-3 shadow-lg"
    >
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-foreground">Sem o app agora? Peça a corrida pelo WhatsApp.</p>
          <a
            href={WHATSAPP_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pedir pelo WhatsApp →
          </a>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Dispensar aviso do WhatsApp"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
