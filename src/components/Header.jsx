import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Mail, Shield } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/our-services', label: 'Our Services' },
  { to: '/contact-us', label: 'Contact Us' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setIsOpen(false), [location])

  return (
    <>
      {/* Top bar */}
      <div className="bg-[var(--navy)] text-white/75 text-[12px] py-2 px-4 text-center tracking-wide">
        <span>Protect your brand with us!</span>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-lg shadow-[0_1px_3px_rgba(0,0,0,0.04)] border-b border-[var(--gray-200)]/60'
            : 'bg-white border-b border-[var(--gray-200)]/40'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center justify-between h-[68px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center shadow-md shadow-[var(--teal)]/20 group-hover:shadow-lg group-hover:shadow-[var(--teal)]/30 transition-shadow">
                <Shield className="w-5 h-5 text-white" strokeWidth={2.2} />
              </div>
              <div className="leading-tight">
                <span className="font-['Outfit'] font-extrabold text-[20px] tracking-tight text-[var(--navy)]">DAP</span>
                <span className="block text-[9px] text-[var(--teal)] font-bold tracking-[2px] uppercase -mt-0.5">Detect & Protect</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => {
                const isActive = location.pathname === link.to
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative px-4 py-2 rounded-lg text-[14px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-[var(--teal)]'
                        : 'text-[var(--gray-600)] hover:text-[var(--teal)]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--teal)]" />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact-us"
                className="hidden sm:inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-md shadow-[var(--teal)]/20 hover:shadow-lg hover:shadow-[var(--teal)]/30 transition-all duration-200"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={2.2} />
                Contact Us
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg text-[var(--gray-600)] hover:bg-[var(--gray-100)] hover:text-[var(--teal)] transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-80 border-t border-[var(--gray-200)]/60' : 'max-h-0'
          }`}
        >
          <nav className="px-6 py-4 space-y-1 bg-white">
            {navLinks.map(link => {
              const isActive = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--teal)] bg-[var(--teal)]/8'
                      : 'text-[var(--gray-600)] hover:text-[var(--teal)] hover:bg-[var(--gray-50)]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              to="/contact-us"
              className="flex items-center justify-center gap-2 mt-3 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white text-[14px] font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              <Mail className="w-4 h-4" strokeWidth={2.2} />
              Contact Us
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
