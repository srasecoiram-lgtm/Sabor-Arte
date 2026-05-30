# 🍽️ Buffet Sabor & Arte — Website

Site institucional completo para buffet, desenvolvido com **React + Vite + Tailwind CSS**. Moderno, responsivo e otimizado para SEO e Google Ads.

---

## 🚀 Tecnologias

- **React 18** — Interface baseada em componentes
- **Vite 8** — Build tool ultrarrápida
- **Tailwind CSS 3** — Estilização utilitária
- **Lucide React** — Ícones

---

## 📁 Estrutura do Projeto

```
buffet-site/
├── index.html                  # HTML principal com SEO (meta tags, JSON-LD)
├── vite.config.js              # Configuração do Vite
├── tailwind.config.js          # Tema customizado (cores gold, cream, charcoal)
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx                # Entrada da aplicação
    ├── App.jsx                 # Composição de todas as seções
    ├── index.css               # Tailwind + animações customizadas
    ├── data/
    │   └── menuData.js         # Todos os dados do site (cardápio, serviços, etc.)
    └── components/
        ├── Navbar.jsx          # Navegação fixa + menu mobile
        ├── Hero.jsx            # Seção principal com CTA
        ├── About.jsx           # Sobre nós + diferenciais
        ├── Services.jsx        # Cards de serviços
        ├── Menu.jsx            # Cardápio com abas interativas
        ├── Testimonials.jsx    # Depoimentos de clientes
        ├── CtaBanner.jsx       # Banner de chamada para ação
        ├── Contact.jsx         # Formulário + envio via WhatsApp
        ├── Footer.jsx          # Rodapé completo
        ├── SectionHeader.jsx   # Componente reutilizável de cabeçalho
        └── WhatsappFloat.jsx   # Botão flutuante do WhatsApp
```

---

## ⚙️ Como rodar localmente

### Pré-requisitos
- [Node.js LTS](https://nodejs.org) instalado
- [VS Code](https://code.visualstudio.com) instalado

### Passo a passo

```bash
# 1. Clone ou extraia o projeto e entre na pasta
cd buffet-site

# 2. Instale todas as dependências (React, Tailwind, Vite...)
npm install

# 3. Rode o servidor de desenvolvimento
npm run dev

# 4. Acesse no navegador
http://localhost:5173
```

### Build para produção

```bash
npm run build
```
Os arquivos finais ficam na pasta `dist/` — basta enviar para qualquer hospedagem.

---

## 🎨 Seções do Site

| Seção | Descrição |
|---|---|
| **Hero** | Apresentação principal com estatísticas e CTAs |
| **Sobre Nós** | História, diferenciais e destaques do buffet |
| **Serviços** | Cards para Casamentos, Aniversários, Corporativo e mais |
| **Cardápio** | 5 categorias com abas interativas |
| **Depoimentos** | Avaliações de clientes reais |
| **CTA Banner** | Chamada direta para WhatsApp |
| **Contato** | Formulário que abre o WhatsApp automaticamente |

---

## 🔍 SEO Incluído

- Meta tags otimizadas para Google
- Schema.org (JSON-LD) para busca local
- Open Graph para redes sociais
- Palavras-chave para Praia Grande e Baixada Santista
- Canonical URL configurada

---

## ✏️ Personalizações necessárias

Antes de publicar, altere no código:

1. **Nome do buffet** — trocar `Sabor & Arte` pelo nome real
2. **Telefone** — substituir `5513999999999` pelo número real
3. **E-mail** — atualizar em `Contact.jsx`
4. **CNPJ** — atualizar no `Footer.jsx`
5. **Fotos** — substituir os placeholders por imagens reais em `About.jsx`
6. **Redes sociais** — adicionar links reais em `Footer.jsx`
7. **URL canônica** — atualizar o domínio em `index.html`

---

## 📦 Scripts disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Pré-visualizar o build
npm run lint     # Verificar erros no código
```

---

## 📄 Licença

Projeto desenvolvido para uso comercial do **Buffet Sabor & Arte**.  
Praia Grande, SP — Baixada Santista.