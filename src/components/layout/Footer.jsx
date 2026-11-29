import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Disclaimer', path: '/disclaimer' },
  { label: 'Sources', path: '/sources' },
]

function Footer() {
  return (
    <footer className="mt-12">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-10">
        <div className="border-t border-secondary/70 py-8 text-center">

          {/* Footer Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0 text-sm sm:gap-x-2 sm:gap-y-1">
              {footerLinks.map(({ label, path }, index) => (
                <li key={path} className="flex items-center gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="hidden sm:inline">·</span>
                  )}

                  <Link
                    to={path}
                    className="inline-flex min-h-11 items-center rounded-sm px-1 underline-offset-4 transition-colors duration-200 hover:text-sage-dark hover:underline focus-visible:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <p className="mt-1 text-sm text-secondary">
            © 2026 Misophonia Companion
          </p>

        </div>
      </div>
    </footer>
  )
}

export default Footer
