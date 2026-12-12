/* =========================================================================
   QUIZ.JS — Quiz de qualificação (100% no cliente)
   - 4 perguntas, telas de transição e 5 resultados personalizados
   - Nada é enviado, salvo ou armazenado: estado apenas em memória
   ========================================================================= */
(function () {
  'use strict';

  var state = { q1: null, q2: null, q3: [], q4: null };

  var SEQUENCIA = {
    intro: 'q1',
    q1: 't1',
    t1: 'q2',
    q2: 't2',
    t2: 'q3',
    q3: 't3',
    t3: 'q4',
    q4: 't4',
    t4: 'analisando',
    analisando: 'resultado'
  };

  var COPY = {
    t1: {
      recente: '🌱 Fico feliz em saber que você começou a guardar o sábado! O guia caminha com você desde o significado bíblico, sem exigir que você já saiba tudo.',
      anos: '📖 Fico feliz em saber que você já guarda o sábado há algum tempo! Preparei um material para organizar o que hoje ainda acontece no improviso.',
      nascenca: '🙏 Que alegria saber que o sábado faz parte da sua história desde criança! Este guia não é para aprender o que é o sábado — é para viver esse dia com mais intenção.',
      aprendendo: '😊 Sem problemas! O guia é feito a partir da Bíblia e começa pelo começo: você não precisa saber tudo para dar o primeiro passo.'
    },
    t2: {
      criancas: '👨‍👩‍👧‍👦 Perfeito! Vamos olhar para o culto familiar com as crianças — com leitura, oração e participação delas.',
      casal: '💛 Sem problemas! Culto a dois também é culto familiar. As seções sobre crianças podem ser adaptadas.',
      sozinho: '🌿 Sem problemas! A preparação do coração e do lar serve para adultos e para quem vive sozinho.',
      visitantes: '🏡 Que bonito! O guia traz ideias simples de leitura e conversa para quando a casa recebe parentes e amigos.'
    },
    t3: {
      correria: '⏰ Entendo: a sexta chega cheia. O guia ajuda a antecipar o que hoje fica para última hora — sem prometer que a semana fica leve.',
      telas: '📵 Boa decisão querer olhar para isso. O guia ajuda a decidir antes como usar as telas, em vez de improvisar no meio do sábado.',
      culto: '📖 Fico feliz em saber que você quer tornar esse momento mais intencional. Há um roteiro simples de leitura, oração e participação.',
      seculares: '🌅 Faz sentido. O guia olha também para o que fica de fora do dia, para que o sábado não seja invadido pela semana.'
    },
    t3Ordem: ['correria', 'telas', 'culto', 'seculares'],
    t4: {
      passo: '🙏 Perfeito! O guia transforma princípios bíblicos em preparação concreta para a sexta e para o pôr do sol.',
      pdf: '✅ Sim: é um guia digital em PDF, para ler e imprimir — não é vídeo nem curso.',
      criancas: '👧 Perfeito! Você vai encontrar sugestões para envolver as crianças — e, se um dia não estiverem em casa, essas seções podem ser adaptadas.',
      extras: '🎁 Os materiais extras vêm junto com o seu acesso, também em PDF. A seção da oferta mostra cada um deles.'
    },
    q3Nomes: {
      correria: 'correria na sexta-feira',
      telas: 'celular e notificações',
      culto: 'culto familiar sem roteiro',
      seculares: 'assuntos seculares ocupando o dia'
    },
    resultados: {
      'familia-criancas': {
        headline: 'O sábado pode ser a lição mais bonita que as crianças aprendem.',
        texto: 'Quando os pequenos participam do culto de recepção, o dia deixa de ser só uma regra e vira memória em família. O guia traz leituras breves, orações e ideias simples para envolvê-los na preparação da sexta e no pôr do sol.',
        cta: 'Quero preparar minha família'
      },
      iniciante: {
        headline: 'Você não precisa saber tudo para começar a guardar o sábado com propósito.',
        texto: 'O guia começa pelo significado bíblico do sábado e caminha com você passo a passo: preparar o coração, organizar a sexta e receber o dia ao pôr do sol. Sem pressupostos, sem exigência de experiência.',
        cta: 'Quero viver o sábado com propósito'
      },
      'longa-data': {
        headline: 'Você já guarda o sábado — agora pode vivê-lo com mais intenção.',
        texto: 'Este não é um material para aprender o que é o sábado. É um roteiro para organizar a sexta-feira, tornar o culto familiar menos improvisado e cuidar dos momentos que hoje passam despercebidos.',
        cta: 'Quero viver o sábado com propósito'
      },
      rotina: {
        headline: 'O sábado começa antes do pôr do sol — e a sexta pode ser sua aliada.',
        texto: 'Não vamos prometer que a semana fica leve. Mas antecipar tarefas, refeições e o momento de recepção ajuda a chegar ao pôr do sol com mais paz e menos correria.',
        cta: 'Quero preparar minha família'
      },
      'sem-criancas': {
        headline: 'O culto familiar começa com quem está em casa — mesmo que seja só você.',
        texto: 'Famílias, casais e pessoas que vivem sozinhas também podem preparar o coração e o lar. As seções sobre ensinar as crianças podem ser adaptadas à sua realidade.',
        cta: 'Quero viver o sábado com propósito'
      }
    }
  };

  var reduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function porId(id) {
    return document.getElementById(id);
  }

  function marcarOpcoes(name) {
    document.querySelectorAll('.quiz input[name="' + name + '"]').forEach(function (input) {
      var label = input.closest('.quiz__opcao');
      if (label) label.classList.toggle('is-checked', input.checked);
    });
  }

  function sincronizarQ3() {
    state.q3 = [];
    document.querySelectorAll('.quiz input[name="q3"]:checked').forEach(function (input) {
      state.q3.push(input.value);
    });
    marcarOpcoes('q3');
  }

  function validar(origem) {
    var ok = true;
    if (origem === 'q1') ok = !!state.q1;
    else if (origem === 'q2') ok = !!state.q2;
    else if (origem === 'q3') ok = state.q3.length > 0;
    else if (origem === 'q4') ok = !!state.q4;

    if (!ok) {
      var primeiro = document.querySelector('.quiz__step[data-step="' + origem + '"] input');
      if (primeiro && primeiro.focus) primeiro.focus();
    }
    return ok;
  }

  function preencherTransicao(id) {
    var alvo = document.querySelector('.quiz__step[data-step="' + id + '"] [data-transition]');
    if (!alvo) return;

    var texto;
    if (id === 't3') {
      texto = COPY.t3Ordem
        .filter(function (chave) { return state.q3.indexOf(chave) !== -1; })
        .map(function (chave) { return COPY.t3[chave]; })
        .join(' ');
    } else {
      var chave = id === 't1' ? state.q1 : id === 't2' ? state.q2 : state.q4;
      texto = COPY[id] && chave ? COPY[id][chave] : '';
    }
    alvo.textContent = texto || '';
  }

  function perfil() {
    var resultado;

    if (state.q1 === 'recente' || state.q1 === 'aprendendo') {
      resultado = 'iniciante';
    } else if (state.q2 === 'criancas' || state.q4 === 'criancas') {
      resultado = 'familia-criancas';
    } else if (state.q3.indexOf('correria') !== -1) {
      resultado = 'rotina';
    } else {
      resultado = 'longa-data';
    }

    /* Regra final: sem-criancas sobrescreve quando o lar é de casal ou de uma pessoa só. */
    if (state.q2 === 'casal' || state.q2 === 'sozinho') {
      resultado = 'sem-criancas';
    }

    return resultado;
  }

  function listaQ3() {
    var nomes = COPY.t3Ordem
      .filter(function (chave) { return state.q3.indexOf(chave) !== -1; })
      .map(function (chave) { return COPY.q3Nomes[chave]; });
    if (nomes.length < 2) return nomes[0] || '';
    return nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1];
  }

  function preencherResultado() {
    var dados = COPY.resultados[perfil()];
    if (!dados) return;

    var texto = dados.texto;
    if (state.q3.length > 1) {
      texto += ' Como você também marcou ' + listaQ3() +
        ', o guia traz orientações para combinar o uso de telas antes do sábado começar.';
    }

    porId('result-headline').textContent = dados.headline;
    porId('result-texto').textContent = texto;
    porId('result-cta').textContent = dados.cta;
  }

  function atualizarProgresso(id) {
    var ordem = ['q1', 'q2', 'q3', 'q4'];
    var indice = ordem.indexOf(id);
    var caixa = porId('quiz-progress');
    if (!caixa) return;

    caixa.hidden = indice === -1;
    if (indice === -1) return;

    porId('quiz-progress-label').textContent = 'Pergunta ' + (indice + 1) + ' de 4';
    porId('quiz-progress-fill').style.width = ((indice + 1) * 25) + '%';
    porId('quiz-progress-bar').setAttribute('aria-valuenow', String(indice + 1));
  }

  function rolarPara(el) {
    var rect = el.getBoundingClientRect();
    var header = document.querySelector('.site-header');
    var offset = (header ? header.offsetHeight : 0) + 18;
    if (rect.top < offset || rect.top > window.innerHeight - 60) {
      window.scrollTo({
        top: window.pageYOffset + rect.top - offset,
        behavior: reduzido ? 'auto' : 'smooth'
      });
    }
  }

  function irPara(id) {
    var alvo = null;

    document.querySelectorAll('.quiz__step').forEach(function (step) {
      var visivel = step.getAttribute('data-step') === id;
      step.hidden = !visivel;
      if (visivel) alvo = step;
    });
    if (!alvo) return;

    atualizarProgresso(id);
    if (alvo.focus) alvo.focus({ preventScroll: true });
    rolarPara(alvo);
  }

  function pintarAnalise(valor) {
    var fill = porId('quiz-analyzing-fill');
    var pct = porId('quiz-analyzing-pct');
    var barra = porId('quiz-analyzing-bar');
    if (fill) fill.style.width = valor + '%';
    if (pct) pct.textContent = valor + '%';
    if (barra) barra.setAttribute('aria-valuenow', String(valor));
  }

  function animarAnalise(done) {
    var inicio = null;
    var duracao = 1500;
    pintarAnalise(0);

    function quadro(ts) {
      if (inicio === null) inicio = ts;
      var razao = Math.min((ts - inicio) / duracao, 1);
      pintarAnalise(Math.round(razao * 100));
      if (razao < 1) {
        requestAnimationFrame(quadro);
      } else {
        setTimeout(done, 240);
      }
    }
    requestAnimationFrame(quadro);
  }

  function proximo() {
    var atual = document.querySelector('.quiz__step:not([hidden])');
    if (!atual) return;

    var origem = atual.getAttribute('data-step');
    var destino = SEQUENCIA[origem];
    if (!destino || !validar(origem)) return;

    if (destino === 'analisando') {
      preencherResultado();
      irPara('analisando');
      animarAnalise(function () { irPara('resultado'); });
    } else {
      preencherTransicao(destino);
      irPara(destino);
    }
  }

  function reset() {
    state.q1 = null;
    state.q2 = null;
    state.q3 = [];
    state.q4 = null;

    document.querySelectorAll('.quiz input').forEach(function (input) {
      input.checked = false;
    });
    ['q1', 'q2', 'q3', 'q4'].forEach(marcarOpcoes);
    pintarAnalise(0);
    irPara('intro');
  }

  function init() {
    var secao = porId('quiz');
    if (!secao) return;

    ['q1', 'q2', 'q4'].forEach(function (name) {
      document.querySelectorAll('.quiz input[name="' + name + '"]').forEach(function (input) {
        input.addEventListener('change', function () {
          if (!input.checked) return;
          state[name] = input.value;
          marcarOpcoes(name);
        });
      });
    });

    document.querySelectorAll('.quiz input[name="q3"]').forEach(function (input) {
      input.addEventListener('change', sincronizarQ3);
    });

    document.querySelectorAll('.quiz [data-next]').forEach(function (btn) {
      btn.addEventListener('click', proximo);
    });

    document.querySelectorAll('.quiz [data-restart]').forEach(function (btn) {
      btn.addEventListener('click', reset);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
