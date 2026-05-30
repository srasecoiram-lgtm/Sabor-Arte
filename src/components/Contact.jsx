import { useState } from 'react';
import SectionHeader from './SectionHeader';

const infoItems = [
  { icon: '📍', label: 'Localização',  value: 'Praia Grande, SP', sub: 'Atendemos toda a Baixada Santista' },
  { icon: '📱', label: 'WhatsApp',     value: '(13) 99999-9999' },
  { icon: '📧', label: 'E-mail',       value: 'contato@buffetsaborarte.com.br' },
  { icon: '🕐', label: 'Atendimento',  value: 'Segunda a Sábado', sub: '08h às 20h' },
];

export default function Contact() {
  const [form, setForm] = useState({ nome: '', tel: '', tipo: '', data: '', convidados: '', msg: '' });

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    const text = encodeURIComponent(
      `Olá! Vim pelo site e gostaria de solicitar um orçamento.\n\n` +
      `👤 Nome: ${form.nome || 'Não informado'}\n` +
      `📱 Contato: ${form.tel || 'Não informado'}\n` +
      `🎉 Evento: ${form.tipo || 'Não informado'}\n` +
      `📅 Data: ${form.data || 'Não informado'}\n` +
      `👥 Convidados: ${form.convidados || 'Não informado'}\n` +
      `💬 Mensagem: ${form.msg}`
    );
    window.open(`https://wa.me/5513999999999?text=${text}`, '_blank');
  };

  const inputCls = 'w-full bg-white border border-cream-dark rounded-sm px-4 py-3.5 font-sans text-[14px] text-charcoal outline-none focus:border-gold transition-colors duration-200';

  return (
    <section id="contato" className="bg-white py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
        {/* Info */}
        <div>
          <SectionHeader
            label="Contato"
            title="Vamos planejar<br/>o seu <em class='not-italic text-gold-dark'>evento</em>"
          />
          {infoItems.map(i => (
            <div key={i.label} className="flex gap-4 items-start mb-8">
              <div className="w-12 h-12 min-w-[48px] bg-cream rounded-sm flex items-center justify-center text-xl">
                {i.icon}
              </div>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-gold-dark mb-1">{i.label}</div>
                <div className="text-[15px] text-charcoal leading-snug">
                  {i.value}
                  {i.sub && <><br /><span className="text-[13px] text-muted">{i.sub}</span></>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-cream border border-cream-dark rounded-sm p-10">
          <h3 className="font-serif text-[26px] font-bold text-charcoal mb-7">Solicite seu orçamento</h3>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-[0.08em] text-muted mb-2">Nome</label>
              <input type="text" placeholder="Seu nome completo" className={inputCls} value={form.nome} onChange={set('nome')} />
            </div>
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-[0.08em] text-muted mb-2">WhatsApp</label>
              <input type="tel" placeholder="(13) 99999-9999" className={inputCls} value={form.tel} onChange={set('tel')} />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium uppercase tracking-[0.08em] text-muted mb-2">Tipo de evento</label>
            <select className={inputCls} value={form.tipo} onChange={set('tipo')}>
              <option value="">Selecione o tipo de evento</option>
              {['Casamento','Aniversário / Debutante','Festa Infantil','Formatura','Evento Corporativo','Batizado','Noivado','Outro'].map(o => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-[0.08em] text-muted mb-2">Data prevista</label>
              <input type="date" className={inputCls} value={form.data} onChange={set('data')} />
            </div>
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-[0.08em] text-muted mb-2">Nº de convidados</label>
              <input type="number" placeholder="Ex: 150" className={inputCls} value={form.convidados} onChange={set('convidados')} />
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-[12px] font-medium uppercase tracking-[0.08em] text-muted mb-2">Mensagem (opcional)</label>
            <textarea
              className={`${inputCls} resize-y min-h-[110px]`}
              placeholder="Conte mais sobre o seu evento, preferências de cardápio, local..."
              value={form.msg}
              onChange={set('msg')}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gold text-white font-sans text-[14px] font-semibold tracking-wide py-4 rounded-sm hover:bg-gold-dark transition-colors duration-200 cursor-pointer border-none"
          >
            📲 Enviar pelo WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
