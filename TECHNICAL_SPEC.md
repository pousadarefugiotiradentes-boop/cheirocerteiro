# Arquitetura Técnica: CHEIRO CERTEIRO

Este documento descreve a infraestrutura lógica e os motores de performance que sustentam a experiência de "Cheirosidade Aumentada".

---

## 1. Arquitetura de Performance (60fps Isolation)
Para evitar que a carga de sistema durante a `Intro` causasse lags visuais, implementamos o padrão de **Isolamento de Estado**:
*   **LoadingScreen Component:** Gere seu próprio estado de progresso. Isso garante que as atualizações de DOM (20x por segundo) fiquem restritas ao container de loading, sem tocar no Virtual DOM do grid principal.
*   **Card Memoization:** O uso de `React.memo` no `IncenseCard` com `useCallback` nas funções de incremento garante que o grid de 12 cards não sofra re-renders desnecessários quando o carrinho ou modais são manipulados.

---

## 2. Motores Sensoriais

### 2.1 Audio Crossfade Engine v2
O sistema manipula `HTMLAudioElement` via refs para evitar interrupções de render.
*   **Volume Smoothing:** As transições são lineares (0.05 steps a cada 100ms), criando um efeito de rampa sonora profissional.
*   **Dual-Track Sync:** Ambas as tracks são pré-carregadas (`preload="auto"`) e iniciadas simultaneamente, mudando apenas a mixagem de volume.

---

## 3. Estratégia de Dados & Geo
*   **Code Splitting Dinâmico:** A base de dados de cidades (`CITIES_BY_STATE`) é importada via `dynamic import()`. Isso reduz o bundle inicial em ~150KB, carregando apenas quando o usuário manifesta intenção real de finalizar a compra (Fase de Checkout).
*   **Validação em Camadas:** O motor de validação atua em dois níveis: visual (bordas vermelhas suaves nos inputs) e funcional (Popup orientador no trigger de finalização).

---

## 4. Algoritmo Comercial
A precificação é calculada via `useMemo` com as seguintes regras de negócio:
*   Preço base de R$ 5,00 com descontos agressivos por volume.
*   Gatilho de Unidade Gratuita na 4ª posição (Total R$ 15,00 para 4 ou 5 unidades).
*   Valor flat de R$ 3,00 por unidade acima de 5.

---

## 5. Integração WhatsApp
O payload é gerado dinamicamente via `encodeURIComponent`, garantindo compatibilidade total com caracteres especiais e quebras de linha no WhatsApp Desktop e Mobile.