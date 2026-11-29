import { ArrowUpRight } from 'lucide-react'

function SupportResourceCard({ resource }) {
  const { title, category, description, url } = resource

  return (
    <article className="rounded-2xl border border-secondary/40 bg-white p-5 transition-colors duration-200 hover:border-sage/60 focus-within:border-sage/60 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h3 className="min-w-0 flex-1 basis-52 break-words text-lg font-bold sm:text-xl">
          {title}
        </h3>
        <span className="shrink-0 rounded-full bg-soft-sage px-3 py-1 text-xs font-medium text-charcoal">
          {category}
        </span>
      </div>

      <p className="mt-2 leading-relaxed">{description}</p>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit resource: ${title} (opens in a new tab)`}
        className="group mt-3 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm py-2 text-base font-semibold text-sage underline-offset-4 transition-colors duration-200 hover:text-sage-dark hover:underline focus-visible:underline"
      >
        Visit resource
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
        />
      </a>
    </article>
  )
}

export default SupportResourceCard
