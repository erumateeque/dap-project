import { Link } from 'react-router-dom'
import { Shield, Target, Compass, Eye, Users, BookOpen, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import useScrollReveal from '../hooks/useScrollReveal'

const sections = [
  {
    id: 'vision',
    icon: Eye,
    title: 'Our Vision',
    content: `At Detect and Protect (DAP), our vision is to be the unrivaled global leader in safeguarding innovation, defending intellectual property, and preserving brand integrity. We offer a comprehensive suite of services including brand protection, IP enforcement, market intelligence, investigations, and legal support — all delivered with exceptional professionalism and efficiency. We envision a future where businesses and creators can thrive without fear of counterfeit threats or brand dilution.`,
  },
  {
    id: 'mission',
    icon: Target,
    title: 'Our Mission',
    content: `Our mission is crystal clear: we are dedicated to delivering top-tier professional services with an unwavering commitment to efficiency and effectiveness. We prioritize our clients' satisfaction and aim to solidify our position as market leaders — serving as your strategic partner in defending your innovations, nurturing your creativity, and fortifying your rights. Our suite of specialized services includes brand protection, IP enforcement, customs watch, market surveys, grey market evaluations, due diligence investigations, trademark & copyright registration, and litigation support.`,
  },
  {
    id: 'focus',
    icon: Compass,
    title: 'Our Main Focus',
    content: `Our central focus revolves around countering the extensive proliferation of counterfeit goods and intellectual property infringements. We employ stringent enforcement measures that span from the point of origin to the final distribution. Our unwavering commitment is directed towards mitigating the widespread problem of duplication and counterfeiting, which undermines the integrity of brands and products. We tirelessly work to secure the entire supply chain, safeguard intellectual property rights, and maintain the authenticity of innovations.`,
  },
]

const teamMembers = [
  'IPR and registration specialists',
  'Seasoned lawyers',
  'Ex-law enforcement professionals',
  'Intelligence agency veterans',
  'IP enforcement experts',
  'Trained investigators',
  'Information Technology & AI experts',
]

const effectiveness = [
  'Highly trained team across multiple regions',
  'Strategic partnerships with enforcement agencies across Asia',
  'Comprehensive supply chain protection',
  'Cross-border counterfeit goods handling',
  'Swift response to emerging threats',
  'Advanced IP technology integration',
]

const howWeWork = [
  { title: 'Brand Protection', to: '/our-services#brand' },
  { title: 'Multi-Jurisdictional IP Enforcement', to: '/our-services#ip' },
  { title: 'Customs Watch with Enforcement', to: '/our-services#custom' },
  { title: 'IP Investigations', to: '/our-services#Intellectual' },
  { title: 'Due Diligence Investigations', to: '/our-services#due' },
  { title: 'In-Market Survey', to: '/our-services#in' },
  { title: 'Market Monitoring', to: '/our-services#market' },
  { title: 'Grey Market Evaluation', to: '/our-services#grey' },
  { title: 'Pretext Purchase', to: '/our-services#pretext' },
  { title: 'Trademark & Copyright Registration', to: '/our-services#trademark' },
  { title: 'Litigation Support', to: '/our-services#litigation' },
  { title: 'Training & Workshops', to: '/our-services#training' },
]

export default function About() {
  const sectionsRef = useScrollReveal()
  const whoRef = useScrollReveal()
  const effectRef = useScrollReveal()
  const howRef = useScrollReveal()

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
            About DAP
          </div>
          <h1 className="font-['Outfit'] font-extrabold text-[44px] sm:text-[56px] text-white mb-5 tracking-[-0.02em] leading-[1.05]">About Us</h1>
          <p className="text-[17px] text-white/65 max-w-[640px] mx-auto leading-[1.7]">
            In today's interconnected world, the challenge of counterfeiting and the infringement of Intellectual Property Rights has reached unprecedented levels. We are here to change that.
          </p>
        </div>
      </section>

      {/* Vision / Mission / Focus */}
      <section ref={sectionsRef} className="scroll-reveal py-24 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 space-y-20">
          {sections.map(({ id, icon: Icon, title, content }, i) => (
            <div key={id} id={id} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center shadow-md shadow-[var(--teal)]/20">
                    <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
                  </div>
                  <h2 className="font-['Outfit'] font-bold text-[28px] text-[var(--navy)] tracking-tight">{title}</h2>
                </div>
                <p className="text-[15px] text-[var(--gray-600)] leading-[1.75]">{content}</p>
              </div>
              <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="bg-gradient-to-br from-[var(--teal)]/8 via-[var(--teal)]/4 to-[var(--gold)]/5 rounded-3xl p-16 flex items-center justify-center border border-[var(--teal)]/10 relative overflow-hidden">
                  <div className="absolute top-6 right-6 w-16 h-16 border-[1.5px] border-[var(--teal)]/15 rounded-xl rotate-12" />
                  <div className="absolute bottom-6 left-6 w-12 h-12 border-[1.5px] border-[var(--gold)]/20 rounded-full" />
                  <Icon className="w-24 h-24 text-[var(--teal)]/30 relative" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section ref={whoRef} id="who" className="scroll-reveal py-24 bg-[var(--gray-50)]">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                label="Who We Are"
                title="Leaders in Anti-Counterfeiting Solutions"
                description="Detect and Protect (DAP) is a leader in anti-counterfeiting solutions and services. Our dedicated team collaborates closely with government authorities, law enforcement, and border security forces."
                center={false}
              />
              <div className="space-y-2.5">
                {teamMembers.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-md bg-[var(--teal)]/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-[var(--teal)]" strokeWidth={2.5} />
                    </div>
                    <span className="text-[14px] text-[var(--gray-600)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] rounded-3xl p-12 text-center shadow-xl shadow-[var(--navy)]/10 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--teal)]/20 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center">
                    <Users className="w-10 h-10 text-[var(--teal-light)]" strokeWidth={1.8} />
                  </div>
                  <p className="text-white font-['Outfit'] font-bold text-[22px] tracking-tight">Our Expert Team</p>
                  <p className="text-white/50 text-[13px] mt-2">Dedicated to protecting your brand</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Are Effective */}
      <section ref={effectRef} id="howwe" className="scroll-reveal py-24 bg-white">
        <div className="max-w-[1100px] mx-auto px-6">
          <SectionHeading
            label="Our Approach"
            title="How We Are Effective"
            description="Our effectiveness arises from a comprehensive strategy tailored to your unique needs, leveraging our extensive team and strategic partnerships."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {effectiveness.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-[var(--gray-50)] rounded-xl p-5 border border-[var(--gray-200)]/60 hover:border-[var(--teal)]/20 hover:bg-white hover:shadow-md hover:shadow-[var(--teal)]/5 transition-all duration-200">
                <div className="w-6 h-6 rounded-lg bg-[var(--teal)]/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={2.5} />
                </div>
                <span className="text-[13px] text-[var(--gray-800)] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section ref={howRef} id="how" className="scroll-reveal py-24 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-[var(--teal)]/6 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-6">
          <SectionHeading
            label="How We Work"
            title="Meticulous Research & Concrete Evidence"
            description="Our approach is rooted in thorough research and an unwavering commitment to safeguarding your interests."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
            {howWeWork.map(({ title, to }, i) => (
              <Link
                key={i}
                to={to}
                className="group flex items-center gap-3 bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-xl px-5 py-4 hover:bg-white/[0.08] hover:border-white/15 transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--teal)]/15 flex items-center justify-center shrink-0 group-hover:bg-[var(--teal)] transition-colors duration-200">
                  <BookOpen className="w-4 h-4 text-[var(--teal-light)] group-hover:text-white transition-colors duration-200" />
                </div>
                <span className="text-[13px] text-white/85 font-medium group-hover:text-white transition-colors">{title}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/our-services"
              className="group inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white font-semibold text-[15px] px-7 py-3.5 rounded-xl shadow-lg shadow-[var(--teal)]/25 hover:shadow-xl hover:shadow-[var(--teal)]/35 transition-all duration-200"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
