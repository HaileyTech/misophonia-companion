import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function ExploreCard({ title, description, linkText, to }) {
  return (
    <article
      className="flex h-full flex-col rounded-2xl
      border border-secondary/40 bg-white p-6
      transition-colors duration-200
      hover:border-sage/60
      focus-within:border-sage/60"
    >

      <h3 className="mb-2 text-xl font-bold">
        {title}
      </h3>

      <p className="mb-5 leading-relaxed">
        {description}
      </p>

      <Link
        to={to}
        className="group mt-auto inline-flex min-h-11 w-fit
        items-center gap-2 rounded-sm py-2
        text-base font-semibold text-sage
        transition-colors duration-200
        hover:text-sage-dark
        hover:underline underline-offset-4"
      >
        {linkText}

        <ArrowRight
          size={18}
          aria-hidden="true"
          className="shrink-0 motion-safe:transition-transform
          motion-safe:duration-200
          motion-safe:group-hover:translate-x-1.5"
        />
      </Link>

    </article>
  )
}

export default ExploreCard