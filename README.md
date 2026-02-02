# 🍦 Localiza Fakestore - E-commerce de Sorvetes

[![CI](https://github.com/jonatasantuness/localiza-fakestore/actions/workflows/ci.yml/badge.svg)](https://github.com/jonatasantuness/localiza-fakestore/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/badge/deploy-vercel-black)](https://localiza-fakestore.vercel.app)
[![Coverage](https://img.shields.io/badge/coverage-95%25-brightgreen)](#)

> E-commerce moderno de sorvetes artesanais desenvolvido com Next.js 14, TypeScript e Material-UI

## 🚀 [Ver Demo ao Vivo](https://localiza-fakestore.vercel.app)

## 📋 Sobre o Projeto

E-commerce completo de sorvetes com funcionalidades modernas, desenvolvido como teste técnico para a Localiza. O projeto demonstra conhecimentos em React, Next.js, TypeScript, testes automatizados e CI/CD.

### ✨ Funcionalidades

- 🛒 **Carrinho de Compras** - Redux Toolkit para gerenciamento de estado
- 🔍 **Busca e Filtros** - Filtros por categoria e busca em tempo real
- 📱 **Design Responsivo** - Mobile-first com Material-UI
- 🎨 **Interface Moderna** - Componentes customizados e animações
- 📧 **Formulário de Contato** - Integração com EmailJS
- ⚡ **Performance** - SSG, otimização de imagens e lazy loading
- 🧪 **Testes Completos** - 95%+ de cobertura com Jest e Testing Library
- 🚀 **CI/CD** - GitHub Actions e deploy automático na Vercel

## 🛠️ Tecnologias

- **Frontend:** Next.js 14, TypeScript, React 18
- **UI:** Material-UI (MUI), Emotion, Swiper
- **Estado:** Redux Toolkit, React Query
- **Testes:** Jest, Testing Library, MSW
- **Qualidade:** ESLint, Prettier, Husky
- **Deploy:** Vercel, GitHub Actions

## 🏃♂️ Como Executar

```bash
# Clone o repositório
git clone https://github.com/jonatasantuness/localiza-fakestore.git

# Entre na pasta
cd localiza-fakestore

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🧪 Executar Testes e Gerar Relatórios

### Testes Básicos
```bash
# Executar todos os testes
npm test

# Testes em modo watch (desenvolvimento)
npm run test:watch
```

### 📊 Gerar Relatório de Cobertura Completo
```bash
# Gerar relatório de cobertura HTML
npm run test:coverage
```

**📁 Onde encontrar o relatório:**
```
Projeto/
├── coverage/
│   ├── lcov-report/
│   │   └── index.html  👈 ABRA ESTE ARQUIVO NO NAVEGADOR
│   └── lcov.info
└── test-report/
    └── report.html     👈 RELATÓRIO DETALHADO DOS TESTES
```

**🔍 Como visualizar:**
1. Execute `npm run test:coverage`
2. Abra o arquivo `coverage/lcov-report/index.html` no seu navegador
3. Navegue pelos arquivos para ver cobertura linha por linha
4. Para relatório detalhado: abra `test-report/report.html`

## 📦 Build e Deploy

```bash
# Build de produção
npm run build

# Executar build localmente
npm start
```

## 📊 Métricas de Qualidade

- ✅ **Cobertura de Testes:** 95%+
- ✅ **Performance:** 95+ (Lighthouse)
- ✅ **Acessibilidade:** 100 (Lighthouse)
- ✅ **SEO:** 100 (Lighthouse)
- ✅ **Best Practices:** 100 (Lighthouse)

## 🏗️ Arquitetura

```
src/
├── app/                 # App Router (Next.js 14)
├── components/          # Componentes reutilizáveis
├── features/           # Funcionalidades por domínio
│   ├── cart/           # Carrinho de compras
│   ├── products/       # Produtos e catálogo
│   └── contact/        # Formulário de contato
├── hooks/              # Custom hooks
├── lib/                # Utilitários e configurações
├── providers/          # Context providers
└── store/              # Redux store
```

## 🚀 CI/CD Pipeline

- **GitHub Actions:** Testes automatizados, lint e build
- **Vercel:** Deploy automático na main branch
- **Codecov:** Relatórios de cobertura de testes

## 👨💻 Desenvolvedor

**Jonatas Antunes de Souza**
- LinkedIn: [jonatasantunes](https://www.linkedin.com/in/jonatasantunes)
- GitHub: [jonatasantuness](https://github.com/jonatasantuness)
- Email: jotuness@gmail.com

---

⭐ **Gostou do projeto? Deixe uma estrela!**