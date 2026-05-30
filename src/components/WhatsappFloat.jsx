const WA = 'https://wa.me/5513999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.';

export default function WhatsappFloat() {
  return (
    <a
      href={WA}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      className="fixed bottom-7 right-7 z-50 w-[60px] h-[60px] rounded-full bg-[#25D366] flex items-center justify-center text-[28px] no-underline hover:scale-110 transition-transform duration-200 animate-wap-pulse"
    >
      💬
    </a>
  );
}
