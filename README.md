# Hotsite de Votação (GitHub Pages)

Página estática simples (HTML/CSS/JS puro) para votação com seleção única de um nome e envio automático da mensagem `{nome} confirmado.` para o seu e-mail.

---

## 1. Editar nomes e textos

Abra o arquivo `config.js` e ajuste os campos dentro de `window.VOTACAO_CONFIG`:

- `badge`: selo exibido no topo do cartão.
- `titulo`: título principal da página.
- `subtitulo`: instrução exibida abaixo do título.
- `opcoes`: lista com os nomes disponíveis para escolha única.
- `mensagemTemplate`: formato da mensagem enviada (padrão: `` `${nome} confirmado.` ``).

---

## 2. Configurar o envio para o seu e-mail

### Opção A: Web3Forms (padrão recomendado)

O Web3Forms é gratuito para sites estáticos e evita que seu endereço de e-mail fique exposto no código público do GitHub.

1. Acesse [https://web3forms.com/](https://web3forms.com/).
2. Informe o seu e-mail no campo da página inicial e clique em **Create Access Key**.
3. Copie a chave (`Access Key`) enviada para o seu e-mail.
4. No arquivo `config.js`, substitua `'SUA_CHAVE_WEB3FORMS_AQUI'` pela sua chave:
   ```js
   provider: 'web3forms',
   web3formsAccessKey: 'sua-chave-aqui',
   ```

### Opção B: FormSubmit (alternativa sem cadastro)

Caso prefira não criar chave no Web3Forms:

1. No arquivo `config.js`, altere:
   ```js
   provider: 'formsubmit',
   formsubmitEmail: 'seu-email@exemplo.com',
   ```
2. Publique o site (o FormSubmit exige acesso via `http://` ou `https://`, não funciona via `file://`).
3. Faça um primeiro voto de teste e clique no link de ativação que o FormSubmit enviará para o seu e-mail.

---

## 3. Testar localmente sem enviar e-mails

Para visualizar o fluxo completo e a tela de confirmação sem disparar e-mails reais:

1. Em `config.js`, defina `modoSimulacao: true`.
2. Abra o `index.html` no navegador (ou use um servidor local).
3. Antes de publicar em produção, volte para `modoSimulacao: false`.

---

## 4. Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `votacao`).
2. Envie os arquivos `index.html`, `styles.css`, `config.js`, `app.js` (e opcionalmente este `README.md`) para a branch `main`.
3. No repositório, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Em alguns instantes o hotsite ficará disponível em `https://<seu-usuario>.github.io/<repositorio>/`.
