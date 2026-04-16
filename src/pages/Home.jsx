import { Link } from 'react-router-dom'
import { Shield, Search, Gavel, Eye, FileCheck, Scale, ArrowRight, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Counter from '../components/Counter'
import useScrollReveal from '../hooks/useScrollReveal'

const stats = [
  { label: 'Our Investigations', value: 1200, icon: Search },
  { label: 'IPR Enforcement', value: 950, icon: Gavel },
  { label: 'Trademark Registration', value: 500, icon: FileCheck },
  { label: 'Due Diligence', value: 300, icon: Eye },
  { label: 'Litigation Support', value: 200, icon: Scale },
]

const services = [
  { icon: Search, title: 'IP Investigations', desc: 'Comprehensive investigations to uncover counterfeit products and trace supply chains.', to: '/our-services#Intellectual' },
  { icon: Gavel, title: 'IP Enforcement Action', desc: 'Swift multi-jurisdictional raid actions to destroy counterfeits from source to distribution.', to: '/our-services#ip' },
  { icon: Shield, title: 'Customs Watch', desc: 'Proactive border enforcement to intercept counterfeit goods before they reach the market.', to: '/our-services#custom' },
  { icon: Scale, title: 'Litigation Support', desc: 'Expert legal support including evidence gathering and testimony for court proceedings.', to: '/our-services#litigation' },
]

const steps = [
  { num: '01', text: 'We integrate your brand into our surveillance system' },
  { num: '02', text: 'Conduct proactive monitoring in markets & ports' },
  { num: '03', text: 'Submit free initial findings report' },
  { num: '04', text: 'You decide if enforcement action is needed' },
  { num: '05', text: 'If approved, we take action — Raid, Seizure, Legal' },
]

const teamHighlights = [
  'IP lawyers & IPR professionals',
  'Ex-law enforcement & legal advisors',
  'Trained investigators',
  'Intelligence analysts & IP enforcers',
  'Information Technology and AI experts',
]

export default function Home() {
  const statsRef = useScrollReveal()
  const servicesRef = useScrollReveal()
  const whoRef = useScrollReveal()
  const howRef = useScrollReveal()
  const ctaRef = useScrollReveal()

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-x-clip bg-gradient-to-br from-[var(--navy)] via-[#0f2847] to-[var(--navy-light)]">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[var(--teal)]/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-[var(--gold)]/5 rounded-full blur-[100px]" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }} />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-6 pt-24 pb-[120px]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm text-white/80 text-[11px] font-semibold uppercase tracking-[1.5px] px-3.5 py-1.5 rounded-full mb-6 border border-white/10">
                <Sparkles className="w-3 h-3 text-[var(--gold)]" />
                Your Trusted Strategic Partner
              </div>
              <h1 className="font-['Outfit'] font-extrabold text-[44px] sm:text-[56px] lg:text-[64px] text-white leading-[1.05] tracking-[-0.02em] mb-6">
                Battle Against{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-light)] bg-clip-text text-transparent">
                    Counterfeiting
                  </span>
                </span>
              </h1>
              <p className="text-[17px] text-white/70 font-medium mb-3 max-w-[520px] leading-relaxed">
                We Investigate — We Enforce — We Deliver Results
              </p>
              <p className="text-[15px] text-white/50 mb-8 max-w-[480px] leading-[1.7]">
                Crush counterfeits in Pakistan with expert IP investigations, enforcement actions, and full transparency — all with zero upfront cost.
              </p>

              <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 mb-10 max-w-[440px]">
                {['1,200+ Raids Nationwide', '98% Seizure Success', 'Free Case Software', 'Pay After Results'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--teal-light)] shrink-0" />
                    <span className="text-[13px] text-white/75 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/about-us"
                  className="group inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white font-semibold text-[15px] px-6 py-3.5 rounded-xl shadow-lg shadow-[var(--teal)]/20 hover:shadow-xl hover:shadow-[var(--teal)]/30 transition-all duration-200"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.14] backdrop-blur-sm border border-white/15 hover:border-white/25 text-white font-semibold text-[15px] px-6 py-3.5 rounded-xl transition-all duration-200"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative w-[340px] h-[340px]">
                {/* Back gradient card */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal)]/25 to-[var(--gold)]/10 rounded-[32px] rotate-6 blur-sm" />
                {/* Main card */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-sm rounded-[32px] border border-white/10 flex items-center justify-center shadow-2xl shadow-black/20">
                  <div className="text-center px-6">
                    <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center shadow-xl shadow-[var(--teal)]/30">
                      <Shield className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-white text-[15px] font-bold tracking-[3px] uppercase">Detect & Protect</p>
                    <p className="text-white/40 text-[11px] mt-1.5 tracking-wider">Brand Protection Experts</p>
                  </div>
                </div>
                {/* Floating stat: 1,200+ */}
                <div className="absolute -top-5 -right-5 bg-white/[0.12] backdrop-blur-xl rounded-2xl px-5 py-3.5 border border-white/15 shadow-xl shadow-black/20" style={{ animation: 'float 4s ease-in-out infinite' }}>
                  <p className="text-white font-['Outfit'] font-bold text-[22px] leading-none">1,200<span className="text-[var(--teal-light)]">+</span></p>
                  <p className="text-white/55 text-[10px] uppercase tracking-wider mt-1 font-semibold">Raids</p>
                </div>
                {/* Floating stat: 98% */}
                <div className="absolute -bottom-5 -left-6 bg-white/[0.12] backdrop-blur-xl rounded-2xl px-5 py-3.5 border border-white/15 shadow-xl shadow-black/20" style={{ animation: 'float 4s ease-in-out infinite 1.5s' }}>
                  <p className="text-[var(--gold)] font-['Outfit'] font-bold text-[22px] leading-none">98<span className="text-[var(--gold-light)]">%</span></p>
                  <p className="text-white/55 text-[10px] uppercase tracking-wider mt-1 font-semibold">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
            <path d="M0 80L60 72C120 64 240 48 360 40C480 32 600 32 720 37.3C840 42.7 960 53.3 1080 56C1200 58.7 1320 53.3 1380 50.7L1440 48V80H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} className="scroll-reveal py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
            {stats.map(({ label, value, icon: Icon }, i) => (
              <div key={i} className="text-center group">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[var(--teal)]/10 to-[var(--teal)]/5 flex items-center justify-center group-hover:from-[var(--teal)] group-hover:to-[var(--teal-dark)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[var(--teal)]/20">
                  <Icon className="w-6 h-6 text-[var(--teal)] group-hover:text-white transition-colors duration-300" strokeWidth={2.2} />
                </div>
                <p className="font-['Outfit'] font-extrabold text-[32px] text-[var(--navy)] leading-none mb-2 tracking-tight">
                  <Counter end={value} />
                </p>
                <p className="text-[13px] text-[var(--gray-600)] font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section ref={servicesRef} className="scroll-reveal py-24 bg-[var(--gray-50)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, var(--navy) 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />
        <div className="relative max-w-[1200px] mx-auto px-6">
          <SectionHeading
            label="Our Services"
            title="Comprehensive IP Protection"
            description="From investigations to enforcement, we offer end-to-end protection for your brand and intellectual property."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ icon: Icon, title, desc, to }, i) => (
              <Link
                key={i}
                to={to}
                className="group relative bg-white rounded-2xl p-7 flex flex-col shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-12px_rgba(0,121,162,0.15)] border border-[var(--gray-200)]/50 hover:border-[var(--teal)]/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Corner accent */}
                <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[var(--teal)]/5 group-hover:bg-[var(--teal)]/10 transition-colors duration-500" />

                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 shadow-md shadow-[var(--teal)]/20">
                  <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
                </div>
                <h3 className="font-['Outfit'] font-bold text-[18px] text-[var(--navy)] mb-2 tracking-tight">{title}</h3>
                <p className="text-[13px] text-[var(--gray-600)] leading-[1.65] mb-5 flex-1">{desc}</p>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--teal)] mt-auto">
                  Learn more
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              to="/our-services"
              className="group inline-flex items-center gap-2 bg-[var(--navy)] hover:bg-[var(--navy-light)] text-white font-semibold text-[15px] px-7 py-3.5 rounded-xl shadow-lg shadow-[var(--navy)]/20 hover:shadow-xl hover:shadow-[var(--navy)]/30 transition-all duration-200"
            >
              View All Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section ref={whoRef} className="scroll-reveal py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-[var(--teal)]/8 via-[var(--teal)]/4 to-[var(--gold)]/5 rounded-3xl p-12 lg:p-16 border border-[var(--teal)]/10 overflow-hidden">
                {/* Decorative shapes */}
                <div className="absolute top-6 left-6 w-24 h-24 border-[1.5px] border-[var(--teal)]/20 rounded-2xl rotate-12" />
                <div className="absolute bottom-6 right-6 w-20 h-20 border-[1.5px] border-[var(--gold)]/25 rounded-full" />
                <div className="absolute top-1/2 right-8 w-3 h-3 bg-[var(--teal)]/30 rounded-full" />
                <div className="absolute bottom-1/3 left-10 w-2 h-2 bg-[var(--gold)]/40 rounded-full" />

                <div className="relative text-center py-6">
                  <div className="w-24 h-24 mx-auto mb-5 rounded-3xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center shadow-xl shadow-[var(--teal)]/25">
                    <Shield className="w-12 h-12 text-white" strokeWidth={2} />
                  </div>
                  <p className="font-['Outfit'] font-bold text-[24px] text-[var(--navy)] tracking-tight">Detect & Protect</p>
                  <p className="text-[14px] text-[var(--gray-600)] mt-1.5">Trusted Brand Protection Partner</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <SectionHeading
                label="Who We Are"
                title="We Investigate. We Enforce. We Deliver Results."
                description="Detect & Protect (DAP) is a trusted brand protection partner for global and national brands in Pakistan. Our team blends deep legal expertise, ex-law enforcement insight, and advanced IP technology."
                center={false}
              />
              <div className="space-y-2.5 mb-8">
                <p className="text-[11px] font-bold text-[var(--navy)] uppercase tracking-[2px] mb-4">Our Team Includes</p>
                {teamHighlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-md bg-[var(--teal)]/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-[var(--teal)]" strokeWidth={2.5} />
                    </div>
                    <span className="text-[14px] text-[var(--gray-600)]">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about-us#who"
                className="group inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white font-semibold text-[14px] px-6 py-3 rounded-xl shadow-md shadow-[var(--teal)]/20 hover:shadow-lg hover:shadow-[var(--teal)]/30 transition-all duration-200"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section ref={howRef} className="scroll-reveal py-24 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--teal)]/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--gold)]/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-[780px] mx-auto px-6">
          <SectionHeading
            label="How It Works"
            title="Simple, Strategic & Risk-Free"
            description="Your brand. Your decision. 100% transparency."
            light
          />
          <div className="space-y-3">
            {steps.map(({ num, text }, i) => (
              <div key={i} className="group flex items-center gap-5 bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-2xl px-6 py-5 hover:bg-white/[0.08] hover:border-white/15 transition-all duration-300">
                <span className="font-['Outfit'] font-extrabold text-[28px] bg-gradient-to-br from-[var(--teal-light)] to-[var(--teal)] bg-clip-text text-transparent shrink-0 w-12 leading-none">{num}</span>
                <span className="text-[15px] text-white/85 font-medium">{text}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <div className="inline-flex items-center gap-2 bg-[var(--gold)]/12 border border-[var(--gold)]/25 rounded-xl px-5 py-3">
              <Sparkles className="w-4 h-4 text-[var(--gold)]" />
              <p className="text-[var(--gold)] font-semibold text-[14px]">If you decline, there's no charge.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="scroll-reveal py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="relative bg-gradient-to-br from-[var(--teal)]/5 via-white to-[var(--gold)]/5 rounded-3xl p-12 lg:p-16 text-center border border-[var(--teal)]/10 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--teal)]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[var(--gold)]/5 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="font-['Outfit'] font-bold text-[32px] sm:text-[40px] text-[var(--navy)] mb-4 tracking-tight">
                Ready to Protect Your Brand?
              </h2>
              <p className="text-[16px] text-[var(--gray-600)] mb-8 max-w-[560px] mx-auto leading-[1.7]">
                Get in touch with our team today and discover how we can help safeguard your intellectual property.
              </p>
              <Link
                to="/contact-us"
                className="group inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white font-semibold text-[15px] px-8 py-4 rounded-xl shadow-xl shadow-[var(--teal)]/20 hover:shadow-2xl hover:shadow-[var(--teal)]/30 transition-all duration-200"
              >
                Contact Us Today
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
