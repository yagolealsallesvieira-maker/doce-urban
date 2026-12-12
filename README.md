# Doce Urban – site oficial

Site estático (HTML, CSS e JavaScript), sem build e sem dependências.

## Editar
Tudo o que muda fica em `config.js`:
- `whatsapp`: DDI+DDD+número, só dígitos (ex.: "5518999999999")
- `horarios`, `local`, `instagram`
- `produtos`: adicione, edite ou remova itens. `price` é um número (ex.: 12.5) ou `null`; `sizes` é uma lista como `[{n:"Pequeno",price:null}]`

Depoimentos e o texto "Sobre" estão em `index.html`. As fotos atuais são provisórias: troque por fotos oficiais.

## Publicar
Envie o conteúdo da pasta para qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages ou hospedagem comum), mantendo `index.html` na raiz.

Antes de publicar: preencha o WhatsApp em `config.js`.
