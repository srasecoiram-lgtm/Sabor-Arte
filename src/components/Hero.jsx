export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center bg-charcoal overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_65%_50%,rgba(201,148,58,0.12)_0%,transparent_70%),radial-gradient(ellipse_40%_40%_at_20%_80%,rgba(61,107,79,0.10)_0%,transparent_60%)]" />
      {/* Diagonal pattern */}
      <div className="absolute inset-0 hero-pattern" />
      {/* Scroll line */}
      <div className="absolute bottom-0 left-16 w-px h-20 bg-gradient-to-b from-transparent to-gold animate-scroll-line hidden md:block" />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-16 max-w-3xl pt-28 pb-16 md:pb-0">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/40 text-gold-light text-[11px] font-medium tracking-[0.15em] uppercase px-4 py-2 rounded-sm mb-7">
          ★ Buffet Premium · Praia Grande & Baixada Santista
        </div>

        <h1 className="font-serif text-[clamp(42px,7vw,88px)] font-bold leading-[1.05] text-white mb-3">
          Sabor que<br />
          <em className="italic text-gold-light">encanta,</em><br />
          memórias que ficam
        </h1>

        <p className="font-serif text-[clamp(18px,2.5vw,28px)] italic text-white/50 mb-6">
          Buffet completo para o seu evento especial
        </p>

        <p className="text-[15px] text-white/65 leading-[1.8] max-w-xl mb-11">
          Desde casamentos íntimos até grandes celebrações corporativas — criamos experiências gastronômicas únicas em Praia Grande, Santos e toda a Baixada Santista. Cardápios personalizados, equipe especializada e atendimento impecável.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 mb-16 md:mb-0">
          <a
            href="https://wa.me/5513999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-white text-sm font-medium tracking-wide px-8 py-4 rounded-sm hover:bg-gold-dark transition-all duration-200 hover:-translate-y-px no-underline"
          >
            📲 Solicitar Orçamento
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2 bg-transparent text-white text-sm font-light tracking-wide px-8 py-4 rounded-sm border border-white/30 hover:border-gold-light hover:bg-gold/10 transition-all duration-200 no-underline"
          >
            Ver Serviços
          </a>
        </div>

        {/* Stats */}
        <div className="flex gap-10 mt-10">
          {[
            { num: '500+', label: 'Eventos realizados' },
            { num: '12+',  label: 'Anos de experiência' },
            { num: '100%', label: 'Satisfação garantida' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-[40px] font-bold text-gold-light leading-none">{s.num}</div>
              <div className="text-[11px] text-white/50 uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
