import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const reminders = [
  "You don't have to figure everything out at once. Take things one moment at a time.",
  "It's okay to step away from a difficult sound environment when you need to.",
  "Your experiences are valid, even when others don't understand them.",
  "Not every strategy works for everyone. Give yourself room to find what feels right.",
  "Take a moment to notice what you need right now. It's okay if a particular strategy doesn't work for you.",
]

function GentleReminder() {
  const [activeIndex, setActiveIndex] = useState(0)

  function previousReminder() {
    setActiveIndex(
      (current) => (current - 1 + reminders.length) % reminders.length
    )
  }

  function nextReminder() {
    setActiveIndex(
      (current) => (current + 1) % reminders.length
    )
  }

  return (
    <section
      className="mx-auto mt-12 w-full max-w-3xl px-3 sm:px-5"
      aria-label="Gentle reminders"
    >

      {/* Stacked Cards */}
      <div className="relative isolate">

        {/* Decorative Back Cards */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-3 sm:-inset-x-5 inset-y-6 -z-20 rounded-2xl bg-warm-sand/35"
        />

        <div
          aria-hidden="true"
          className="absolute -inset-x-1.5 sm:-inset-x-3 inset-y-3 -z-10 rounded-2xl bg-warm-sand/65"
        />

        {/* Main Reminder Card */}
        <div className="flex min-h-52 flex-col justify-center gap-5 rounded-2xl bg-warm-sand px-5 py-6 sm:gap-7 sm:px-12 sm:py-7">

          <span className="w-fit rounded-full bg-black/5 px-4 py-2 text-sm">
            A gentle reminder
          </span>

          <p
            aria-live="polite"
            className="font-heading text-xl font-semibold leading-relaxed sm:text-2xl"
          >
            {reminders[activeIndex]}
          </p>

        </div>
      </div>

      {/* Carousel Controls */}
      <div className="mt-4 flex justify-center">
        <div className="flex items-center gap-1 rounded-xl bg-warm-sand px-2 py-1 sm:gap-2">

          <button
            type="button"
            onClick={previousReminder}
            aria-label="Previous reminder"
            className="flex h-11 w-11 items-center justify-center
            rounded-lg transition-colors duration-200
            hover:bg-black/10 active:bg-black/15
            sm:h-11 sm:w-11"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          {/* Pagination Indicators */}
          {reminders.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show reminder ${index + 1} of ${reminders.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className="group flex h-11 min-w-6 items-center
              justify-center rounded-full
              sm:h-11 sm:min-w-8"
            >
              <span
                className={`h-2 rounded-full transition-colors
                  motion-safe:transition-all
                  motion-safe:duration-200 ${
                    index === activeIndex
                      ? 'w-5 bg-sage sm:w-7'
                      : 'w-2 bg-secondary/30 group-hover:bg-secondary/60'
                  }`}
              />
            </button>
          ))}

          <button
            type="button"
            onClick={nextReminder}
            aria-label="Next reminder"
            className="flex h-11 w-11 items-center justify-center
            rounded-lg transition-colors duration-200
            hover:bg-black/10 active:bg-black/15
            sm:h-11 sm:w-11"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

        </div>
      </div>

    </section>
  )
}

export default GentleReminder
