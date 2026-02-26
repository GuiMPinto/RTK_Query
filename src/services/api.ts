// importa duas ferrametas do Redux Toolkit Query
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { Game } from '../App'

// o api é um objeto criado usando o método createApi do Redux Toolkit
// Query (RTK Query). Ele serve para centralizar e definir todas as
// configurações de endpoints, métodos de requisição (GET, POST, etc.),
// tratamento de cache e gerenciamento automático do estado das chamadas
// à API da sua aplicação.

// api é o objeto exportado que reúne todos os endpoints, configurações
// e ferramentas para consumir APIs no seu projeto React de forma
// integrada com Redux. Você importa esse objeto para configurar a store
// e também para usar hooks automáticos gerados para cada endpoint.
const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:4000'
  }),
  // endpoints = requisições
  endpoints: (builder) => ({
    /*
      getJogos é o nome de uma função (ou endpoint) definida dentro do
      slice de API criado pelo Redux Toolkit Query. Ele identifica uma
      consulta que será usada para buscar dados — neste caso,
      a lista de jogos — da API.

      O Redux Toolkit Query permite definir múltiplos endpoints usando
      o builder. Cada endpoint recebe um nome (como getJogos) e se
      assemelha a uma função que você poderá chamar dentro dos seus
      componentes React para fazer requisições.

      Após definido, você pode usar um hook gerado automaticamente
      (ex: useGetJogosQuery) para acessar os dados retornados pela API
      no seu componente
    */
    getJogos: builder.query<Game[], void>({
      query: () => 'produtos'
    })
  })
})

// useGetJogosQuery é um hook para fazer requisições. Criado pelo
// Redux Toolkit Query ao declarar a função como getJogos é criada
// o hook com o nome useNomeFunçãoQuery
export const { useGetJogosQuery } = api

export default api
