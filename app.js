(() => {
  'use strict';

  const config = window.VOTACAO_CONFIG || {};

  const badgeEl = document.getElementById('badge');
  const tituloEl = document.getElementById('titulo');
  const subtituloEl = document.getElementById('subtitulo');
  const listaOpcoesEl = document.getElementById('lista-opcoes');
  const formEl = document.getElementById('form-votacao');
  const feedbackEl = document.getElementById('feedback');
  const btnEnviarEl = document.getElementById('btn-enviar');
  const btnTextEl = btnEnviarEl.querySelector('.btn-text');
  const telaConfirmacaoEl = document.getElementById('tela-confirmacao');
  const confirmacaoTituloEl = document.getElementById('confirmacao-titulo');
  const mensagemConfirmadaEl = document.getElementById('mensagem-confirmada');
  const btnNovamenteEl = document.getElementById('btn-novamente');

  let isSubmitting = false;

  function showFeedback(message) {
    feedbackEl.textContent = message;
    feedbackEl.hidden = false;
  }

  function clearFeedback() {
    feedbackEl.textContent = '';
    feedbackEl.hidden = true;
  }

  function setLoading(loading) {
    isSubmitting = loading;
    btnEnviarEl.classList.toggle('is-loading', loading);
    btnEnviarEl.disabled = loading || !getSelectedName();
    btnTextEl.textContent = loading
      ? 'Enviando...'
      : formatButtonLabel(getSelectedName());
  }

  function formatButtonLabel(nome) {
    return nome ? `Confirmar "${nome}"` : 'Confirmar voto';
  }

  function getSelectedName() {
    const selected = formEl.querySelector('input[name="voto"]:checked');
    return selected ? selected.value : '';
  }

  function renderHeader() {
    if (config.badge) {
      badgeEl.textContent = config.badge;
    } else {
      badgeEl.hidden = true;
    }

    if (config.titulo) {
      tituloEl.textContent = config.titulo;
      document.title = config.titulo;
    }

    if (config.subtitulo) {
      subtituloEl.textContent = config.subtitulo;
    }
  }

  function renderOptions() {
    const opcoes = Array.isArray(config.opcoes) ? config.opcoes : [];
    listaOpcoesEl.textContent = '';

    if (opcoes.length === 0) {
      showFeedback('Nenhuma opção de voto configurada em config.js.');
      return;
    }

    const fragment = document.createDocumentFragment();

    opcoes.forEach((nome, index) => {
      const label = document.createElement('label');
      label.className = 'option-card';
      label.htmlFor = `opcao-${index}`;

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'voto';
      input.id = `opcao-${index}`;
      input.value = String(nome);
      input.className = 'option-radio';

      const indicator = document.createElement('span');
      indicator.className = 'option-indicator';
      indicator.setAttribute('aria-hidden', 'true');

      const textSpan = document.createElement('span');
      textSpan.className = 'option-label';
      textSpan.textContent = String(nome);

      label.appendChild(input);
      label.appendChild(indicator);
      label.appendChild(textSpan);
      fragment.appendChild(label);
    });

    listaOpcoesEl.appendChild(fragment);
  }

  async function sendViaWeb3Forms(mensagem) {
    const accessKey = (config.web3formsAccessKey || '').trim();
    if (!accessKey || accessKey === 'SUA_CHAVE_WEB3FORMS_AQUI') {
      throw new Error(
        'Configure sua chave do Web3Forms em config.js (web3formsAccessKey) antes de enviar.'
      );
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: mensagem,
        from_name: config.titulo || 'Votação',
        message: mensagem,
        botcheck: '',
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch (_) {
      // Ignora erro de parse caso a resposta não seja JSON
    }

    if (!response.ok || data.success !== true) {
      throw new Error(
        data.message || 'Não foi possível enviar o voto pelo Web3Forms.'
      );
    }
  }

  async function sendViaFormSubmit(mensagem) {
    const email = (config.formsubmitEmail || '').trim();
    if (!email || email === 'seu-email@exemplo.com') {
      throw new Error(
        'Configure seu e-mail em config.js (formsubmitEmail) antes de enviar.'
      );
    }

    if (window.location.protocol === 'file:') {
      throw new Error(
        'O FormSubmit exige que a página esteja em HTTP/HTTPS (ex.: GitHub Pages ou servidor local).'
      );
    }

    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(email)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: mensagem,
        _captcha: 'false',
        _template: 'basic',
        Mensagem: mensagem,
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch (_) {
      // Ignora erro de parse caso a resposta não seja JSON
    }

    const okFlag = data.success === true || data.success === 'true';
    if (!response.ok || !okFlag) {
      throw new Error(
        data.message || 'Não foi possível enviar o voto pelo FormSubmit.'
      );
    }
  }

  async function sendVote(mensagem) {
    if (config.modoSimulacao === true) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.info('[Simulação] Mensagem que seria enviada:', mensagem);
      return;
    }

    const provider = (config.provider || 'web3forms').toLowerCase();
    if (provider === 'web3forms') {
      await sendViaWeb3Forms(mensagem);
      return;
    }

    if (provider === 'formsubmit') {
      await sendViaFormSubmit(mensagem);
      return;
    }

    throw new Error(`Provedor desconhecido em config.js: "${config.provider}".`);
  }

  function showConfirmation(mensagem) {
    mensagemConfirmadaEl.textContent = mensagem;
    formEl.hidden = true;
    telaConfirmacaoEl.hidden = false;
    confirmacaoTituloEl.focus();
  }

  function resetToForm() {
    formEl.reset();
    clearFeedback();
    btnEnviarEl.disabled = true;
    btnTextEl.textContent = 'Confirmar voto';
    telaConfirmacaoEl.hidden = true;
    formEl.hidden = false;
  }

  listaOpcoesEl.addEventListener('change', () => {
    clearFeedback();
    const nome = getSelectedName();
    btnEnviarEl.disabled = !nome || isSubmitting;
    if (!isSubmitting) {
      btnTextEl.textContent = formatButtonLabel(nome);
    }
  });

  formEl.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const botcheck = formEl.querySelector('input[name="botcheck"]');
    if (botcheck && botcheck.checked) {
      return;
    }

    const nomeSelecionado = getSelectedName();
    if (!nomeSelecionado) {
      showFeedback('Selecione uma opção antes de confirmar.');
      return;
    }

    clearFeedback();
    setLoading(true);

    const buildMessage =
      typeof config.mensagemTemplate === 'function'
        ? config.mensagemTemplate
        : (nome) => `${nome} confirmado.`;
    const mensagem = buildMessage(nomeSelecionado);

    try {
      await sendVote(mensagem);
      showConfirmation(mensagem);
    } catch (error) {
      showFeedback(
        error && error.message
          ? error.message
          : 'Erro ao enviar sua confirmação. Tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  });

  btnNovamenteEl.addEventListener('click', resetToForm);

  renderHeader();
  renderOptions();
})();
