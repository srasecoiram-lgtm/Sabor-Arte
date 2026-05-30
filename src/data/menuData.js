export const menuData = {
  entradas: [
    { name: 'Mini Canapés Sortidos', desc: 'Bruschettas, tortinhas e patês artesanais', badge: 'Popular' },
    { name: 'Carpaccio de Carne', desc: 'Com alcaparras, parmesão e azeite trufado', badge: 'Destaque' },
    { name: 'Ceviche Carioca', desc: 'Camarão, limão, coentro e pimenta', badge: 'Especial' },
    { name: 'Salada Caprese', desc: 'Tomate, mussarela de búfala e manjericão fresco', badge: '' },
    { name: 'Torradinhas Gourmet', desc: 'Com pastas variadas: hummus, guacamole e ricota', badge: '' },
    { name: 'Mix de Frios Artesanais', desc: 'Queijos, embutidos e acompanhamentos regionais', badge: 'Favorito' },
  ],
  pratos: [
    { name: 'Frango Recheado ao Forno', desc: 'Recheio de cogumelos, ervas finas e queijo brie', badge: 'Destaque' },
    { name: 'Filé ao Molho Madeira', desc: 'Medalhões de filé-mignon com molho de madeira', badge: 'Premium' },
    { name: 'Salmão Grelhado', desc: 'Com molho de maracujá e purê de mandioquinha', badge: 'Popular' },
    { name: 'Bacalhau à Portuguesa', desc: 'Lombo de bacalhau com batatas, ovos e azeitonas', badge: 'Clássico' },
    { name: 'Risoto de Camarão', desc: 'Camarões graúdos, tomate seco e ervas aromáticas', badge: '' },
    { name: 'Strogonoff Premium', desc: 'Filé, cogumelos e creme fraîche artesanal', badge: 'Favorito' },
  ],
  grill: [
    { name: 'Picanha na Brasa', desc: 'Corte nobre grelhado com sal grosso e alho', badge: 'Premium' },
    { name: 'Costela Bovina', desc: 'Assada lentamente por 12h com tempero da casa', badge: 'Especial' },
    { name: 'Frango Inteiro Grelhado', desc: 'Marinado em ervas frescas e limão siciliano', badge: 'Popular' },
    { name: 'Linguiça Artesanal', desc: 'Defumada com ervas e pimenta calabresa', badge: '' },
    { name: 'Cordeiro ao Alecrim', desc: 'Pernil de cordeiro com molho de alecrim e alho', badge: 'Gourmet' },
    { name: 'Acompanhamentos', desc: 'Farofa crocante, vinagrete, pão de alho e molhos', badge: '' },
  ],
  massas: [
    { name: 'Lasanha Bolonhesa', desc: 'Massa fresca, molho bolonhesa e béchamel artesanal', badge: 'Clássico' },
    { name: 'Nhoque ao Gorgonzola', desc: 'Nhoque de batata com creme de gorgonzola e nozes', badge: 'Destaque' },
    { name: 'Penne ao Pesto', desc: 'Pesto de manjericão fresco, tomate cereja e parmesão', badge: 'Popular' },
    { name: 'Ravióli de Camarão', desc: 'Recheio de camarão e cream cheese ao molho de tomate', badge: 'Especial' },
    { name: 'Talharim à Carbonara', desc: 'Guanciale, gema de ovo, parmesão e pimenta-do-reino', badge: '' },
    { name: 'Canelone de Frango', desc: 'Recheado com frango, requeijão e ervas finas', badge: 'Favorito' },
  ],
  sobremesas: [
    { name: 'Cheesecake de Frutas', desc: 'Base de biscoito, creme de queijo e calda de frutas vermelhas', badge: 'Popular' },
    { name: 'Petit Gâteau', desc: 'Bolo de chocolate com recheio derretido e sorvete de creme', badge: 'Destaque' },
    { name: 'Pavê de Limão Siciliano', desc: 'Creme suave com biscoito champagne e raspas de limão', badge: '' },
    { name: 'Brigadeiro Gourmet', desc: 'Variedades: tradicional, pistache, maracujá e café', badge: 'Favorito' },
    { name: 'Mesa de Doces Finos', desc: 'Bem-casados, olho de sogra, cajuzinhos e mais', badge: 'Especial' },
    { name: 'Crème Brûlée', desc: 'Creme de baunilha com crosta de açúcar caramelizado', badge: 'Gourmet' },
  ],
};

export const menuTabs = [
  { key: 'entradas',    label: 'Entradas' },
  { key: 'pratos',     label: 'Pratos Principais' },
  { key: 'grill',      label: 'Grill & Churrasco' },
  { key: 'massas',     label: 'Massas' },
  { key: 'sobremesas', label: 'Sobremesas' },
];

export const services = [
  { emoji: '💍', title: 'Buffet para Casamentos', desc: 'Tornamos o dia mais especial da sua vida inesquecível. Cardápios elaborados, decoração de mesas e serviço de alto padrão para o seu casamento em Praia Grande e região.' },
  { emoji: '🎂', title: 'Buffet para Aniversários', desc: 'Comemore com estilo! Buffet completo para aniversários de todas as idades — de debutantes a bodas — em Santos e toda a Baixada Santista.' },
  { emoji: '🎈', title: 'Festas Infantis', desc: 'Cardápios especiais e divertidos para as crianças. Finger foods, salgadinhos gourmet e docinhos que fazem a festa das crianças e dos pais.' },
  { emoji: '🏢', title: 'Eventos Corporativos', desc: 'Coffee breaks, almoços de negócios e confraternizações empresariais com a qualidade e pontualidade que o seu evento corporativo merece.' },
  { emoji: '🎓', title: 'Formaturas', desc: 'Celebre essa conquista com um banquete à altura. Buffet completo para jantar de formatura com serviço elegante e cardápio sofisticado.' },
  { emoji: '🏠', title: 'Buffet à Domicílio', desc: 'Levamos toda a estrutura do buffet até a sua casa ou espaço de eventos. Sem preocupação — cuidamos de tudo, da montagem ao desmonte.' },
];

export const testimonials = [
  { text: 'O buffet foi simplesmente incrível! Todos os convidados elogiaram a comida e o serviço. A equipe foi super atenciosa e profissional durante todo o evento.', author: 'Ana Souza', initials: 'AS', event: 'Casamento · Praia Grande' },
  { text: 'Contratamos para o aniversário de 15 anos da minha filha e superou todas as expectativas. O cardápio personalizado foi perfeito, a decoração das mesas impecável!', author: 'Marcos Lima', initials: 'ML', event: 'Debutante · Santos' },
  { text: 'Usamos o serviço no evento corporativo da empresa e foi um sucesso total. Pontualidade, qualidade e profissionalismo. Com certeza voltaremos a contratar!', author: 'Carla Rocha', initials: 'CR', event: 'Evento Corporativo · São Vicente' },
];

export const footerRegions = ['Praia Grande', 'Santos', 'São Vicente', 'Guarujá', 'Cubatão', 'Itanhaém'];
export const footerServices = ['Buffet para Casamentos', 'Buffet para Aniversários', 'Festas Infantis', 'Eventos Corporativos', 'Formaturas', 'Buffet à Domicílio'];
export const footerMenu    = ['Entradas', 'Pratos Principais', 'Grill & Churrasco', 'Massas', 'Sobremesas'];
