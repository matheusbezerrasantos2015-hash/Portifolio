/**
 * Formulário de contato com Netlify Forms (envio sem recarregar a página).
 * Sem JavaScript, o formulário ainda funciona: o navegador envia o POST
 * normalmente e o Netlify redireciona para /obrigado.html.
 */
(function () {
  "use strict";

  const form = document.querySelector('form[name="contato"]');
  if (!form) return;

  const loading = form.querySelector('.loading');
  const errorBox = form.querySelector('.error-message');
  const sentBox = form.querySelector('.sent-message');
  const button = form.querySelector('button[type="submit"]');

  function show(el) { [loading, errorBox, sentBox].forEach(b => b.classList.remove('d-block')); if (el) el.classList.add('d-block'); }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    show(loading);
    button.disabled = true;

    const body = new URLSearchParams(new FormData(form)).toString();

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body
    })
      .then(function (response) {
        if (!response.ok) throw new Error('Status ' + response.status);
        form.reset();
        show(sentBox);
      })
      .catch(function () {
        errorBox.textContent = 'Não foi possível enviar agora. Tente de novo ou escreva para matheusbezerra7gbs@gmail.com.';
        show(errorBox);
      })
      .finally(function () { button.disabled = false; });
  });
})();
