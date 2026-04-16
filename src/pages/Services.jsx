import { Link } from 'react-router-dom'
import { Shield, Gavel, Anchor, Search, FileSearch, ShoppingBag, BarChart3, Eye, TrendingUp, Scale, FileCheck, GraduationCap, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import useScrollReveal from '../hooks/useScrollReveal'

const services = [
  {
    id: 'brand',
    icon: Shield,
    title: 'Brand Protection',
    subtitle: 'Protect your brand with us',
    description: 'We understand that your brand is a valuable asset representing your reputation, quality, and identity. Our Brand Protection services are your shield against counterfeiting and unauthorized use.',
    offers: [
      'Counterfeit Detection and Prevention',
      'Market Surveillance',
      'Enforcement Strategies',
      'IPR Investigations',
      'Customs Watch with Enforcement',
      'Litigation Support',
      'Training and Education',
    ],
    whyChoose: [
      'Proactive defense before issues arise',
      'Global reach across borders',
      'Deep expertise in IP laws',
      'Tailored solutions for your unique needs',
      'Preserve your reputation and market share',
    ],
  },
  {
    id: 'ip',
    icon: Gavel,
    title: 'IP Enforcement Action',
    subtitle: 'Destroy counterfeits from source to distribution',
    description: 'Taking decisive action is crucial in protecting your intellectual property. We offer specialized Multi-Jurisdictional IP Enforcement Raid Actions to combat counterfeit goods proliferation.',
    offers: [
      'Evidence Gathering',
      'Legal Strategy Development',
      'Litigation Support',
      'Coordinated Raid Actions',
      'Rooting Out Counterfeits',
    ],
    whyChoose: [
      'Strategic combined approach',
      'Expert team with legal professionals',
      'Strong legal foundation',
      'Brand integrity preservation',
      'Consumer safety protection',
    ],
  },
  {
    id: 'custom',
    icon: Anchor,
    title: 'Customs Watch with Enforcement',
    subtitle: 'Securing borders against counterfeit goods',
    description: 'Safeguarding your brand requires a multi-pronged approach. Our Customs Watch & Enforcement service intercepts counterfeit goods at borders before they infiltrate the market.',
    offers: [
      'Collaboration with Customs Authorities',
      'Risk Assessment',
      'IP Rights Protection',
      'Immediate Interception Action',
    ],
    whyChoose: [
      'Proactive defense at borders',
      'Close customs collaboration',
      'Supply chain risk mitigation',
      'Brand and consumer protection',
    ],
  },
  {
    id: 'Intellectual',
    icon: Search,
    title: 'Intellectual Property Investigations',
    subtitle: 'Safeguarding your creativity and innovations',
    description: 'Protecting your intellectual property is paramount to maintaining your brand\'s integrity. Our specialized investigations uncover and combat counterfeit products threatening your IP rights.',
    offers: [
      'Thorough Market Investigations',
      'Supply Chain Analysis',
      'Evidence Gathering',
      'Legal Proceedings Support',
    ],
    whyChoose: [
      'In-depth expertise',
      'Strategic evidence-based approach',
      'Legal advantage in proceedings',
      'Brand preservation priority',
    ],
  },
  {
    id: 'due',
    icon: FileSearch,
    title: 'Due Diligence Investigations',
    subtitle: 'Uncovering counterfeit risks',
    description: 'Thorough due diligence is critical to safeguard your brand from counterfeit products. We uncover and mitigate risks associated with counterfeit goods in the market.',
    offers: [
      'In-Depth Research',
      'Supply Chain Analysis',
      'Risk Assessment',
      'Legal Support',
    ],
    whyChoose: [
      'Comprehensive market insights',
      'Expert analysis',
      'Strategic mitigation plans',
      'Legal evidence gathering',
    ],
  },
  {
    id: 'pretext',
    icon: ShoppingBag,
    title: 'Pretext Purchase',
    subtitle: 'Unmasking counterfeit goods',
    description: 'Proactive measures are essential in the battle against counterfeits. Our covert operations unveil counterfeit goods in the market, empowering swift and effective action.',
    offers: [
      'Undercover Operations',
      'Evidence Documentation',
      'Supply Chain Tracing',
      'Legal Proceedings Support',
    ],
    whyChoose: [
      'Early detection capability',
      'Expert covert operations team',
      'Strong legal evidence',
      'Consumer protection focus',
    ],
  },
  {
    id: 'in',
    icon: BarChart3,
    title: 'In-Market Survey',
    subtitle: 'Countering counterfeit products',
    description: 'Safeguarding your brand and consumers from counterfeit products is paramount. Our specialized surveys uncover and combat counterfeit products in the marketplace.',
    offers: [
      'Counterfeit Detection Surveys',
      'Supply Chain Tracing',
      'Market Surveillance',
      'Legal Evidence Gathering',
    ],
    whyChoose: [
      'Proactive defense approach',
      'Seasoned detection expertise',
      'Legal support provided',
      'Consumer safety assured',
    ],
  },
  {
    id: 'market',
    icon: Eye,
    title: 'Market Monitoring',
    subtitle: 'Safeguarding your brand against counterfeits',
    description: 'Vigilance and proactivity are essential in protecting your brand. Our Market Monitoring service provides strategic defense against illicit counterfeit products.',
    offers: [
      'Continuous Surveillance',
      'Sophisticated Alert Systems',
      'In-Depth Analysis',
      'Legal Support',
    ],
    whyChoose: [
      'Proactive protection',
      'Expert detection team',
      'Real-time response capability',
      'Brand integrity focus',
    ],
  },
  {
    id: 'grey',
    icon: TrendingUp,
    title: 'Grey Market Evaluation',
    subtitle: 'Shedding light on counterfeit goods',
    description: 'Grey market activities pose significant risks to businesses. We offer specialized evaluations to address the presence of counterfeit products in grey market channels.',
    offers: [
      'Comprehensive Assessment',
      'Supply Chain Tracing',
      'Risk Analysis',
      'Legal Remediation',
    ],
    whyChoose: [
      'Early detection in grey markets',
      'Expert assessment team',
      'Legal support included',
      'Consumer safety priority',
    ],
  },
  {
    id: 'litigation',
    icon: Scale,
    title: 'Litigation Support',
    subtitle: 'Your strategic ally across all legal arenas',
    description: 'When the battle against counterfeit products escalates to legal proceedings, having the right support is crucial. We provide the essential tools and expertise for effective legal action.',
    offers: [
      'Evidence Gathering',
      'Expert Testimony',
      'Legal Strategy',
      'Case Preparation',
    ],
    whyChoose: [
      'Seasoned litigation expertise',
      'Strong legal advantage',
      'Comprehensive case support',
      'Proactive legal defense',
    ],
  },
  {
    id: 'trademark',
    icon: FileCheck,
    title: 'Trademark, Copyright, Patent & GI Registration',
    subtitle: 'Safeguarding your creative assets',
    description: 'Your creative assets serve as the lifeblood of your business. We provide specialized registration and management services for trademarks, copyrights, patents, designs, and GIs.',
    offers: [
      'Registration Assistance',
      'Portfolio Management',
      'IP Asset Management',
      'Legal Compliance',
    ],
    whyChoose: [
      'Expert guidance through registration',
      'Strategic portfolio management',
      'Full legal compliance',
      'Innovation safeguarding',
    ],
  },
  {
    id: 'training',
    icon: GraduationCap,
    title: 'Training & Workshops',
    subtitle: 'Building expertise in countering counterfeits',
    description: 'Knowledge and preparedness are your strongest allies. We equip your team with the skills needed to effectively combat counterfeit goods and protect your brand.',
    offers: [
      'Customized Training Programs',
      'Expert-Led Workshops',
      'Latest Industry Insights',
      'Practical Strategies',
    ],
    whyChoose: [
      'Industry-expert trainers',
      'Customized programs',
      'Empowered teams',
      'Practical, actionable knowledge',
    ],
  },
]

export default function Services() {
  const listRef = useScrollReveal()
  const ctaRef = useScrollReveal()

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
            What We Offer
          </div>
          <h1 className="font-['Outfit'] font-extrabold text-[44px] sm:text-[56px] text-white mb-5 tracking-[-0.02em] leading-[1.05]">Our Services</h1>
          <p className="text-[17px] text-white/65 max-w-[700px] mx-auto leading-[1.7]">
            Our expertise centers around combating the growing menace of counterfeit goods. Through a comprehensive range of services, we address diverse client needs and enforce intellectual property rights.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section ref={listRef} className="scroll-reveal py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 space-y-16">
          {services.map(({ id, icon: Icon, title, subtitle, description, offers, whyChoose }, i) => (
            <div key={id} id={id} className="scroll-mt-24">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                {/* Content side */}
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--teal)] to-[var(--teal-dark)] flex items-center justify-center shrink-0 shadow-md shadow-[var(--teal)]/20">
                      <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
                    </div>
                    <h2 className="font-['Outfit'] font-bold text-[24px] text-[var(--navy)] tracking-tight">{title}</h2>
                  </div>
                  <p className="text-[13px] text-[var(--teal)] font-semibold mb-4 ml-[56px]">{subtitle}</p>
                  <p className="text-[15px] text-[var(--gray-600)] leading-[1.75]">{description}</p>
                </div>

                {/* Cards side */}
                <div className={`space-y-4 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {/* What We Offer */}
                  <div className="bg-[var(--gray-50)] rounded-2xl p-6 border border-[var(--gray-200)]/60">
                    <h3 className="font-['Outfit'] font-bold text-[15px] text-[var(--navy)] mb-4 uppercase tracking-[1px]">What We Offer</h3>
                    <div className="space-y-2.5">
                      {offers.map((item, j) => (
                        <div key={j} className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-md bg-[var(--teal)]/10 flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle2 className="w-3 h-3 text-[var(--teal)]" strokeWidth={2.5} />
                          </div>
                          <span className="text-[13px] text-[var(--gray-600)]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Why Choose */}
                  <div className="bg-gradient-to-br from-[var(--gold)]/8 via-[var(--gold)]/4 to-transparent rounded-2xl p-6 border border-[var(--gold)]/15">
                    <h3 className="font-['Outfit'] font-bold text-[15px] text-[var(--navy)] mb-4 uppercase tracking-[1px]">Why Choose Us</h3>
                    <div className="space-y-2.5">
                      {whyChoose.map((item, j) => (
                        <div key={j} className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-md bg-[var(--gold)]/15 flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle2 className="w-3 h-3 text-[var(--gold)]" strokeWidth={2.5} />
                          </div>
                          <span className="text-[13px] text-[var(--gray-600)]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              {i < services.length - 1 && (
                <div className="mt-16 border-t border-[var(--gray-200)]/60" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="scroll-reveal py-24 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--teal)]/8 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-[640px] mx-auto px-6 text-center">
          <h2 className="font-['Outfit'] font-bold text-[32px] sm:text-[40px] text-white mb-4 tracking-[-0.02em] leading-[1.1]">
            Need Help Choosing a Service?
          </h2>
          <p className="text-[16px] text-white/65 mb-8 leading-[1.7]">
            Contact us today and our experts will recommend the best solution for your brand protection needs.
          </p>
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-2 bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white font-semibold text-[15px] px-8 py-4 rounded-xl shadow-xl shadow-[var(--teal)]/25 hover:shadow-2xl hover:shadow-[var(--teal)]/35 transition-all duration-200"
          >
            Contact Us
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  )
}
