import { photography } from "@/content/photography"

function parsePhotoDate(dateString: string): number {
  const [month, day, year] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day).getTime()
}

function sortPhotosByDate() {
  return [...photography].sort((a, b) => parsePhotoDate(b.date) - parsePhotoDate(a.date))
}

export function PhotographyList() {
  const sortedPhotos = sortPhotosByDate()
  return (
    <section className="space-y-8 pb-8">
      <header>
        <h1 className="text-4xl font-serif">Photography</h1>
        <p className="mt-2 text-muted-foreground">Moments from my PhD when I remember my camera.</p>
      </header>
      <ol className="space-y-8">
        {sortedPhotos.map((photo) => (
          <li key={photo.slug} className="min-w-0 text-foreground">
            <a
              href={`/photography/${photo.slug}/`}
              draggable={false}
              className="group block space-y-1 py-1 select-text [overflow-wrap:anywhere]"
            >
              <h2 className="text-base font-medium transition-opacity group-hover:opacity-45">
                {photo.title}
              </h2>
              <p className="break-words font-mono text-xs uppercase tracking-widest text-muted-foreground transition-opacity group-hover:opacity-70">{photo.date}</p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
