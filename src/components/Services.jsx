import SectionHeader from './SectionHeader';
import { services } from '../data/menuData';

export default function Services() {
  return (
    <section id="servicos" className="bg-cream py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Nossos serviços"
          title="Para cada <em class='not-italic text-gold-dark'>ocasião</em>,<br/>uma experiência única"
          desc="Atendemos eventos de todos os tamanhos em Praia Grande, Santos, São Vicente, Guarujá e toda a Baixada Santista."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => (
            <div
              key={s.title}
              className="group bg-white border border-cream-dark rounded-sm p-9 relative overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:border-gold/30 transition-all duration-300"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

              <span className="text-[32px] mb-5 block">{s.emoji}</span>
              <h3 className="font-serif text-[22px] font-bold text-charcoal mb-2.5 leading-snug">{s.title}</h3>
              <p className="text-[14px] text-muted leading-[1.7] mb-5">{s.desc}</p>
              <a
                href="#contato"
                className="text-[13px] font-medium text-gold-dark no-underline inline-flex items-center gap-1.5 tracking-wide group-hover:gap-3 transition-all duration-200"
              >
                Solicitar orçamento →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
