# 🕯️ CHEIRO CERTEIRO — Incensos Artesanais

Uma experiência sensorial imersiva e minimalista projetada para conectar pessoas ao aroma ideal para cada momento da vida. Desde 1988, transformando ambientes e estados de espírito através de incensos feitos à mão.

## ✨ A Experiência

O projeto vai além de um e-commerce tradicional. É uma jornada de descoberta:
- **Interface Atmosférica:** Design "Dark Luxury" com transições suaves e tipografia refinada.
- **Imersão Sonora:** Trilhas ambientais selecionadas para acompanhar a navegação.
- **Interatividade:** Simulação visual de queima de incenso com animação de fumaça procedural.
- **Foco em Mobile:** Interface otimizada para toque, leve e rápida.

## 🛠️ Tecnologias

- **React 18+ (TypeScript):** Robustez e tipagem estática.
- **Vite:** Build system ultra-rápido.
- **Tailwind CSS:** Estilização utilitária e performática.
- **Framer Motion:** Animações fluidas e estados de transição.
- **Web Audio API:** Gerenciamento de áudio imersivo no navegador.

## 📦 Estrutura do Projeto

```text
src/
├── components/          # Componentes modulares (Loading, Card, Logo, etc)
├── constants/           # Definições dos incensos e dados estáticos
├── locations/           # Dados de frete e estados do Brasil
├── App.tsx              # Orquestrador principal da experiência
└── index.css            # Estilos globais e animações customizadas
```

## 🚀 Como Rodar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/cheiro-certeiro.git
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## 📋 Resumo do PRD (Product Requirements Document)

### Visão do Produto
Transformar a compra de um produto físico (incenso) em uma jornada digital sensorial que prepare o estado de espírito do cliente antes mesmo do produto chegar.

### Requisitos Funcionais
- **Jornada de Preparação:** Tela de loading com mensagens de mindfulness para "limpar o paladar" digital.
- **Simulação de Produto:** Capacidade de "acender" virtualmente cada incenso para ver suas propriedades e animação de fumaça.
- **Checkout Híbrido:** Coleta de dados estruturada no app com finalização humana via WhatsApp (Conversational Commerce).
- **Gestão de Carrinho:** Adição/remoção de itens com cálculo de frete dinâmico por estado.

### Requisitos Não-Funcionais
- **Performance:** Carregamento inicial rápido (< 2s).
- **Offline-Ready:** Estrutura que permite navegação fluida mesmo em conexões instáveis.
- **Acessibilidade:** Contrastes altos e alvos de toque (touch targets) de no mínimo 44px.

## 🎨 Design System

### Moodboard
*Dark Luxury / Atmospheric / Minimalist.* O design evita o branco puro para reduzir o cansaço visual e foca em tons de âmbar que remetem ao fogo e à brasa.

### Paleta de Cores
- **Fundo:** `#000000` (Preto absoluto) e `Zinc-900` para profundidade.
- **Destaque:** `Amber-500` (`#f59e0b`) para estados ativos, botões de ação e brilho do incenso.
- **Sucesso:** `Green-500` para confirmações de cópia e finalização.

### Tipografia
- **UI & Corpo:** `Inter` (Sans-serif). Prioridade para pesos `Light (300)` em descrições e `Black (900)` em títulos para criar hierarquia dramática.
- **Tracking:** Uso de `tracking-[0.3em]` em labels para reforçar a estética premium/editorial.

### Componentes Principais
- **Cards:** Superfícies escuras com bordas sutis (`border-white/10`), cantos arredondados (`rounded-[2.5rem]`) e efeitos de hover que simulam profundidade.
- **Botões:** Estilo "Pill" (totalmente arredondados) com transições de escala ao tocar.
- **Animações:** Uso de `framer-motion` para transições de página e Keyframes CSS para a fumaça procedural.

## 💳 Fluxo de Checkout

O sistema utiliza um modelo de **Conversational Commerce**:
1. O usuário seleciona os incensos e define a entrega.
2. Escolhe entre PIX ou Dinheiro.
3. O pedido é formatado e enviado diretamente para o **WhatsApp** do artesão, garantindo um atendimento humano e personalizado.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

---
*O cheiro certeiro na hora certa, no lugar certo, com a pessoa certa.*
