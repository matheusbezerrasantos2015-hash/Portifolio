/**
 * Formulário de contato com Netlify Forms (envio sem recarregar a página).
 * Sem JavaScript o formulário continua funcionando: o navegador envia o POST
 * normalmente e o Netlify redireciona para /obrigado/.
 * Se o envio falhar, a pessoa recebe um link de e-mail já preenchido,
 * para a mensagem nunca se perder.
 */
(function () {
  'use strict';

  var form = document.querySelector('form[name="contato"]');
  if (!form) return;

  var EMAIL = 'matheusbezerra7gbs@gmail.com';
  var loading = form.querySelector('.loading');
  var errorBox = form.querySelector('.error-message');
  var sentBox = form.querySelector('.sent-message');
  var button = form.querySelector('button[type="submit"]');

  function t(pt) {
    return (window.PortfolioI18n && window.PortfolioI18n.t) ? window.PortfolioI18n.t(pt) : pt;
  }

  function show(box) {
    [loading, errorBox, sentBox].forEach(function (b) { b.classList.remove('d-block'); });
    if (box) box.classList.add('d-block');
  }

  function mailtoLink() {
    var data = new FormData(form);
    var subject = t('Contato pelo portfólio');
    var body = (data.get('message') || '') + '\n\n' + (data.get('name') || '') + ' <' + (data.get('email') || '') + '>';
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function showError() {
    errorBox.textContent = t('Não foi possível enviar agora. Você pode tentar de novo ou enviar a mensagem por e-mail:') + ' ';
    var link = document.createElement('a');
    link.href = mailtoLink();
    link.textContent = t('Enviar por e-mail');
    errorBox.appendChild(link);
    show(errorBox);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    show(loading);
    button.disabled = true;

    var body = new URLSearchParams(new FormData(form)).toString();

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body,
      redirect: 'manual' // o Netlify responde com um redirecionamento; ele já indica sucesso
    })
      .then(function (response) {
        var ok = response.ok || response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400);
        if (!ok) throw new Error('Status ' + response.status);
        form.reset();
        show(sentBox);
      })
      .catch(function (err) {
        if (window.console) console.error('Falha ao enviar o formulário:', err);
        showError();
      })
      .then(function () { button.disabled = false; });
  });
})();
