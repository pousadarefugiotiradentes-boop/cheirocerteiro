
# Matriz de Qualidade e QA Checklist — CHEIRO CERTEIRO

Este checklist deve ser validado antes de cada release para garantir a integridade da experiência.

---

## 1. Integridade Sensorial (Áudio & Performance)
- [ ] **Isolamento de Render:** O loading roda liso sem "stuttering"? (Check CPU usage).
- [ ] **Crossfade Engine:** Transição suave entre `MAIN` e `AUX` sem "cliques" audíveis.
- [ ] **Memoização:** A alteração de quantidade em um card não causa re-render nos outros 11 cards?
- [ ] **Demand Loading:** A rede (Network tab) só carrega os dados de cidades ao chegar nas telas de entrega?

---

## 2. Validação Cirúrgica (Checkout)
- [ ] **EM MÃOS:** Ao selecionar esta opção, o sistema solicita **apenas** Nome, Email, Telefone e CEP?
- [ ] **CORREIO:** Ao selecionar esta opção, o sistema solicita Endereço Completo e Documento (CPF/CNPJ)?
- [ ] **VALIDEZ DE CAMPOS:**
    - [ ] **Nome:** Bloqueia se houver apenas uma palavra?
    - [ ] **E-mail:** Valida formato `@` e extensões `.com` / `.br`?
    - [ ] **Telefone:** Mínimo de 10 dígitos?
    - [ ] **CEP:** Exatamente 8 dígitos numéricos?
- [ ] **Popup de Erro:** O popup orientador aparece com a mensagem correta ao clicar em "Finalizar" com dados inválidos?

---

## 3. Lógica Comercial
- [ ] **Preços Progressivos:**
    - 1 un = R$ 5,00
    - 2 un = R$ 9,00
    - 3 un = R$ 12,00
    - 4 un = R$ 15,00
    - 5 un = R$ 15,00 (Grátis aplicado).
- [ ] **Popup de Presente:** Surge apenas na 4ª unidade e uma única vez por sessão?

---

## 4. Responsividade & UI
- [ ] **Layout Shift:** O typewriter ou os cards causam pulos na tela durante a carga?
- [ ] **Mobile Touch:** Botões de `+` e `-` possuem área de toque generosa?
- [ ] **Dark Mode:** Contraste AA em todos os textos de ajuda e placeholders.

---

## 5. Handshake Final
- [ ] **WhatsApp Payload:** O texto enviado contém: Itens, Dados de Envio/Entrega, CEP e Valor Total formatado?
