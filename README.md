# Cantai — site oficial

Site estático do app **Cantai — Bíblia & Hinários**, publicado na Vercel a partir da branch `main`.

| Arquivo             | Conteúdo                                                        |
| ------------------- | --------------------------------------------------------------- |
| `index.html`        | Página inicial: recursos, telas, privacidade e perguntas        |
| `privacidade.html`  | Política de Privacidade (link usado no app e na Google Play)    |
| `assets/site.css`   | Estilos compartilhados (verde floresta + dourado, Lora + DM Sans) |
| `assets/telas/`     | Capturas do app (WebP, 600 px de largura)                       |
| `assets/`           | Ícones, favicon e imagem de compartilhamento (`og-cantai.png`)  |
| `version.json`      | Mantido só para compatibilidade com APKs antigos (1.0.x)        |
| `fotos/AAAA-Wnn.json` | Fotos da semana do Versículo do Dia (gerado automaticamente)  |
| `api/foto-usada.js` | Função da Vercel que registra no Unsplash o uso de uma foto     |

## Quando o app for publicado na Google Play

Em `index.html`, troque o atributo do `<body>`:

```html
<body data-play="em-breve">   →   <body data-play="publicado">
```

Os botões passam a abrir `https://play.google.com/store/apps/details?id=app.cantai.bible`.

## Ao lançar uma nova versão do app

1. Atualize a versão no selo do topo de `index.html` ("Versão 1.2 · Android").
2. Se o funcionamento do app mudar algo de privacidade (novas permissões, serviços ou dados),
   atualize `privacidade.html` **antes** de publicar e troque a data de "Última atualização".
3. Substitua as capturas em `assets/telas/` quando o visual mudar.

## Fotos da semana do Versículo do Dia

O app não chama a API do Unsplash: ele baixa `/fotos/AAAA-Wnn.json` (semana ISO, de segunda
a domingo), com 7 fotos, uma por dia, e guarda as fotos no aparelho. Assim são só 7 chamadas
à API por semana para todos os usuários, e a chave nunca vai para o app.

- A rotina `.github/workflows/fotos-da-semana.yml` roda toda quarta e gera a semana atual e as
  2 seguintes (`scripts/fotos-da-semana.mjs`). Também dá para rodar em
  **Actions → Fotos da semana → Run workflow**.
- Para trocar uma foto de que você não gostou, edite o JSON da semana ou apague o arquivo
  e rode a rotina de novo.
- A chave do Unsplash fica em dois lugares: no secret `UNSPLASH_ACCESS_KEY` do repositório
  (GitHub → Settings → Secrets and variables → Actions) e na variável de ambiente
  `UNSPLASH_ACCESS_KEY` do projeto na Vercel, usada por `api/foto-usada.js`.

## Rodar localmente

```bash
python3 -m http.server 8000   # abra http://localhost:8000
```

Os caminhos são absolutos (`/assets/...`), então abra pelo servidor, não pelo arquivo.
