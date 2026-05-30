const WA_LINK = 'https://wa.me/5513999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20meu%20evento.';

export default function CtaBanner() {
  return (
    <div className="bg-gold py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        <div>
          <h2 className="font-serif text-[clamp(26px,4vw,46px)] font-bold text-white leading-[1.15]">
            Pronto para tornar seu<br />evento inesquecível?
          </h2>
          <p className="text-white/75 text-[15px] mt-2">
            Atendemos toda a Baixada Santista. Orçamento rápido e sem compromisso!
          </p>
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 bg-white text-gold-dark text-sm font-semibold px-9 py-5 rounded-sm hover:bg-cream transition-all duration-200 hover:-translate-y-px no-underline"
        >
          📲 Falar no WhatsApp
        </a>
      </div>
    </div>
  );
}
