# Cantai — Site de Download

Site oficial do app **Cantai** para distribuição do APK.

## Estrutura

```
cantai-site/
├── index.html      # Site principal
├── version.json    # Versão atual do app
├── cantai.apk      # APK para download (você coloca aqui)
└── README.md
```

## Como atualizar o app

1. Gere o novo APK pelo EAS:
   ```bash
   eas build --platform android --profile preview
   ```

2. Baixe o APK gerado e renomeie para `cantai.apk`

3. Substitua o arquivo `cantai.apk` no repositório

4. Atualize o `version.json`:
   ```json
   {
     "version": "1.0.1",
     "versionCode": 2,
     "releaseDate": "2026-05-10",
     "downloadUrl": "https://cantai-app.vercel.app/cantai.apk",
     "changelog": "Descrição do que mudou nesta versão"
   }
   ```

5. Faça commit e push — o Vercel atualiza automaticamente

6. Na próxima vez que os usuários abrirem o app, receberão o alerta de atualização.

## Deploy no Vercel

1. Suba este repositório no GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Deploy automático — sem configuração necessária
