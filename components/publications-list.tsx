import { publications } from "@/content/publications"

const linkLabels: Record<string, string> = {
  doi: "DOI",
  arxiv: "arXiv",
  biorxiv: "bioRxiv",
  code: "Code",
  video: "Video",
  website: "Website",
}

function groupPublicationsByYear() {
  const grouped = new Map<string, typeof publications>()

  for (const publication of publications) {
    const key = publication.year ? String(publication.year) : "Unknown"
    if (!grouped.has(key)) grouped.set(key, [])
    grouped.get(key)!.push(publication)
  }

  return Array.from(grouped.entries()).sort((a, b) => {
    if (a[0] === "Unknown" && b[0] === "Unknown") return 0
    if (a[0] === "Unknown") return 1
    if (b[0] === "Unknown") return -1
    return Number(b[0]) - Number(a[0])
  })
}

export function PublicationsList() {
  const groupedPublications = groupPublicationsByYear()

  return (
    <section className="space-y-8 pb-8">
      <h1 className="text-4xl font-serif">Publications</h1>
      <div className="space-y-8">
        {groupedPublications.map(([year, entries]) => (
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
