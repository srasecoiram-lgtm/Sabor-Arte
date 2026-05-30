import { footerRegions, footerServices, footerMenu } from '../data/menuData';

export default function Footer() {
  return (
    <footer className="bg-charcoal-soft text-white/60 pt-20 pb-8 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="font-serif text-2xl font-bold text-gold-light mb-4">Sabor & Arte</div>
            <p className="text-[14px] text-white/50 leading-[1.7] mb-6">
              Buffet completo para todos os tipos de eventos em Praia Grande, Santos e toda a Baixada Santista. Cardápios personalizados, equipe especializada.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'Instagram', emoji: '📷', href: '#' },
                { label: 'Facebook',  emoji: '📘', href: '#' },
                { label: 'WhatsApp',  emoji: '💬', href: 'https://wa.me/5513999999999' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-white/15 rounded-sm flex items-center justify-center text-white/50 hover:border-gold-light hover:text-gold-light hover:bg-gold/10 transition-all duration-200 no-underline"
                >
                  {s.emoji}
                </a>
              ))}
            </div>
          </div>

          {/* Serviços */}
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white mb-5">Serviços</div>
            <ul className="list-none space-y-2.5">
              {footerServices.map(s => (
                <li key={s}><a href="#servicos" className="text-[14px] text-white/50 no-underline hover:text-gold-light transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Cardápio */}
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white mb-5">Cardápio</div>
            <ul className="list-none space-y-2.5">
              {footerMenu.map(m => (
                <li key={m}><a href="#cardapio" className="text-[14px] text-white/50 no-underline hover:text-gold-light transition-colors">{m}</a></li>
              ))}
            </ul>
          </div>

          {/* Regiões */}
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white mb-5">Regiões Atendidas</div>
            <ul className="list-none space-y-2.5">
              {footerRegions.map(r => (
                <li key={r}><a href="#contato" className="text-[14px] text-white/50 no-underline hover:text-gold-light transition-colors">{r}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="text-[13px]">
            © 2025 Buffet Sabor & Arte · Todos os direitos reservados · CNPJ: XX.XXX.XXX/0001-XX
          </div>
          <div className="text-[12px] text-white/25">
            Buffet Praia Grande · Buffet Santos · Buffet Baixada Santista
          </div>
        </div>
      </div>
    </footer>
  );
}
