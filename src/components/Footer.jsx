import { Link } from 'react-router-dom'
import { Shield, Globe, AtSign, Link2, MessageCircle, Mail, MapPin } from 'lucide-react'

const aboutLinks = [
  { to: '/about-us#who', label: 'Who We Are' },
  { to: '/about-us#vision', label: 'Our Vision' },
  { to: '/about-us#mission', label: 'Our Mission' },
  { to: '/about-us#focus', label: 'Our Main Focus' },
  { to: '/about-us#howwe', label: 'How We are Effective' },
  { to: '/about-us#how', label: 'How We Work' },
]

const serviceLinks = [
  { to: '/our-services#brand', label: 'Brand Protection' },
  { to: '/our-services#ip', label: 'IP Enforcement Action' },
  { to: '/our-services#custom', label: 'Customs Watch' },
  { to: '/our-services#Intellectual', label: 'IP Investigations' },
  { to: '/our-services#due', label: 'Due Diligence' },
  { to: '/our-services#pretext', label: 'Pretext Purchase' },
]

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white/80 relative overflow-hidden">
      {/* Subtle bg decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--teal)]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--gold)]/3 rounded-full blur-[120px] pointer-events-none" />

      {/* Main footer */}
      <div className="relative max-w-[1200px] mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center shadow-md shadow-[var(--teal)]/25">
                <Shield className="w-5 h-5 text-white" strokeWidth={2.2} />
              </div>
              <div className="leading-tight">
                <span className="font-['Outfit'] font-extrabold text-[20px] text-white tracking-tight">DAP</span>
                <span className="block text-[9px] text-[var(--gold)] font-bold tracking-[2px] uppercase -mt-0.5">Detect & Protect</span>
              </div>
            </Link>
            <p className="text-[13px] text-white/55 leading-[1.7] mb-6">
              Protect your brand with us! Your trusted strategic partner in the battle against counterfeiting.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Globe, href: '#', label: 'Website' },
                { icon: AtSign, href: '#', label: 'Email' },
                { icon: Link2, href: '#', label: 'Link' },
                { icon: MessageCircle, href: '#', label: 'Chat' },
                { icon: Mail, href: '/contact-us', label: 'Contact' },
              ].map(({ icon: Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-[var(--teal)] border border-white/[0.08] hover:border-[var(--teal)] flex items-center justify-center transition-all duration-200"
                >
                  <Icon className="w-[15px] h-[15px]" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {/* About Us */}
          <div>
            <h4 className="font-['Outfit'] font-bold text-white text-[12px] uppercase tracking-[2px] mb-5">About Us</h4>
            <ul className="space-y-2.5">
              {aboutLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[13px] text-white/55 hover:text-[var(--gold)] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-['Outfit'] font-bold text-white text-[12px] uppercase tracking-[2px] mb-5">Our IP Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[13px] text-white/55 hover:text-[var(--gold)] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/our-services" className="text-[13px] text-[var(--teal-light)] hover:text-[var(--gold)] font-medium transition-colors duration-200">
                  More services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Outfit'] font-bold text-white text-[12px] uppercase tracking-[2px] mb-5">Contact Us</h4>
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-1 h-3 bg-[var(--gold)] rounded-full" />
                  <p className="text-[10px] uppercase tracking-[1.5px] text-[var(--gold)] font-bold">Pakistan</p>
                </div>
                <div className="flex gap-2 text-[13px] text-white/55">
                  <MapPin className="w-[14px] h-[14px] mt-0.5 shrink-0 text-white/35" />
                  <span className="leading-[1.6]">Suite No. 01, First Floor Fareed Chamber, Abdullah Haroon Road, Saddar Karachi, Pakistan</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-1 h-3 bg-[var(--gold)] rounded-full" />
                  <p className="text-[10px] uppercase tracking-[1.5px] text-[var(--gold)] font-bold">Canada</p>
                </div>
                <div className="flex gap-2 text-[13px] text-white/55">
                  <MapPin className="w-[14px] h-[14px] mt-0.5 shrink-0 text-white/35" />
                  <span className="leading-[1.6]">162 Richmond Street, Charlottetown, PE C1A 1H9, Canada</span>
                </div>
              </div>
              <div className="flex gap-2 text-[13px] text-white/55">
                <Mail className="w-[14px] h-[14px] mt-0.5 shrink-0 text-white/35" />
                <a href="mailto:info@dap-ip.com" className="hover:text-[var(--gold)] transition-colors font-medium">info@dap-ip.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-white/40">
          <p>© DAP {new Date().getFullYear()}. All Rights Reserved.</p>
          <p className="text-white/30">Your Trusted Strategic Partner</p>
        </div>
      </div>
    </footer>
  )
}
