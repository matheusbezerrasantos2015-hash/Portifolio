# Portfólio de Matheus Bezerra

Portfólio de desenvolvimento de software com projetos, pesquisa acadêmica, formação, experiência industrial, currículos, certificações e contato. O layout parte de um template da BootstrapMade e usa HTML, CSS, JavaScript, Bootstrap, Bootstrap Icons e Typed.js.

[Site publicado](https://portifoliomatheusgbs.netlify.app/)

## Executar localmente

Com Node.js 22 ou superior e Python 3, execute na raiz do repositório.

```console
node scripts/build.mjs
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Em Windows, use `py -3` se o Python estiver disponível pelo launcher. Com apenas Node.js, use `npx --yes http-server dist -a 127.0.0.1 -p 8000 -c-1`. O servidor gratuito é baixado na primeira execução.

Abra [o portfólio local](http://127.0.0.1:8000/) e [a página de agradecimento](http://127.0.0.1:8000/obrigado/). O processamento de mensagens depende do Netlify Forms. Durante testes locais, intercepte o POST no navegador para simular sucesso e erro.

## Manutenção

- Edite os textos em português no HTML. Mantenha as chaves `data-i18n` e `data-i18n-<atributo>` e atualize a entrada correspondente em `assets/js/i18n-en.js`. Para textos com marcação inline, a tradução é um array na ordem dos nós de texto. Adicione chaves para conteúdo novo e preserve nomes próprios e termos oficiais.
- Execute `node scripts/check-i18n.mjs` para verificar chaves ausentes, entradas sem uso, valores iguais ao original e quantidade de segmentos. O build executa a mesma verificação e copia o site estático para `dist/`.
- As URLs `?lang=pt` e `?lang=en` têm precedência sobre a preferência salva. Sem parâmetro reconhecido ou preferência salva, o site começa em português. O inglês e seus metadados são aplicados no navegador. A URL canônica aponta para a página principal, cujo HTML e metadados de origem estão em PT-BR. Uma indexação independente em inglês exigiria uma página HTML EN-US com URL própria, metadados estáticos e `hreflang` recíproco.
- O tema inicial acompanha a preferência do sistema até a escolha manual. O script de tema é executado no cabeçalho das duas páginas. As preferências usam armazenamento local quando disponível.
- A versão `?v=port-r01` separa os recursos alterados dos URLs antigos com cache imutável. Os recursos com nomes fixos podem ser armazenados e devem revalidar antes do reúso. Reserve cache imutável para arquivos com hash de conteúdo no nome.
- Os favicons ficam na raiz e em `assets/img/`. Os PNGs de 16 e 32 px usam um enquadramento mais fechado do avatar. A capa Open Graph usa a fotografia profissional.
- As folhas `bootstrap-portfolio.min.css` e `bootstrap-icons-portfolio.css` são variantes reduzidas das bibliotecas preservadas em `assets/vendor/`. Se adicionar uma classe dessas bibliotecas, inclua a regra correspondente na variante ou gere novamente com PurgeCSS sobre os dois HTMLs, o CSS e os scripts do site.

## Homologar e publicar no Netlify

1. Registre o ID do deploy de produção atual no painel **Deploys** para eventual rollback.
2. Após autorização de publicação externa, envie a branch e abra uma PR para gerar um **Deploy Preview**. Confira o comando `node scripts/build.mjs` e o diretório `dist` na configuração do build. [Configuração de build](https://docs.netlify.com/build/configure-builds/overview/) · [Tipos de deploy](https://docs.netlify.com/deploy/deploy-overview/)
3. No preview, verifique os cabeçalhos de `/`, `/obrigado/` e `/assets/js/main.js?v=port-r01` na aba Network ou com `curl -I`. Confirme a revalidação e teste um perfil que já tenha visitado a versão anterior. [Cabeçalhos no Netlify](https://docs.netlify.com/manage/routing/headers/)
4. Confira se **Forms → Form detection** está habilitado e se `contato` aparece no painel. Em ambiente autorizado, envie uma mensagem de homologação identificada. Confirme o recebimento, o sucesso com JavaScript e a rota de agradecimento do POST nativo. [Netlify Forms](https://docs.netlify.com/manage/forms/setup/)
5. Após aprovar o preview, integre a branch à branch de produção. Acompanhe o deploy e compare o domínio principal com o preview.

## Rollback

No painel **Deploys**, abra o deploy de produção anterior bem-sucedido e selecione **Publish Deploy**. Para manter o histórico alinhado, reverta o commit de implementação com `git revert <sha>` em uma PR. Com publicação automática, o próximo deploy da branch de produção pode substituir a versão restaurada. [Rollback no Netlify](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)

## Checklist pessoal

- [ ] Conferir apresentação profissional, datas, projetos, credenciais e os dois currículos.
- [ ] Alternar tema e idioma em desktop e celular. Recarregar para conferir as escolhas salvas.
- [ ] Abrir o menu mobile por toque e teclado. Conferir o foco, as âncoras e os filtros.
- [ ] Verificar favicon e capa de compartilhamento no preview.
- [ ] Validar cabeçalhos de cache e formulário no Netlify antes de autorizar a publicação de produção.
