// hook ou função do Redux que permite um componente
// acessar outro componente
import { useSelector } from 'react-redux'

import * as S from './styles'

import cesta from '../../assets/cesta.png'

// Ojeto que transforma a moeda em questão em real
import { paraReal } from '../Produto'

// Permite que o Header para acesse outro componente
// através da stor; acessando RootReducer depois o
// reducer do outro componente
import { RootReducer } from '../../store'

const Header = () => {
  // O useSelector funciona junto com o RootReducer pois é assim que
  // funciona a arquitetura Redux. Neste caso foi selecionado o carrinho
  // que funciona como o type(type/payload) do reducer carrinhoSlice,
  // este é responsável pelo componente do carrinho de compras

  // Os itens neste caso representa o conjunto de objetos Game criado
  // no documento App.tsx para compor os dados do componente Produto
  const itens = useSelector((state: RootReducer) => state.carrinho.itens)

  // reduce: é um método do JavaScript usado para transformar (reduzir)
  // um array em um único valor ,nesse caso a soma dos preços.
  const valorTotal = itens.reduce((acc, item) => {
    // usa-se somente o dado preço do tipo Game
    // item representa apenas o valor que está entrando
    acc += item.preco
    return acc
  }, 0) // representa o valor inicial de acc. Zero neste caso.

  return (
    <S.Header>
      <h1>EBAC Games</h1>
      <div>
        <img src={cesta} />
        <span>
          {itens.length} itens, valor total: {paraReal(valorTotal)}
        </span>
      </div>
    </S.Header>
  )
}

export default Header
