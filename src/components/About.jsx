import SectionHeader from './SectionHeader';

const features = [
  { icon: '👨‍🍳', title: 'Chefs Especializados',   text: 'Equipe treinada com vasta experiência em eventos de alto padrão.' },
  { icon: '🌿', title: 'Ingredientes Frescos',     text: 'Selecionamos os melhores ingredientes da região para cada evento.' },
  { icon: '✨', title: 'Cardápio Personalizado',   text: 'Cada evento tem um cardápio único, criado sob medida para você.' },
  { icon: '🚚', title: 'Atendimento em Domicílio', text: 'Levamos o buffet completo até o local do seu evento.' },
];

export default function About() {
  return (
    <section id="sobre" className="bg-white py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Visual side */}
        <div className="relative">
          <div className="w-full aspect-[4/5] bg-gradient-to-br from-gold/10 to-green-accent/10 rounded-sm border border-cream-dark flex items-center justify-center">
            <div className="text-center opacity-40">
              <div className="text-7xl mb-3">🍽️</div>
              <p className="font-serif italic text-gold text-sm">Sua foto aqui</p>
            </div>
          </div>
          {/* Floating accent */}
          <div className="absolute -bottom-5 -right-5 bg-charcoal text-white p-6 rounded-sm">
            <div className="font-serif text-5xl font-bold text-gold-light leading-none">+500</div>
            <div className="text-[11px] text-white/60 mt-1 leading-snug">eventos<br />realizados</div>
          </div>
        </div>

        {/* Text side */}
        <div>
          <SectionHeader
            label="Sobre nós"
            title="Tradição e <em class='not-italic text-gold-dark'>paixão</em><br/>pela gastronomia"
            desc="Há mais de 12 anos transformamos momentos especiais em experiências inesquecíveis. Atendemos toda a Baixada Santista com um buffet completo e personalizado — do cardápio ao serviço, tudo pensado para o seu evento."
          />

          <div className="grid grid-cols-2 gap-5 mt-4">
            {features.map(f => (
              <div key={f.title} className="flex gap-3 items-start">
                <div className="w-10 h-10 min-w-[40px] bg-cream rounded-sm flex items-center justify-center text-lg">
                  {f.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-charcoal mb-1">{f.title}</div>
                  <div className="text-[13px] text-muted leading-snug">{f.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
