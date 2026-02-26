// Ferramenta que tem a função de armazenar todos estados dos
// reducers de toda a aplicação, que é armazenado na constante
// store que usado pelo Provider
import { configureStore } from '@reduxjs/toolkit'

// importa o reducer do carrinho de compras
import carrinhoReducer from './reducers/carrinho'

// API significa “Application Programming Interface” (em português,
// Interface de Programação de Aplicações)
// Neste caso a API é um conjunto de regras e definições que permite que
// diferentes sistemas “conversem” entre si.
// Por exemplo:
// Um site pode usar uma API para buscar informações de um banco de dados.
// Aplicativos móveis usam APIs para enviar e receber dados de servidores.
// O código React pode usar uma API backend para pegar, criar, atualizar
// ou deletar dados.
// Normalmente, as APIs web funcionam usando requisições HTTP, como GET,
// POST, PUT e DELETE. A API recebe um pedido, processa e retorna uma
// resposta (normalmente em formato JSON).
// Resumindo:
// API = uma ponte para conectar diferentes sistemas ou partes da aplicação.
// Neste projeto a API é usada para fazer o front-end conversar com o
// back-end e acessar os dados.
import api from '../services/api'

// O configureStore cria o objeto store que gerenciado pelo Redux que armazena
// o estado global da sua aplicação React/Redux
// O configureStore é uma função disponibilizada pela biblioteca
// @reduxjs/toolkit, que facilita (e automatiza) muitos detalhes da criação de
// uma store Redux tradicional, como configuração de middlewares, integração
// com o Redux DevTools e composição dos reducers.
// O que vai acontecer: configureStore junta esses reducers no rootReducer e
// constrói a store Redux para você. Por padrão, configureStore já adiciona
// middlewares úteis (como redux-thunk e middlewares para recursos RTK Query
// em api). Você também pode passar opções como middleware, devTools (para
// habilitar/desabilitar integração com o Redux DevTools), e preloadedState
// (estado inicial).
export const store = configureStore({
  // O parâmetro reducer deve ser um objeto onde cada chave representa um
  // slice do estado global (por exemplo, carrinho e api nesse caso). Cada
  // valor é a função reducer correspondente a esse pedaço do estado.
  reducer: {
    // carrinho é o parametro usado para se referir ao reducer do
    // componente carrinhoReducer
    carrinho: carrinhoReducer,

    // configurando o Redux store com Redux Toolkit e Redux Toolkit Query
    // (RTK Query), especificamente para integrar a API criada com createApi
    // ao seu store.
    [api.reducerPath]: api.reducer
    // api: É o objeto importado e criado com o método createApi do RTK
    // Query. Ele centraliza as definições de endpoints, queries, mutations
    // e outros detalhes de integração com sua API.

    // api.reducerPath:É uma propriedade que contém uma string, geralmente
    // algo como 'api' (ou o nome que você deu à sua API). Ela define a
    // chave no state global do Redux onde o estado gerenciado pelo RTK
    // Query dessa API ficará.

    // api.reducer: É o reducer gerado automaticamente pelo createApi,
    // responsável por lidar com o estado das requisições (loading, erro,
    // cache, etc.).
  },
  // Usado entre o Dispatcher e o Store
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware)
})

// O getState é uma função disponível no objeto store do Redux
// utilizada principalmente em funções assíncronas dentro dos
// reducers para acessar o estado atual da store
// O RootReducer retorna apenas o objeto do tipo store
export type RootReducer = ReturnType<typeof store.getState>
/* Exemplo:
  export const minhaAcao = () => (dispatch, getState) =>
  {
    const estadoAtual = getState();
    // Aqui você pode acessar qualquer parte do state antes de disparar ações
    dispatch(outraAcao());
  } */
