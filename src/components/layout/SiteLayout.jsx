import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function SiteLayout() {
  const { pathname, hash } = useLocation()

  const mainRef = useRef(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const main = mainRef.current
      const heading = main?.querySelector('h1')
      // Keep private journal entry titles out of browser history/tab titles.
      const pageTitle = pathname === '/' ? 'Home'
        : /^\/journal\/[^/]+\/?$/.test(pathname) && !/^\/journal\/(new|conversation)\/?$/.test(pathname)
          ? 'Journal entry'
          : heading?.textContent?.trim()
      document.title = pageTitle ? `${pageTitle} | Misophonia Companion` : 'Misophonia Companion'

      const pathChanged = previousPath.current !== pathname
      previousPath.current = pathname

      if (hash) {
        let id = hash.slice(1)
        try { id = decodeURIComponent(id) } catch { /* Keep the original ID. */ }
        const target = document.getElementById(id)
        if (target && main?.contains(target)) {
          const focusTarget = target.querySelector('h1, h2, h3, h4, h5, h6') || target
          focusTarget.setAttribute('tabindex', '-1')
          focusTarget.focus({ preventScroll: true })
          target.scrollIntoView({ block: 'start' })
          return
        }
      }

      if (pathChanged) {
        // Focus main rather than the heading so breadcrumb links remain in the tab order.
        main?.focus({ preventScroll: true })
      }
      if (pathChanged || !hash) window.scrollTo(0, 0)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  function skipToContent(event) {
    event.preventDefault()
    mainRef.current?.focus({ preventScroll: true })
    mainRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-sage focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />

      <main ref={mainRef} id="main-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-offset-[-2px]">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default SiteLayout
