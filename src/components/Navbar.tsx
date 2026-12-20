import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { site } from '../data/site'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/industries', label: 'Industries' },
  { to: '/service', label: 'Service' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ overHero = false }: { overHero?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // Transparent over the hero, then a blurred glass bar once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const glass = !overHero || scrolled

  // Close the mobile sheet on route change and on Escape.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  // The mobile sheet is a sibling of <header>, not a child: a backdrop-filter on the header makes it the
  // containing block for fixed descendants, which collapsed the sheet to the header's 64px height.
  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,backdrop-filter,border-color] duration-300 ${
        open
          ? 'border-b border-white/10 bg-royal-900'
          : glass
            ? 'border-b border-white/10 bg-royal-900/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-[44px] items-center" aria-label="OPAL Scales home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `relative flex min-h-[44px] items-center px-3 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-opal-yellow after:transition-transform after:duration-200 hover:text-opal-yellow ${
                  isActive ? 'text-white after:scale-x-100' : 'text-white/80'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneLinks[0]}`}
            className="hidden min-h-[44px] items-center gap-2 rounded-[10px] px-3 text-sm font-semibold text-white/90 hover:text-opal-yellow xl:flex"
          >
            <Phone size={16} aria-hidden="true" />
            {site.phones[0]}
          </a>
          <Link to="/contact" className="btn-primary hidden sm:inline-flex">
            Get a Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile sheet menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-16 z-[45] overflow-y-auto bg-royal-900 transition-[opacity,transform] duration-200 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                `flex min-h-[48px] items-center rounded-[10px] px-4 text-base font-medium ${
                  isActive ? 'bg-white/10 text-opal-yellow' : 'text-white hover:bg-white/5'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-4 grid gap-3">
            <Link to="/contact" tabIndex={open ? 0 : -1} className="btn-primary w-full">
              Get a Quote
            </Link>
            <a href={`tel:${site.phoneLinks[0]}`} tabIndex={open ? 0 : -1} className="btn-ghost w-full border-white/30 bg-transparent text-white hover:bg-white/10">
              <Phone size={16} aria-hidden="true" /> Call {site.phones[0]}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
