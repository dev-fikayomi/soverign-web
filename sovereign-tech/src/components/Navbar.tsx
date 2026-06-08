import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
// Use public asset path for logo



const links = [
  { label: 'Home', to: '/' },
  { label: 'Who We Are', to: '/who-we-are' },
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'Our Products', to: '/our-products', dropdown: true },
  { label: 'Blog', to: '/blog' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="relative z-50">
      <div className="container-x flex items-center justify-between py-5">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src="/Assets/SoverrAsset.png" alt="Sovereign logo" className="h-8 w-auto" />
        </Link>

        {/* Desktop pill nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1.5 backdrop-blur-md">
            {links.map((l) => {
              const active =
                l.to === pathname || (l.to === '/our-products' && pathname.startsWith('/our-products'))
              return (
                <li key={l.label}>
                  <NavLink
                    to={l.to}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                      active ? 'bg-brand-blue text-white' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {l.label}
                    {l.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Book a Call */}
        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-full bg-gradient-to-b from-brand-blue-light to-brand-blue px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(44,69,214,0.8)] transition hover:brightness-110 lg:flex"
        >
          Book a Call <ArrowRight className="h-4 w-4" />
        </Link>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/15 p-2 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="container-x lg:hidden">
          <nav className="mb-4 rounded-2xl border border-white/10 bg-navy-800 p-3">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.label}>
                  <NavLink
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-sm font-medium ${
                        isActive ? 'bg-brand-blue text-white' : 'text-white/80'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold"
                >
                  Book a Call <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
