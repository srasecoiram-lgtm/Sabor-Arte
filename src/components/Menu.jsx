import { useState } from 'react';
import SectionHeader from './SectionHeader';
import { menuData, menuTabs } from '../data/menuData';

export default function Menu() {
  const [active, setActive] = useState('entradas');
  const items = menuData[active];

  return (
    <section id="cardapio" className="bg-charcoal py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          dark
          label="Nosso cardápio"
          title="Uma viagem pelos <em class='not-italic text-gold-light'>sabores</em>"
          desc="Cardápios elaborados com ingredientes selecionados. Cada prato é uma experiência. Abaixo, alguns destaques — personalizamos conforme o seu evento."
        />

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 mb-12 bg-white/5 p-1 rounded-sm w-fit">
          {menuTabs.map(t => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`text-[13px] font-medium uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 cursor-pointer border-none font-sans ${
                active === t.key
                  ? 'bg-gold text-white'
                  : 'bg-transparent text-white/50 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid md:grid-cols-2 gap-0.5">
          {items.map(item => (
            <div
              key={item.name}
              className="flex justify-between items-start gap-4 px-7 py-6 bg-white/[0.04] border border-white/[0.07] hover:bg-gold/[0.08] transition-colors duration-200"
            >
              <div>
                <div className="text-[15px] font-medium text-white mb-1">{item.name}</div>
                <div className="text-[13px] text-white/40 leading-snug">{item.desc}</div>
              </div>
              {item.badge && (
                <span className="shrink-0 bg-gold/20 text-gold-light text-[11px] font-medium px-2.5 py-1 rounded-sm border border-gold/30 whitespace-nowrap">
                  {item.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
