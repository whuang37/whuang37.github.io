import { cn } from "@/lib/utils"
import { PanelLeftClose } from "lucide-react"

type Tab = "about" | "cv" | "publications" | "photography"

interface SidebarProps {
  activeTab: Tab
  mobileMenuOpen: boolean
  onClose: () => void
}

export function Sidebar({ activeTab, mobileMenuOpen, onClose }: SidebarProps) {
  const tabs = ["about", "cv", "publications", "photography"] as const

  return (
    <aside
      id="site-sidebar"
      style={{ borderRight: '3px double var(--border)' }}
      className={cn(
        "relative z-50 w-[200px] shrink-0 bg-background md:sticky md:top-0 md:h-screen",
        "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:touch-pan-y max-md:shadow-lg",
        "max-md:transition-transform max-md:duration-150",
        mobileMenuOpen ? "max-md:translate-x-0" : "max-md:-translate-x-full",
      )}
    >
      {mobileMenuOpen && (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-1.5 flex h-11 w-11 items-center justify-center rounded text-muted-foreground hover:bg-foreground/10 hover:text-foreground md:hidden"
          aria-label="Close menu"
          aria-expanded={true}
          aria-controls="site-sidebar"
        >
          <PanelLeftClose className="h-6 w-6" />
        </button>
      )}
      {/* Ribbon Bookmark */}
      <div className="absolute top-0 left-8 w-8 h-40 z-10 group">
        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, oklch(0.42 0.18 25), oklch(0.52 0.18 25) 50%, oklch(0.42 0.18 25))',
            border: '1px solid oklch(0.42 0.18 25)',
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 12px), 0 100%)',
            boxShadow: '2px 2px 6px rgba(0,0,0,0.3), inset -1px -1px 2px rgba(0,0,0,0.2)',
          }}
        >
        </div>
      </div>
      <nav className="flex flex-col gap-2 px-6 py-8 pt-54">
        {tabs.map((tab) => (
          <a
            key={tab}
            href={tab === "about" ? "/" : `/${tab}/`}
            aria-current={activeTab === tab ? "page" : undefined}
            className="py-1 text-left text-xs uppercase tracking-widest text-foreground/40 transition-colors hover:text-foreground/70 aria-[current=page]:text-foreground"
          >
            {tab === "cv" ? "Curriculum Vitae" : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </a>
        ))}
      </nav>

    </aside>
  )
}
