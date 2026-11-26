import { lazy, Suspense, useSyncExternalStore } from "react"
import type { ReactNode } from "react"
import { Download } from "lucide-react"

interface PdfReaderProps {
  src: string
  title: string
  filename: string
  menuControl: ReactNode
}

const PdfDocument = lazy(() => import("./pdf-document"))
const desktopLayout = window.matchMedia("(min-width: 48rem)") // Tailwind's md breakpoint.

function subscribeToDesktopLayout(onChange: () => void) {
  desktopLayout.addEventListener("change", onChange)
  return () => desktopLayout.removeEventListener("change", onChange)
}

function isDesktopLayout() {
  return desktopLayout.matches
}

export function PdfReader({ src, title, filename, menuControl }: PdfReaderProps) {
  const showPreview = useSyncExternalStore(subscribeToDesktopLayout, isDesktopLayout)

  if (!showPreview) {
    return (
      <>
        <header className="flex h-14 shrink-0 items-center px-2">{menuControl}</header>
        <section className="min-h-0 flex-1 overflow-y-auto px-6 py-12">
          <h1 className="break-words font-serif text-3xl">{title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">PDF preview is unavailable on mobile.</p>
          <a
            href={src}
            download={filename}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Download className="size-4" aria-hidden="true" />
            Download PDF
          </a>
        </section>
      </>
    )
  }

  return (
    <Suspense fallback={<p role="status" className="grid h-full place-items-center text-xs text-muted-foreground">Loading PDF…</p>}>
      <PdfDocument key={src} src={src} title={title} filename={filename} />
    </Suspense>
  )
}
