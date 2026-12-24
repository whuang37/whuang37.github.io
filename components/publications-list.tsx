import { useState } from "react"
import { publications } from "@/content/publications"

const linkLabels: Record<string, string> = {
  doi: "DOI",
  arxiv: "arXiv",
  biorxiv: "bioRxiv",
  code: "Code",
  video: "Video",
  website: "Website",
}

const types = ["All", "Published", "Preprints"] as const
type Filters = { type: (typeof types)[number]; year: string }

const papers = publications.map((paper) => ({
  ...paper,
  year: String(paper.year ?? "Unknown"),
  type: /\bpreprint\b/i.test(paper.proceeding) ? "Preprints" : "Published",
}))
const years = Array.from(new Set(papers.map((paper) => paper.year)))

export function PublicationsList() {
  const [filters, setFilters] = useState<Filters>(() =>
    window.history.state?.publicationFilters ?? { type: "All", year: "" }
  )

  function updateFilters(next: Filters) {
    window.history.replaceState({ ...window.history.state, publicationFilters: next }, "")
    setFilters(next)
  }

  const byYear = filters.year ? papers.filter((paper) => paper.year === filters.year) : papers
  const visible = filters.type === "All" ? byYear : byYear.filter((paper) => paper.type === filters.type)
  const groupedPublications = years
    .map((year) => ({ year, entries: visible.filter((paper) => paper.year === year) }))
    .filter(({ entries }) => entries.length > 0)

  return (
    <section className="space-y-8 pb-8">
      <header>
        <h1 className="text-4xl font-serif">Publications</h1>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
          <div role="group" aria-label="Publication type" className="flex flex-wrap gap-x-4 sm:gap-x-6">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={filters.type === type}
                onClick={() => updateFilters({ ...filters, type })}
                className="cursor-pointer border-b border-transparent py-2 text-muted-foreground hover:text-foreground aria-pressed:border-current aria-pressed:text-foreground"
              >
                {type} <span className="text-xs text-muted-foreground">({type === "All" ? byYear.length : byYear.filter((paper) => paper.type === type).length})</span>
              </button>
            ))}
          </div>
          <select
            aria-label="Publication year"
            value={filters.year}
            onChange={(event) => updateFilters({ ...filters, year: event.target.value })}
            className="cursor-pointer bg-background py-2 text-muted-foreground hover:text-foreground"
          >
            <option value="">All years</option>
            {years.map((year) => <option key={year}>{year}</option>)}
          </select>
        </div>
      </header>
      <div className="space-y-8">
        {visible.length === 0 && (
          <p role="status" className="text-sm text-muted-foreground">
            No matching publications.{" "}
            <button type="button" className="cursor-pointer underline underline-offset-4" onClick={() => updateFilters({ type: "All", year: "" })}>
              Clear filters
            </button>
          </p>
        )}
        {groupedPublications.map(({ year, entries }) => (
          <div key={year} className="min-w-0">
            <h2 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">{year}</h2>
            <ol className="space-y-8">
              {entries.map((publication) => {
                const links = Object.entries(publication.links).filter(([, url]) => Boolean(url))

                return (
                  <li key={publication.slug} className="min-w-0 text-foreground">
                    <a
                      href={`/publications/${publication.slug}/`}
                      draggable={false}
                      className="group block space-y-1 py-1 select-text [overflow-wrap:anywhere]"
                    >
                      <h3 className="text-base font-medium transition-opacity group-hover:opacity-45">
                        {publication.title}
                      </h3>
                      <p className="break-words text-xs text-muted-foreground transition-opacity group-hover:opacity-70">
                        {publication.authors.split(", ").map((author, index) => (
                          <span key={author}>
                            {index > 0 && ", "}
                            {author === "William Huang" ? <span className="font-medium text-foreground/70">{author}</span> : author}
                          </span>
                        ))}
                      </p>
                      <p className="break-words text-xs italic text-muted-foreground transition-opacity group-hover:opacity-70">
                        {publication.proceeding || "Proceeding not specified"}
                      </p>
                    </a>
                    {links.length > 0 && (
                      <div className="flex min-w-0 flex-wrap items-center gap-3 pt-1 font-mono text-xs uppercase tracking-widest">
                        {links.map(([name, url]) => (
                          <a
                            key={`${publication.slug}-${name}`}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-words text-muted-foreground transition-colors [overflow-wrap:anywhere] hover:text-foreground"
                          >
                            {linkLabels[name] ?? name}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
