## Esse projeto visa estruturar uma aplicação que simule um blog com o conteúdo focado em pescaria.

# Tecnologias

A aplicação usa a tecnologia [Next.js](https://nextjs.org/) para estruturar as funcionalidades do App Router e SEO: com rotas dinâmicas, Server Components, SSR, criação de metadados dinâmicos e com deploy no [Vercel](https://vercel.com/docs).

# Funções

A aplicação permite visualizar uma lista fixa de cidades com um sistema de busca por barra de pesquisa que facilita encontrar a cidade desejada, cada cidade é conectada a uma página(utilizando as funções do App Router) que exibe informações sobre a previsão temporal diária da cidade, mais a visibilidade dos astros no céu, condição atual do tempo e humidade no ar. Informações essas fornecidas pela API [weatherAPI](https://www.weatherapi.com/). 

# Como rodar

## Pré-Requisitos

- Node.js versão v24.11.1 ou mais recentes

- Gerenciador de Pacotes como: npm ou yarn

- Para as requisições da API é necessário configurar as variáveis de ambiente:
    1. KEY
    2. API_URL

## Instalação

- Clone o repositório com comando: `git clone https://github.com/Nanaya612/previsao-temporal`

- Acesse o diretório com `cd previsao-temporal`

- Instale as dependências com `npm install`

## Iniciar

- Rode o comando: `npm run dev` (para desenvolvimento)

- Rode os comandos: `npm run build` e `npm run start` respectivamente (para produção)

- Acesse `http://localhost:3000` no navegador

- Você também pode acessar com o link do deploy no Vercel ao lado: [Previsão Temporal](https://previsao-temporal.vercel.app)
