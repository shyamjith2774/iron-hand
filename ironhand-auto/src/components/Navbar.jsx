import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/90 backdrop-blur-md border-b border-white/[0.06] py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display text-2xl sm:text-3xl tracking-widest text-white">
          IRON<span className="text-red">HAND</span> AUTO
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`font-condensed text-sm font-semibold tracking-[0.18em] uppercase transition-colors duration-200 ${
                pathname === to ? 'text-red' : 'text-silver hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-red hover:bg-red-dark transition-colors duration-200 text-white font-condensed font-bold text-sm tracking-[0.18em] uppercase px-5 py-2 rounded-sm"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-dark/95 backdrop-blur-md border-t border-white/[0.06]`}
      >
        <div className="flex flex-col px-6 py-6 gap-5">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`font-condensed font-bold text-base tracking-[0.18em] uppercase transition-colors ${
                pathname === to ? 'text-red' : 'text-silver'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-red text-white font-condensed font-bold text-sm tracking-[0.18em] uppercase px-5 py-3 rounded-sm text-center mt-2"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  )
}
