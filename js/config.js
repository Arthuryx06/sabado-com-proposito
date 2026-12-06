/* =========================================================================
   CONFIGURAÇÃO CENTRALIZADA DO SITE
   -------------------------------------------------------------------------
   Altere aqui preço, parcelas, link de checkout e dados de contato.
   Nenhuma chave secreta deve ser colocada neste arquivo (é público).
   O checkout da Cakto é acessado apenas por uma URL pública.
   ========================================================================= */
(function () {
  'use strict';

  var SITE_CONFIG = {
    brand: {
      name: 'O Sábado com Propósito',
      tagline: 'Mais do que um dia de descanso, um encontro com Deus!'
    },

    product: {
      name: 'O Sábado com Propósito',
      format: 'Guia digital + materiais extras',
      delivery: 'Acesso imediato após a compra'
    },

    /* ------------------------------------------------------------------
       PREÇO E OFERTA
       price       -> preço atual (número, em reais): 19.90 (12x de R$ 1,66)
       compareAt   -> preço "de" (riscado)
       installments-> número de parcelas exibidas
       ------------------------------------------------------------------ */
    pricing: {
      currency: 'BRL',
      price: 19.90,
      compareAt: 97.00,
      installments: 12,
      showInstallments: true
    },

    /* ------------------------------------------------------------------
       CHECKOUT CAKTO
       URL real do checkout já configurada. Se a Cakto gerar um novo link,
       atualize apenas a chave url abaixo; as demais permanecem inalteradas.
       ------------------------------------------------------------------ */
    checkout: {
      provider: 'cakto',
      url: 'https://pay.cakto.com.br/3ebwsym_1409210',
      openInNewTab: true
    },

    contact: {
      email: 'contato@osabadocomproposito.com.br',
      whatsapp: ''
    },

    links: {
      privacy: 'politica-de-privacidade.html',
      terms: 'termos-de-uso.html'
    }
  };

  window.SITE_CONFIG = SITE_CONFIG;
})();
