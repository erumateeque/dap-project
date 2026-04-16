import { useState } from 'react'
import { MapPin, Mail, Send, CheckCircle2, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import useScrollReveal from '../hooks/useScrollReveal'

const offices = [
  {
    country: 'Pakistan',
    address: 'Suite No. 01, First Floor Fareed Chamber, Abdullah Haroon Road, Saddar Karachi Sindh, Pakistan -74400',
    email: 'info@dap-ip.com',
  },
  {
    country: 'Canada',
    address: '162 Richmond Street, Charlottetown, PE C1A 1H9, Canada',
    email: 'info@dap-ip.com',
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const formRef = useScrollReveal()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--teal)]/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--gold)]/5 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm text-white/80 text-[11px] font-semibold uppercase tracking-[1.5px] px-3.5 py-1.5 rounded-full mb-6 border border-white/10">
            <Sparkles className="w-3 h-3 text-[var(--gold)]" />
            Get In Touch
          </div>
          <h1 className="font-['Outfit'] font-extrabold text-[44px] sm:text-[56px] text-white mb-5 tracking-[-0.02em] leading-[1.05]">Contact Us</h1>
          <p className="text-[17px] text-white/65 max-w-[560px] mx-auto leading-[1.7]">
            Get in touch with our team of experts. We're ready to help you protect your brand and intellectual property.
          </p>
        </div>
      </section>

      {/* Contact form + offices */}
      <section ref={formRef} className="scroll-reveal py-24 bg-white">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionHeading
                label="Message"
                title="Send Us a Message"
                description="Fill out the form below and our team will get back to you as soon as possible."
                center={false}
              />

              {submitted && (
                <div className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-5 py-4">
                  <div className="w-6 h-6 rounded-md bg-green-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-green-600" strokeWidth={2.5} />
                  </div>
                  <p className="text-green-700 text-[13px] font-medium">Thank you! Your message has been sent successfully.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[12px] font-semibold text-[var(--gray-800)] mb-2 uppercase tracking-[1px]">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--gray-200)] bg-white text-[14px] text-[var(--gray-800)] placeholder:text-[var(--gray-600)]/50 focus:outline-none focus:ring-4 focus:ring-[var(--teal)]/10 focus:border-[var(--teal)] transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[var(--gray-800)] mb-2 uppercase tracking-[1px]">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--gray-200)] bg-white text-[14px] text-[var(--gray-800)] placeholder:text-[var(--gray-600)]/50 focus:outline-none focus:ring-4 focus:ring-[var(--teal)]/10 focus:border-[var(--teal)] transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[var(--gray-800)] mb-2 uppercase tracking-[1px]">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--gray-200)] bg-white text-[14px] text-[var(--gray-800)] placeholder:text-[var(--gray-600)]/50 focus:outline-none focus:ring-4 focus:ring-[var(--teal)]/10 focus:border-[var(--teal)] transition-all"
                    placeholder="Brand Protection Inquiry"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[var(--gray-800)] mb-2 uppercase tracking-[1px]">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--gray-200)] bg-white text-[14px] text-[var(--gray-800)] placeholder:text-[var(--gray-600)]/50 focus:outline-none focus:ring-4 focus:ring-[var(--teal)]/10 focus:border-[var(--teal)] transition-all resize-none"
                    placeholder="Tell us about your needs..."
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white font-semibold text-[15px] px-7 py-3.5 rounded-xl shadow-lg shadow-[var(--teal)]/20 hover:shadow-xl hover:shadow-[var(--teal)]/30 transition-all duration-200"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Office locations */}
            <div className="lg:col-span-2">
              <SectionHeading
                label="Offices"
                title="Visit Us"
                center={false}
              />
              <div className="space-y-4">
                {offices.map(({ country, address, email }, i) => (
                  <div key={i} className="group bg-[var(--gray-50)] hover:bg-white rounded-2xl p-6 border border-[var(--gray-200)]/60 hover:border-[var(--teal)]/20 hover:shadow-lg hover:shadow-[var(--teal)]/5 transition-all duration-200">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1 h-5 bg-[var(--gold)] rounded-full" />
                      <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[var(--navy)]">{country}</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <MapPin className="w-4 h-4 text-[var(--teal)] mt-0.5 shrink-0" />
                        <p className="text-[13px] text-[var(--gray-600)] leading-[1.6]">{address}</p>
                      </div>
                      <div className="flex gap-3">
                        <Mail className="w-4 h-4 text-[var(--teal)] mt-0.5 shrink-0" />
                        <a href={`mailto:${email}`} className="text-[13px] text-[var(--teal)] hover:text-[var(--teal-dark)] font-medium transition-colors">{email}</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick contact */}
              <div className="mt-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] rounded-2xl p-7 text-center shadow-xl shadow-[var(--navy)]/10 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--teal)]/15 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[var(--teal-light)]" strokeWidth={2} />
                  </div>
                  <h3 className="font-['Outfit'] font-bold text-[17px] text-white mb-1.5 tracking-tight">Quick Contact</h3>
                  <p className="text-[12px] text-white/50 mb-3 uppercase tracking-[1px]">Email us directly</p>
                  <a href="mailto:info@dap-ip.com" className="text-[var(--gold)] font-semibold text-[15px] hover:text-[var(--gold-light)] transition-colors">
                    info@dap-ip.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
