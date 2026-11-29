import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import ExploreCard from '../components/common/ExploreCard'
import GentleReminder from '../components/common/GentleReminder'

const exploreOptions = [
  {
    title: 'Sound Relief',
    description:
      'Explore background sounds and sensory tools that some people find helpful when navigating sound sensitivity.',
    linkText: 'Explore sound relief',
    to: '/sound-relief',
  },
  {
    title: 'My Journal',
    description:
      'Reflect on your experiences, recognize patterns, and keep track of what may help.',
    linkText: 'Open my journal',
    to: '/journal',
  },
  {
    title: 'Learn',
    description:
      'Explore what misophonia is, how it can affect everyday life, and what research tells us.',
    linkText: 'Browse topics',
    to: '/learn',
  },
  {
    title: 'Find Support',
    description:
      'Find professional guidance, peer communities, and additional trusted resources.',
    linkText: 'Explore resources',
    to: '/find-support',
  },
]

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-pale-sage">
        <div className="page-container py-9 sm:py-16">

          <p className="mb-5 text-lg font-medium text-sage sm:mb-8 sm:text-xl">
            Welcome to Misophonia Companion
          </p>

          <h1 className="mb-3 max-w-5xl text-3xl font-bold leading-tight sm:text-4xl">
            Support for navigating sound sensitivity, at your own pace
          </h1>

          <p className="max-w-4xl text-base leading-relaxed sm:text-lg">
            Explore practical tools, learn about misophonia,
            and discover resources to help you better understand
            and navigate sound sensitivity.
          </p>

          {/* Hero Buttons */}
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-8">

            <Link
              to="/sound-relief"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full text-center sm:w-auto
              bg-sage px-5 py-3.5 text-base sm:px-7 font-semibold text-white
              transition-colors hover:bg-sage-dark
              motion-safe:transition-all motion-safe:duration-200
              motion-safe:hover:-translate-y-0.5
              hover:shadow-md
              motion-safe:active:translate-y-0 active:shadow-none
              sm:text-lg"
            >
              Explore sound relief
              <ArrowRight
                size={19}
                aria-hidden="true"
                className="shrink-0 motion-safe:transition-transform
                motion-safe:duration-200
                motion-safe:group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/learn"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full text-center sm:w-auto
              bg-white px-5 py-3.5 text-base sm:px-7 font-semibold text-charcoal
              transition-colors hover:bg-soft-sage
              motion-safe:transition-all motion-safe:duration-200
              motion-safe:hover:-translate-y-0.5
              hover:shadow-md
              motion-safe:active:translate-y-0 active:shadow-none
              sm:text-lg"
            >
              Learn about misophonia
              <ArrowRight
                size={19}
                aria-hidden="true"
                className="shrink-0 motion-safe:transition-transform
                motion-safe:duration-200
                motion-safe:group-hover:translate-x-1"
              />
            </Link>

          </div>

        </div>
      </section>

      {/* Explore Options */}
      <section className="page-container pt-9">

        <h2 className="mb-5 text-2xl font-bold sm:text-3xl">
          Explore your options
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {exploreOptions.map((option) => (
            <ExploreCard
              key={option.to}
              {...option}
            />
          ))}
        </div>

      </section>

      {/* Gentle Reminder Carousel */}
      <div className="page-container">
        <GentleReminder />
      </div>
    </>
  )
}

export default Home
