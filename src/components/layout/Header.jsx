import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Sound Relief', path: '/sound-relief' },
  { label: 'Journal', path: '/journal' },
  { label: 'Learn', path: '/learn' },
  { label: 'Find Support', path: '/find-support' },
]

function Header() {
  const { key: locationKey } = useLocation()
  const [menu, setMenu] = useState({ locationKey, open: false })
  const menuButton = useRef(null)

  // Close the mobile menu on every navigation, including browser Back/Forward.
  if (menu.locationKey !== locationKey) {
    setMenu({ locationKey, open: false })
  }
  const isOpen = menu.locationKey === locationKey && menu.open

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    function closeOnDesktop(event) {
      if (event.matches) setMenu((current) => ({ ...current, open: false }))
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenu((current) => ({ ...current, open: false }))
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  function closeMenu() {
    if (!isOpen) return
    setMenu({ locationKey, open: false })
    menuButton.current?.focus()
  }

  return (
    <header className="bg-white">
      <div className="page-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-4 lg:flex lg:justify-between lg:gap-6 lg:py-5">

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="w-fit min-w-0 rounded-md lg:shrink-0">
          <img
            src="/images/misophonia-logo.png"
            alt="Misophonia Companion"
            className="h-auto w-48 max-w-full sm:w-56"
          />
        </Link>

        {/* Mobile and tablet navigation toggle */}
        <button
          ref={menuButton}
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setMenu({ locationKey, open: !isOpen })}
          className="flex size-11 items-center justify-center justify-self-end rounded-lg text-charcoal transition-colors duration-200 hover:bg-pale-sage active:bg-soft-sage lg:hidden"
        >
          {isOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>

        {/* Main navigation: one set of links for all screen sizes */}
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${isOpen ? 'block' : 'hidden'} col-span-2 mt-4 border-t border-secondary/30 pt-3 lg:mt-0 lg:block lg:border-0 lg:pt-0`}
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-center lg:gap-x-6">
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-11 w-full items-center rounded-lg px-3 py-2
                    whitespace-nowrap text-base font-medium transition-colors hover:text-sage
                    lg:w-auto lg:rounded-none lg:px-0 lg:py-0
                    lg:after:absolute lg:after:inset-x-0 lg:after:bottom-2
                    lg:after:h-[1.5px] lg:after:origin-left lg:after:bg-sage
                    motion-safe:after:transition-transform motion-safe:after:duration-200
                    ${
                      isActive
                        ? 'bg-soft-sage text-sage lg:bg-transparent lg:after:scale-x-100'
                        : 'text-charcoal hover:bg-pale-sage lg:hover:bg-transparent lg:after:scale-x-0 lg:hover:after:scale-x-100 lg:focus-visible:after:scale-x-100'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
