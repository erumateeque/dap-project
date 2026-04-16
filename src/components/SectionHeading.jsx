export default function SectionHeading({ label, title, description, light = false, center = true }) {
  return (
    <div className={`${center ? 'text-center' : ''} mb-12 lg:mb-14`}>
      {label && (
        <div className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.5px] px-3.5 py-1.5 rounded-full mb-5 border ${
          light
            ? 'bg-white/[0.06] text-white/80 border-white/10'
            : 'bg-[var(--teal)]/8 text-[var(--teal)] border-[var(--teal)]/15'
        }`}>
          <span className={`w-1 h-1 rounded-full ${light ? 'bg-[var(--gold)]' : 'bg-[var(--teal)]'}`} />
          {label}
        </div>
      )}
      <h2 className={`font-['Outfit'] font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] mb-4 ${
        light ? 'text-white' : 'text-[var(--navy)]'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl ${center ? 'mx-auto' : ''} text-[15px] lg:text-[16px] leading-[1.7] ${
          light ? 'text-white/65' : 'text-[var(--gray-600)]'
        }`}>
          {description}
        </p>
      )}
    </div>
  )
}
