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

## Rodar localmente

```bash
python3 -m http.server 8000   # abra http://localhost:8000
```

Os caminhos são absolutos (`/assets/...`), então abra pelo servidor, não pelo arquivo.
