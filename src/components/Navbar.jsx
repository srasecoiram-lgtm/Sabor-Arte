import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#sobre',       label: 'Sobre' },
  { href: '#servicos',    label: 'Serviços' },
  { href: '#cardapio',    label: 'Cardápio' },
  { href: '#depoimentos', label: 'Avaliações' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 h-[72px] bg-charcoal/95 backdrop-blur-md border-b border-gold/20 transition-shadow duration-300 ${scrolled ? 'shadow-[0_4px_24px_rgba(0,0,0,0.3)]' : ''}`}>
        {/* Logo */}
        <a href="#inicio" className="font-serif text-[22px] font-bold text-gold-light tracking-wide no-underline">
          Sabor <span className="text-white">&</span> Arte
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-9 list-none">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="text-white/75 text-sm uppercase tracking-widest no-underline hover:text-gold-light transition-colors duration-200">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contato" className="text-sm uppercase tracking-widest font-medium no-underline bg-gold text-white px-5 py-2.5 rounded-sm hover:bg-gold-dark transition-colors duration-200">
              Orçamento
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button className="md:hidden text-gold-light" onClick={() => setOpen(o => !o)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="fixed top-[72px] left-0 right-0 z-40 bg-charcoal/98 border-b border-gold/20 px-6 py-6">
          <ul className="list-none space-y-5">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="text-white/75 text-base no-underline hover:text-gold-light transition-colors" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contato" className="text-base font-medium no-underline text-gold-light" onClick={() => setOpen(false)}>
                Solicitar Orçamento →
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
