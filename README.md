# Portfólio de Matheus Bezerra

Site: https://portifoliomatheusgbs.netlify.app

Meu portfólio pessoal. Reúne meus projetos, certificações, publicação acadêmica e formas de contato.

Sou estudante de Desenvolvimento de Software Multiplataforma (DSM) na FATEC Porto Ferreira e pesquisador acadêmico, com foco em Engenharia de Software, FinOps, Cibersegurança e IA aplicada.

## O que tem no site

- Sobre mim, pesquisa e áreas em estudo
- Stack técnica
- Projetos, com capa, descrição e links
- Publicação acadêmica
- Certificações, com link para cada credencial
- Formulário de contato

## Tecnologias

- HTML5, CSS3 e JavaScript
- Bootstrap 5 e Bootstrap Icons
- AOS, Isotope, Typed.js e PureCounter
- Netlify (hospedagem e formulário de contato)

O layout parte de um template da BootstrapMade, que adaptei com meu conteúdo e meus ajustes.

## Estrutura

```
.
├── index.html
├── obrigado.html        página exibida após enviar o formulário
├── netlify.toml
└── assets
    ├── css
    ├── js
    ├── img              fotos, capas dos projetos e badges
    ├── vendor           bibliotecas
    └── Curriculo.pdf
```

## Como rodar localmente

Não precisa instalar nada. Abra o `index.html` no navegador, ou sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

Depois acesse http://localhost:8000.

## Publicação

O site é publicado no Netlify a partir deste repositório. Cada push na branch principal gera um novo deploy.

O formulário de contato usa o Netlify Forms. As mensagens aparecem no painel do Netlify, em **Forms**, e podem ser enviadas por e-mail em **Form notifications**.

## Contato

- LinkedIn: https://www.linkedin.com/in/matheus-bezerra
- GitHub: https://github.com/matheusbezerrasantos2015-hash
- E-mail: matheusbezerra7gbs@gmail.com
