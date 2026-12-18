# 🏢 PREVTEC — Landing Page & Simulador de Auxílio-Acidente (B94)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Landing page institucional e interativa desenvolvida para a **PREVTEC**, focada na captação e triagem 100% online de trabalhadores interessados no benefício **Auxílio-Acidente (B94)** do INSS.

---

## 🚀 Principais Funcionalidades

- **Quiz de Elegibilidade Interativo:** Triagem em 3 etapas com barra de progresso dinâmica que avalia os critérios principais (ocorrência de acidente, existência de sequela e vínculo CLT na época) e gera uma mensagem personalizada para o WhatsApp.
- **Calculadora de Retroativos (B94):**
  - 3 modalidades de cálculo: *Salário na Época (50%)*, *Salário de Benefício (50%)* e *Valor Mensal Conhecido (100%)*.
  - Botões de atalho para valores rápidos e períodos (1 a 5 anos).
  - Sincronização bidirecional entre o controle deslizante (*slider*), o campo numérico de meses e os seletores de datas (`DIB` e data final).
  - Trava automática de teto máximo em **60 meses (5 anos)**.
  - Memória de cálculo detalhada em tempo real, botão de **copiar resumo** e envio direto para o WhatsApp.
- **Sistema de Rodízio de Atendentes (Round-Robin com Peso):** Distribuição inteligente de leads entre múltiplos números de WhatsApp cadastrados em `CONFIG_SITE`, utilizando `localStorage` para manter o equilíbrio na fila de atendimento e suporte a pesos diferentes por colaborador.
- **Formulário de Contato com Máscara:** Validação nativa e formatação automática para números de telefone brasileiros `(00) 00000-0000`.
- **FAQ em Acordeão & Modais Legais:** Seção de perguntas frequentes com transições suaves e modais acessíveis (`Esc` para fechar) para *Termos de Uso* e *Política de Privacidade* (LGPD).
- **Design Responsivo (Mobile-First):** Barra de ação fixa no rodapé para dispositivos móveis e botão flutuante de WhatsApp no desktop.

---

## 📂 Estrutura de Arquivos

```text
/
├── index.html   # Estrutura semântica, SEO, Open Graph e seções da landing page
├── style.css    # Animações customizadas, transições do acordeão e estilo dos inputs/sliders
├── script.js    # Lógica do rodízio de WhatsApp, quiz, calculadora B94, FAQ e modais
└── README.md    # Documentação do projeto
