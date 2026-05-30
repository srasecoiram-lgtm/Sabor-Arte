export default function SectionHeader({ label, title, desc, dark = false }) {
  return (
    <div className="max-w-[560px] mb-14">
      <p className={`text-[11px] font-medium tracking-[0.2em] uppercase mb-3 ${dark ? 'text-gold-light' : 'text-gold'}`}>
        {label}
      </p>
      <h2
        className={`font-serif text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.1] mb-4 ${dark ? 'text-white' : 'text-charcoal'}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <div className={`w-12 h-0.5 mb-5 ${dark ? 'bg-gold-light' : 'bg-gold'}`} />
      {desc && (
        <p className={`text-[15px] leading-[1.8] ${dark ? 'text-white/55' : 'text-muted'}`}>
          {desc}
        </p>
      )}
    </div>
  );
}
