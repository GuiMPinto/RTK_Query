import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Game } from '../../App'

// Carrega o objeto Game no objeto CarrinhoState
type CarrinhoState = {
  itens: Game[]
}

// O Estado inicial
const initialState: CarrinhoState = {
  itens: []
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  // Aplicação da mudança de estado
  reducers: {
    adicionarItem: (state, action: PayloadAction<Game>) => {
      const jogo = action.payload //payload = PayloadAction<Game>
      // Recebe o jogo, o procura no carrinho
      // Caso já exista da um alerta
      if (state.itens.find((game) => game.id === jogo.id)) {
        alert('Item já adicionado')
      }
      // Caso ainda não exista adiciona ao carrinho
      else {
        state.itens.push(jogo)
      }
    }
  }
})

export const { adicionarItem } = carrinhoSlice.actions
export default carrinhoSlice.reducer
