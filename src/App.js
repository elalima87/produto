
import React, { useState } from 'react';
import Formulario from './componentes/Formulario/Formulario';
import ListaProdutos from './componentes/ListaProdutos/ListaProdutos';
import './App.css';
import { v4 as uuidv4 } from 'uuid';


function App() {

const [produtos, setProdutos] = useState([]);




const aoNovoProdutoAdicionado = (produto) => {
  setProdutos([...produtos, 
    {
      id: uuidv4(),
      nome: produto.nome || '',
      preco: produto.preco || '',
      ean: produto.ean || ''
    }
  ]);
  console.log('Produto adicionado:', produto);

  };

   function deletarProduto(id) {
    setProdutos(produtos.filter(produto => produto.id !== id));
  }

 

  return (
    <div className="App">
      <h1>Bem-vindo ao Sistema de Gerenciamento de Produtos</h1>
      <Formulario  aoProdutoCadastrado={produto => aoNovoProdutoAdicionado(produto)} />


      {/* //Lista de produtos dó pode aparecer se houver produtos */}
      {produtos.length > 0 && (
        <ListaProdutos produtos={produtos} aoDeletar={deletarProduto} />
      )}

    </div>
  );
}

export default App;
