<h1 align="center">Tabloid</h1> <p align="center">Interface de upload de arquivos Excel para processamento e envio de códigos de acesso por e-mail 📧</p>

## Descrição 💡 <a name="descricao"></a>
Este é o frontend da aplicação tabloid-api, responsável por permitir que usuários enviem arquivos .xlsx contendo dados a serem processados. Após o envio, o backend processa os dados e dispara um e-mail com um código de acesso para os destinatários especificados no arquivo.
Esse código deverá ser utilizado no plugin do figma.

🔗 [Mais detalhes aqui](https://www.figma.com/design/nOXgnoZivlWGOkdqbB93yM/figma-test-api?node-id=0-1&p=f&t=0F1xOYHqpX6q6Lci-0)

Instalação 🛠️ <a name="instalacao"></a>

````bash
npm install
# ou
yarn
````

## Scripts 🚀 <a name="scripts"></a>
npm run dev – Inicia o servidor de desenvolvimento.

npm run build – Compila o projeto para produção.

npm run start – Inicia a aplicação em modo de produção.

npm run lint – Executa o linter para verificar problemas de código.

## Funcionalidades 🧩 <a name="funcionalidades"></a>
Upload de arquivos .xlsx com validação de formato.

Integração com o backend para envio e processamento do arquivo.

Planilha de exemplo para download.

Visualização detalhada de erros da panilha.

Disparo automático de códigos de acesso para o grupo de email marketing@marche.com.br.

Interface limpa e responsiva.

## Tecnologias 🧪 <a name="tecnologias"></a>
Next.js

React

Tailwind CSS

Fetch – para requisições HTTP

Zod – para pré-validação do arquivo

Husky - para validar o commit e corrigir erros antes do deploy

Como Usar 📂 <a name="como-usar"></a>
Acesse http://localhost:3000

Faça upload de um arquivo .xlsx válido

Acompanhe o feedback na tela sobre o status do envio

O grupo de e-mail receberá o código de acesso.

## Deploy 🔄 <a name="deploy"></a>
O deploy é feito automaticamente via GitHub Actions para o Google Cloud Platform (GCP), após a realização de um commit válido. O fluxo funciona da seguinte forma:

1. Adicione os arquivos alterados:
````bash
git add .
````

2. Realize o commit no terminal:
````bash
git commit -m "feat: added awesome feature"
````

O Husky será executado nesse momento, rodando validações e formatadores automáticos. Se houverem erros corrigíveis, eles serão ajustados automaticamente.

3. Após o commit, a GitHub Action será acionada e o deploy será realizado na GCP.
