import SectionHeader from './SectionHeader';
import { testimonials } from '../data/menuData';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="bg-cream py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Depoimentos"
          title="O que nossos <em class='not-italic text-gold-dark'>clientes</em> dizem"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.author} className="bg-white border border-cream-dark rounded-sm p-9">
              <div className="text-gold tracking-[3px] text-base mb-5">★★★★★</div>
              <p className="font-serif text-lg italic text-charcoal leading-[1.6] mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-cream border-2 border-gold-light flex items-center justify-center font-serif text-base font-bold text-gold-dark">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-charcoal">{t.author}</div>
                  <div className="text-[12px] text-muted">{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
