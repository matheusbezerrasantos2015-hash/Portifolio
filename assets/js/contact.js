/* Netlify Forms. A página de agradecimento atende também ao POST nativo. */
(() => {
  'use strict';

  const form = document.querySelector('form[name="contato"]');
  if (!form) return;

  const loading = form.querySelector('.loading');
  const errorBox = form.querySelector('.error-message');
  const sentBox = form.querySelector('.sent-message');
  const button = form.querySelector('button[type="submit"]');
  const fields = [...form.querySelectorAll('[required]')];
  let errorData;
  const t = (key, fallback) => window.PortfolioI18n?.t(key, fallback) ?? fallback;

  function show(box) {
    for (const message of [loading, errorBox, sentBox]) message.classList.toggle('d-block', message === box);
  }

  function renderError() {
    const subject = t('contact-email-subject', 'Contato pelo portfólio') + ' — ' + errorData.get('assunto');
    const body = errorData.get('message') + '\n\n' + errorData.get('name') + ' <' + errorData.get('email') + '>';
    const link = document.createElement('a');
    link.href = 'mailto:matheusbezerra7gbs@gmail.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    link.textContent = t('contact-email-link', 'Enviar por e-mail');
    errorBox.replaceChildren(t('contact-error', 'Não foi possível enviar agora. Você pode tentar de novo ou enviar a mensagem por e-mail:') + ' ', link);
  }

  function validate(field) {
    field.setCustomValidity('');
    if (field.validity.valueMissing) {
      field.setCustomValidity(t('contact-required', 'Preencha este campo.'));
    } else if (field.validity.typeMismatch) {
      field.setCustomValidity(t('contact-invalid-email', 'Informe um endereço de e-mail válido.'));
    }
  }

  for (const field of fields) {
    field.addEventListener('input', () => validate(field));
    field.addEventListener('invalid', () => validate(field));
  }
  document.addEventListener('portfolio:langchange', () => {
    for (const field of fields) validate(field);
    if (errorData) renderError();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    errorData = undefined;
    show(loading);
    button.disabled = true;

    const data = new FormData(form);
    // Netlify injeta form-name no HTML ao registrar o formulário.
    // Preencha também no POST JavaScript para manter o contrato explícito.
    data.set('form-name', form.getAttribute('name'));
    const endpoint = new URL(form.action);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data)
      });
      const result = new URL(response.url);
      if (!response.ok || result.origin !== endpoint.origin || result.pathname !== endpoint.pathname) {
        throw new Error('O endpoint de agradecimento não confirmou o envio.');
      }
      form.reset();
      show(sentBox);
    } catch {
      errorData = data;
      renderError();
      show(errorBox);
    } finally {
      button.disabled = false;
    }
  });
})();
