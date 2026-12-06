/* =========================================================================
   MAIN.JS — Interações da página
   - Injeta preços a partir de js/config.js
   - Menu mobile, scroll suave, accordion do FAQ, revelações
   - Tratamento dos botões de checkout (Cakto)
   ========================================================================= */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------- Utilitários -------------------- */
  function formatBRL(value) {
    try {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: (cfg.pricing && cfg.pricing.currency) || 'BRL'
      }).format(value);
    } catch (e) {
      return 'R$ ' + Number(value).toFixed(2).replace('.', ',');
    }
  }

  function isCheckoutPlaceholder(url) {
    return !url || /SEU_LINK|SEU_CHECKOUT|EXEMPLO|PLACEHOLDER/i.test(url);
  }

  function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add('toast--show');
    });

    setTimeout(function () {
      toast.classList.remove('toast--show');
      setTimeout(function () { toast.remove(); }, 300);
    }, 5200);
  }

  /* -------------------- Injeção de preços -------------------- */
  function applyConfig() {
    var p = cfg.pricing || {};
    var price = Number(p.price);
    var compareAt = Number(p.compareAt);
    var installments = Number(p.installments) || 12;

    document.querySelectorAll('[data-price]').forEach(function (el) {
      el.textContent = formatBRL(price);
    });

    document.querySelectorAll('[data-compare]').forEach(function (el) {
      el.textContent = formatBRL(compareAt);
    });

    document.querySelectorAll('[data-installment]').forEach(function (el) {
      el.textContent = 'ou ' + installments + 'x de ' + formatBRL(price / installments);
    });

    document.querySelectorAll('[data-product-name]').forEach(function (el) {
      el.textContent = (cfg.product && cfg.product.name) || cfg.brand.name;
    });

    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    // Links legais
    var privacy = document.querySelectorAll('[data-link="privacy"]');
    var terms = document.querySelectorAll('[data-link="terms"]');
    if (cfg.links) {
      privacy.forEach(function (a) { a.setAttribute('href', cfg.links.privacy); });
      terms.forEach(function (a) { a.setAttribute('href', cfg.links.terms); });
    }
  }

  /* -------------------- Checkout -------------------- */
  function setupCheckout() {
    document.querySelectorAll('[data-checkout]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var checkout = cfg.checkout || {};
        var url = checkout.url;

        if (isCheckoutPlaceholder(url)) {
          showToast('Checkout ainda não configurado. Defina checkout.url em js/config.js.');
          return;
        }

        if (checkout.openInNewTab) {
          window.open(url, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = url;
        }
      });
    });
  }

  /* -------------------- Menu mobile -------------------- */
  function setupMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    function close() {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    }

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('nav-open', !open);
    });

    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    window.__closeMobileNav = close;
  }

  /* -------------------- Scroll suave com offset -------------------- */
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      if (a.hasAttribute('data-checkout')) return;
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (!href || href.length < 2) return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        var header = document.querySelector('.site-header');
        var offset = header ? header.offsetHeight + 12 : 0;
        var y = target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: y,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

        if (window.__closeMobileNav) window.__closeMobileNav();
      });
    });
  }

  /* -------------------- Header ao rolar -------------------- */
  function setupHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -------------------- FAQ accordion -------------------- */
  function setupFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var panel = item.querySelector('.faq-answer');
      if (!btn || !panel) return;

      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';

        items.forEach(function (other) {
          if (other === item) return;
          other.classList.remove('is-open');
          var oBtn = other.querySelector('.faq-question');
          var oPanel = other.querySelector('.faq-answer');
          if (oBtn) oBtn.setAttribute('aria-expanded', 'false');
          if (oPanel) oPanel.style.maxHeight = null;
        });

        btn.setAttribute('aria-expanded', String(!isOpen));
        item.classList.toggle('is-open', !isOpen);
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : null;
      });
    });

    // Abre o primeiro por padrão
    if (items.length) {
      var first = items[0];
      var fBtn = first.querySelector('.faq-question');
      var fPanel = first.querySelector('.faq-answer');
      if (fBtn && fPanel) {
        fBtn.setAttribute('aria-expanded', 'true');
        first.classList.add('is-open');
        fPanel.style.maxHeight = fPanel.scrollHeight + 'px';
      }
    }
  }

  /* -------------------- Revelação ao rolar -------------------- */
  function setupReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -20px 0px' });

    // Garante que tudo o que já está na tela no carregamento apareça,
    // mesmo que o observer não dispare (ex.: iframes, navegadores antigos).
    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  }

  /* -------------------- Botão voltar ao topo -------------------- */
  function setupBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* -------------------- Init -------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    applyConfig();
    setupCheckout();
    setupMobileNav();
    setupSmoothScroll();
    setupHeaderScroll();
    setupFaq();
    setupReveal();
    setupBackToTop();
  });
})();
