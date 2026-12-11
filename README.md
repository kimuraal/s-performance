# Strava Perf

Painel dos seus pedais do Strava: dashboard com conquistas, comparação de dois pedais ou dois períodos (FC, zonas, velocidade, elevação, temperatura, potência, segmentos) e a lista de pedais com detalhe.

O app roda no Google Apps Script, com os dados no seu Google Drive e sem custo de servidor. Este repositório tem só a página de abertura (`index.html`, `manifest.webmanifest`, `sw.js` e ícones), publicada no GitHub Pages para abrir o app em tela cheia e instalar no celular. O código do app fica guardado fora daqui.

## 1. Instalar o app no Apps Script

1. Em **script.google.com**, crie um projeto (ou abra o "Strava Performance").
2. Cole o conteúdo de Codigo.gs, Index.html e appsscript.json nos arquivos com o mesmo nome. Para ver o appsscript.json: ⚙️ Configurações do projeto › marque "Mostrar arquivo de manifesto".
3. Em ⚙️ Configurações do projeto › **Propriedades do script**, crie:
   - `STRAVA_CLIENT_ID`: o Client ID do app no Strava (Meu aplicativo API)
   - `STRAVA_CLIENT_SECRET`: o Client Secret
   - `SENHA_APP`: a senha que você vai digitar para abrir o app
4. Rode **autorizarTudo** e aceite as permissões. Depois rode **instalar**.
5. **Implantar › Nova implantação › App da Web**: executar como **Eu** e acesso **Qualquer pessoa**. Copie o link que termina em `/exec`.
   - O acesso precisa ser "Qualquer pessoa" para o app abrir pela página do GitHub e pela tela inicial do celular. Os seus dados ficam protegidos pela `SENHA_APP`.
6. Abra o link /exec, entre com a senha e clique em **Conectar ao Strava**.

No app do Strava (Meu aplicativo API), o **domínio de retorno de chamada** deve ser exatamente `script.google.com`.

## 2. Publicar a página de abertura (GitHub Pages)

1. No GitHub, abra `index.html`, clique no lápis ✏️ e troque `COLE_AQUI_O_LINK` pelo link /exec. Salve com **Commit changes**.
2. **Settings › General › Danger Zone › Change visibility › Public**. O GitHub Pages gratuito só publica repositórios públicos. Nenhuma senha ou chave fica neste repositório: elas ficam nas Propriedades do script.
3. **Settings › Pages**: em "Branch", escolha `main` e a pasta `/ (root)` e clique em **Save**.
4. Em um ou dois minutos o endereço aparece no topo da página de Pages: `https://kimuraal.github.io/s-performance/`.

## 3. Instalar no celular

- **Android (Chrome):** abra o endereço do GitHub Pages › menu ⋮ › **Instalar aplicativo** (ou "Adicionar à tela inicial").
- **iPhone (Safari):** abra o endereço › botão Compartilhar › **Adicionar à Tela de Início**.

## Atualizar para uma versão nova

1. Cole os arquivos novos por cima dos antigos e salve.
2. Se a versão pedir permissão nova, rode **autorizarTudo** de novo.
3. **Implantar › Gerenciar implantações** › lápis ✏️ › Versão: **Nova versão** › Implantar. O link /exec continua o mesmo, então a página do GitHub não precisa mudar.

## Funções úteis no editor

| Função | Para que serve |
|---|---|
| `instalar` | Cria a pasta de dados no Drive e o gatilho de sincronização a cada 15 minutos |
| `autorizarTudo` | Pede todas as permissões do Google de uma vez |
| `sairDeTodosOsAparelhos` | Desconecta todos os aparelhos (use depois de trocar a `SENHA_APP`) |
| `desconectarStrava` | Apaga a conexão com o Strava (os dados no Drive ficam) |
