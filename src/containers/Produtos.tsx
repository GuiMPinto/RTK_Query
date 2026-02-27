import { Game } from '../App' //???

// importa o componente Produto que tem o seu conteudo
// modificado dependo dos valores dos dados de Game
import Produto from '../components/Produto' // usa o game

// importa o hook criado em '../services/api' que possui
// o endpoint getJogos : 'produtos'
import { useGetJogosQuery } from '../services/api'

import * as S from './styles'

const Produtos = () => {
  // Aqui a desestruturação de um  objeto getJogos de api retornado
  // pelo hook useGetJogosQuery(), geralmente criado pelo Redux Toolkit
  // com RTK Query para requisições assíncronas a uma API.

  // useGetJogosQuery(): É um hook customizado (fornecido por RTK
  // Query) responsável por fazer a requisição à API e buscar os dados
  // (nesse caso, os jogos). Ele retorna um objeto com várias
  // propriedades sobre o estado da consulta.

  // data: jogos: Faz a desestruturação do objeto retornado e renomeia
  // a propriedade data para jogos. Assim, a variável jogos irá conter
  // os dados (array de jogos) trazidos pela API quando a requisição
  // for bem-sucedida.

  // isLoading: É outra propriedade do objeto retornado. Ela indica se
  // a requisição ainda está em andamento (true enquanto carrega,
  // false após concluir).

  // Resumindo:
  // A linha está fazendo a chamada para buscar a lista dos jogos e, ao
  // mesmo tempo, criando duas variáveis:
  // jogos → recebe os dados vindos da API (quando carregados)
  // isLoading → diz se os dados ainda estão sendo carregados
  const { data: jogos, isLoading } = useGetJogosQuery()

  if (isLoading) return <h2>Carregando ...</h2>

  return (
    <>
      <S.Produtos>
        {jogos?.map((game) => (
          <Produto key={game.id} game={game} />
        ))}
      </S.Produtos>
    </>
  )
}

export default Produtos
